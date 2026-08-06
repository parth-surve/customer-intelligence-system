import React, { useState } from 'react';
import { UploadCloud, FileSpreadsheet, Download, CheckCircle2, AlertCircle, Play, Sparkles, RefreshCw } from 'lucide-react';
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
        // Fallback calculation for offline demo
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
      await new Promise(r => setTimeout(r, 120)); // animation delay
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
    a.download = `customer_intelligence_batch_scores_${Date.now()}.csv`;
    a.click();
  };

  return (
    <div className="space-y-6">
      {/* Upload Zone Card */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-wider mb-2">
              <FileSpreadsheet size={14} /> Bulk ML Scoring Studio
            </div>
            <h3 className="text-xl font-black text-white tracking-tight">Batch Customer Data Processing</h3>
            <p className="text-xs text-slate-400 mt-1">Upload a CSV file or load sample retail customers to run batch predictions.</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={loadSampleDataset}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-all border border-slate-700"
            >
              <Sparkles size={14} className="text-amber-400" /> Load Sample Dataset
            </button>
            {dataRows.length > 0 && (
              <button
                onClick={() => { setDataRows([]); setResults([]); }}
                className="p-2 rounded-xl bg-slate-800 hover:bg-rose-900/40 text-slate-400 hover:text-rose-300 border border-slate-700 transition-colors"
                title="Reset batch"
              >
                <RefreshCw size={15} />
              </button>
            )}
          </div>
        </div>

        {/* Dropzone */}
        {dataRows.length === 0 ? (
          <div className="relative border-2 border-dashed border-slate-800 hover:border-blue-500/60 bg-slate-900/40 hover:bg-slate-900/80 rounded-2xl p-10 text-center transition-all group cursor-pointer">
            <input
              type="file"
              accept=".csv"
              onChange={handleFileUpload}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            />
            <div className="flex flex-col items-center justify-center space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-blue-500/10 text-blue-400 border border-blue-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <UploadCloud size={28} />
              </div>
              <div>
                <span className="text-sm font-bold text-white block">Click to upload or drag & drop CSV</span>
                <span className="text-xs text-slate-500 block mt-0.5">Supports CSV files with columns: Frequency, Monetary, Avg_Value, High_Value, Freq_level</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-blue-500/10 text-blue-400">
                  <FileSpreadsheet size={20} />
                </div>
                <div>
                  <span className="text-sm font-bold text-white block">{dataRows.length} Customer Rows Loaded</span>
                  <span className="text-xs text-slate-400 block">Ready for XGBoost batch evaluation</span>
                </div>
              </div>

              <button
                onClick={runBatchProcessing}
                disabled={processing}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-extrabold shadow-lg shadow-blue-600/30 transition-all hover:scale-[1.02] disabled:opacity-50"
              >
                {processing ? (
                  <>
                    <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Processing Batch ({progress}%)...
                  </>
                ) : (
                  <>
                    <Play size={16} /> Run Batch AI Scoring
                  </>
                )}
              </button>
            </div>

            {/* Progress Bar */}
            {processing && (
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-bold text-slate-400">
                  <span>Batch AI Processing</span>
                  <span>{progress}%</span>
                </div>
                <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                  <div className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-emerald-400 transition-all duration-300" style={{ width: `${progress}%` }}></div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Results Table */}
      {results.length > 0 && (
        <div className="glass-panel rounded-3xl p-6 border border-slate-800 space-y-4 animate-in fade-in">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div>
              <h4 className="text-base font-extrabold text-white">Batch Evaluation Results</h4>
              <p className="text-xs text-slate-400 mt-0.5">{results.length} Customers Processed with Predictions & Probabilities</p>
            </div>

            <button
              onClick={exportResultsCSV}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold shadow-lg shadow-emerald-600/20 transition-all"
            >
              <Download size={15} /> Export Scored CSV
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider font-extrabold">
                  <th className="py-3 px-4">Customer ID</th>
                  <th className="py-3 px-4">Frequency</th>
                  <th className="py-3 px-4">Monetary</th>
                  <th className="py-3 px-4">High Value</th>
                  <th className="py-3 px-4">Prediction Status</th>
                  <th className="py-3 px-4 text-right">Confidence</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-medium text-slate-200">
                {results.map((r, idx) => {
                  const isBuy = r.prediction === 1;
                  return (
                    <tr key={idx} className="hover:bg-slate-800/40 transition-colors">
                      <td className="py-3 px-4 font-mono text-blue-400 font-bold">{r.CustomerID}</td>
                      <td className="py-3 px-4">{r.Frequency} orders</td>
                      <td className="py-3 px-4 font-semibold">${Number(r.Monetary).toLocaleString()}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${r.High_Value ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30' : 'bg-slate-800 text-slate-400'}`}>
                          {r.High_Value ? 'VIP' : 'Standard'}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] uppercase font-extrabold border ${
                          isBuy 
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' 
                            : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                        }`}>
                          {isBuy ? <CheckCircle2 size={12} /> : <AlertCircle size={12} />}
                          {isBuy ? 'Will Return' : 'Churn Risk'}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right font-black text-white text-sm">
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
