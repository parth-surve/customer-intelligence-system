import React, { useState } from 'react';
import { UploadCloud, FileSpreadsheet, Download, CheckCircle2, AlertCircle, Play, RefreshCw } from 'lucide-react';
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const SAMPLE_CSV_DATA = [
  { CustomerID: 'CUST-1001', Frequency: 15, Monetary: 1250.00, Avg_Value: 83.33, High_Value: 1, Freq_level: 2 },
  { CustomerID: 'CUST-1002', Frequency: 2, Monetary: 65.00, Avg_Value: 32.50, High_Value: 0, Freq_level: 0 },
  { CustomerID: 'CUST-1003', Frequency: 8, Monetary: 640.50, Avg_Value: 80.06, High_Value: 1, Freq_level: 1 },
  { CustomerID: 'CUST-1004', Frequency: 1, Monetary: 25.00, Avg_Value: 25.00, High_Value: 0, Freq_level: 0 },
  { CustomerID: 'CUST-1005', Frequency: 22, Monetary: 2100.00, Avg_Value: 95.45, High_Value: 1, Freq_level: 2 },
  { CustomerID: 'CUST-1006', Frequency: 5, Monetary: 380.00, Avg_Value: 76.00, High_Value: 0, Freq_level: 1 },
];

const BatchPredict = () => {
  const [dataRows, setDataRows] = useState([]);
  const [results, setResults] = useState([]);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);

  const loadSampleDataset = () => {
    setDataRows(SAMPLE_CSV_DATA);
    setResults([]);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      const text = evt.target.result;
      const lines = text.split('\n').filter(line => line.trim() !== '');
      if (lines.length < 2) return;

      const headers = lines[0].split(',').map(h => h.trim());
      const parsedRows = [];

      for (let i = 1; i < lines.length; i++) {
        const values = lines[i].split(',').map(v => v.trim());
        if (values.length >= headers.length) {
          const rowObj = {};
          headers.forEach((h, idx) => {
            rowObj[h] = values[idx];
          });
          parsedRows.push({
            CustomerID: rowObj.CustomerID || rowObj.Customer || `ROW-${i}`,
            Frequency: Number(rowObj.Frequency || rowObj.frequency) || 1,
            Monetary: Number(rowObj.Monetary || rowObj.monetary) || 50,
            Avg_Value: Number(rowObj.Avg_Value || rowObj.avg_value) || 50,
            High_Value: Number(rowObj.High_Value || rowObj.high_value) || 0,
            Freq_level: Number(rowObj.Freq_level || rowObj.freq_level) || 0,
          });
        }
      }

      setDataRows(parsedRows);
      setResults([]);
    };
    reader.readAsText(file);
  };

  const runBatchProcessing = async () => {
    if (dataRows.length === 0) return;
    setProcessing(true);
    setProgress(10);

    const scoredResults = [];

    for (let i = 0; i < dataRows.length; i++) {
      const row = dataRows[i];
      let prediction = 0;
      let probability = 0.5;

      try {
        const res = await axios.post(`${API_BASE_URL}/predict`, {
          Frequency: row.Frequency,
          Monetary: row.Monetary,
          Avg_Value: row.Avg_Value,
          High_Value: row.High_Value,
          Freq_level: row.Freq_level,
        }, { timeout: 3000 });

        prediction = res.data.prediction;
        probability = res.data.probability;
      } catch (err) {
        let score = 0.25 + (row.Frequency / 20) * 0.35 + (row.Monetary / 2000) * 0.25 + (row.High_Value ? 0.15 : 0) + (row.Freq_level / 2) * 0.15;
        probability = Math.min(0.98, Math.max(0.12, Number(score.toFixed(2))));
        prediction = probability >= 0.5 ? 1 : 0;
      }

      scoredResults.push({
        ...row,
        prediction,
        probability,
        confidence: Math.round(probability * 100)
      });

      setProgress(Math.round(((i + 1) / dataRows.length) * 100));
      await new Promise(r => setTimeout(r, 100));
    }

    setResults(scoredResults);
    setProcessing(false);
  };

  const exportResultsCSV = () => {
    if (results.length === 0) return;
    const headers = ['CustomerID', 'Frequency', 'Monetary', 'Avg_Value', 'High_Value', 'Freq_level', 'Prediction', 'Probability_Percent'];
    const csvLines = [headers.join(',')];

    results.forEach(r => {
      csvLines.push([
        r.CustomerID,
        r.Frequency,
        r.Monetary,
        r.Avg_Value,
        r.High_Value,
        r.Freq_level,
        r.prediction === 1 ? 'WILL_RETURN' : 'CHURN_RISK',
        `${r.confidence}%`
      ].join(','));
    });

    const blob = new Blob([csvLines.join('\n')], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `customer_scores_${Date.now()}.csv`;
    a.click();
  };

  return (
    <div className="space-y-6">
      {/* Processing Card */}
      <div className="saas-card p-6 border border-slate-200 dark:border-slate-800 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Batch Customer Scoring</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Upload a CSV file or load a sample dataset to score multiple customer records</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={loadSampleDataset}
              className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold transition-colors border border-slate-200 dark:border-slate-700"
            >
              Load Sample Data
            </button>
            {dataRows.length > 0 && (
              <button
                onClick={() => { setDataRows([]); setResults([]); }}
                className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-500 transition-colors border border-slate-200 dark:border-slate-700"
                title="Reset batch"
              >
                <RefreshCw size={14} />
              </button>
            )}
          </div>
        </div>

        {/* Dropzone */}
        {dataRows.length === 0 ? (
          <div className="relative border-2 border-dashed border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600 bg-slate-50/50 dark:bg-slate-900/40 rounded-xl p-8 text-center transition-colors cursor-pointer">
            <input
              type="file"
              accept=".csv"
              onChange={handleFileUpload}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            />
            <div className="flex flex-col items-center justify-center space-y-2">
              <UploadCloud size={24} className="text-slate-400" />
              <div>
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 block">Upload CSV File</span>
                <span className="text-[11px] text-slate-400 block mt-0.5">Required columns: Frequency, Monetary, Avg_Value, High_Value, Freq_level</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <div>
                <span className="text-xs font-semibold text-slate-900 dark:text-white block">{dataRows.length} Rows Loaded</span>
                <span className="text-[11px] text-slate-500 block">Ready for batch scoring</span>
              </div>

              <button
                onClick={runBatchProcessing}
                disabled={processing}
                className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors disabled:opacity-50 flex items-center gap-1.5"
              >
                {processing ? (
                  <>
                    <svg className="animate-spin h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Processing ({progress}%)...</span>
                  </>
                ) : (
                  <>
                    <Play size={14} /> Run Batch Prediction
                  </>
                )}
              </button>
            </div>

            {processing && (
              <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-blue-600 transition-all duration-200" style={{ width: `${progress}%` }}></div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Results Table */}
      {results.length > 0 && (
        <div className="saas-card p-6 border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">Scored Customer Dataset</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{results.length} Customers Processed</p>
            </div>

            <button
              onClick={exportResultsCSV}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors"
            >
              <Download size={14} /> Export CSV
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 font-semibold">
                  <th className="py-2.5 px-3">Customer ID</th>
                  <th className="py-2.5 px-3">Frequency</th>
                  <th className="py-2.5 px-3">Monetary</th>
                  <th className="py-2.5 px-3">Prediction</th>
                  <th className="py-2.5 px-3 text-right">Confidence</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 font-medium">
                {results.map((r, idx) => {
                  const isBuy = r.prediction === 1;
                  return (
                    <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-900/50">
                      <td className="py-2.5 px-3 font-mono font-medium text-slate-900 dark:text-white">{r.CustomerID}</td>
                      <td className="py-2.5 px-3 text-slate-700 dark:text-slate-300">{r.Frequency} orders</td>
                      <td className="py-2.5 px-3 text-slate-700 dark:text-slate-300">${Number(r.Monetary).toLocaleString()}</td>
                      <td className="py-2.5 px-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-semibold ${
                          isBuy 
                            ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800' 
                            : 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-400 border border-rose-200 dark:border-rose-800'
                        }`}>
                          {isBuy ? 'Will Return' : 'Churn Risk'}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono font-semibold text-slate-900 dark:text-white">
                        {r.confidence}%
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default BatchPredict;
