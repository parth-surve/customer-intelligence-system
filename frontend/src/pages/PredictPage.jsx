import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { resetPrediction, clearHistory } from '../store/predictSlice';
import InputForm from '../components/InputForm';
import ResultCard from '../components/ResultCard';
import BatchPredict from '../components/BatchPredict';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Activity, Trash2, UserCheck, FileSpreadsheet, Clock } from 'lucide-react';

const PredictPage = () => {
  const dispatch = useDispatch();
  const { result, error, history } = useSelector((state) => state.predict);
  const [activeTab, setActiveTab] = useState('single');

  useEffect(() => {
    return () => {
      dispatch(resetPrediction());
    };
  }, [dispatch]);

  const hasResult = !!result;
  const latestRequest = history.length > 0 ? history[0].request : null;

  const chartData = useMemo(() => {
    if (!history || history.length === 0) return [];
    
    return [...history].reverse().slice(-10).map((item, idx) => {
      const prob = typeof item.result.probability === 'number' 
        ? item.result.probability 
        : parseFloat(item.result.probability || 0);
      return {
        name: `#${idx + 1}`,
        confidence: Math.round(prob * 100),
      };
    });
  }, [history]);

  return (
    <div className="w-full space-y-6 pb-16">
      {/* Subheader Title & Tab Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">Customer Prediction Studio</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Evaluate customer repeat purchase probabilities and churn risk</p>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-900 p-1 rounded-lg border border-slate-200 dark:border-slate-800 self-start sm:self-auto">
          <button
            onClick={() => setActiveTab('single')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
              activeTab === 'single'
                ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-2xs'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <UserCheck size={14} /> Single Profile
          </button>
          <button
            onClick={() => setActiveTab('batch')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
              activeTab === 'batch'
                ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-2xs'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <FileSpreadsheet size={14} /> Batch CSV Mode
          </button>
        </div>
      </div>

      {activeTab === 'single' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Input Form */}
          <div className="lg:col-span-5 space-y-4">
            <InputForm />

            {error && (
              <div className="p-3.5 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-300 text-xs">
                <span className="font-semibold block">API Status Note</span>
                <p className="mt-0.5">{typeof error === 'string' ? error : 'Backend offline. Using Smart Offline Fallback.'}</p>
              </div>
            )}
          </div>

          {/* Right Column */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              {hasResult ? (
                <ResultCard result={result} requestData={latestRequest} />
              ) : (
                <div className="saas-card p-10 text-center h-[320px] flex flex-col items-center justify-center space-y-2">
                  <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-400 mb-2">
                    <Activity size={24} />
                  </div>
                  <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200">Awaiting Profile Input</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs mx-auto">
                    Fill out customer metrics or click a test profile to compute repeat purchase probability.
                  </p>
                </div>
              )}
            </div>

            {/* Score Trajectory Chart */}
            <div className="saas-card p-6 border border-slate-200 dark:border-slate-800 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">Session Evaluation Trajectory</h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Sequential confidence score trend across recent queries</p>
                </div>

                {history.length > 0 && (
                  <button
                    onClick={() => dispatch(clearHistory())}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-rose-600 dark:hover:text-rose-400 transition-colors"
                  >
                    <Trash2 size={12} /> Clear ({history.length})
                  </button>
                )}
              </div>

              {chartData.length > 0 ? (
                <div className="h-48 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 11}} dy={6} />
                      <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 11}} domain={[0, 100]} dx={-6} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#f8fafc', fontSize: '12px' }}
                      />
                      <Line type="monotone" dataKey="confidence" name="Return Probability (%)" stroke="#2563eb" strokeWidth={2.5} dot={{r: 4, fill: '#2563eb', strokeWidth: 2, stroke: '#fff'}} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <div className="h-36 w-full flex items-center justify-center bg-slate-50 dark:bg-slate-900/40 rounded-lg border border-slate-200 dark:border-slate-800 text-center p-4">
                  <p className="text-xs text-slate-400 font-medium">Trajectory curve will render automatically as you run predictions.</p>
                </div>
              )}
            </div>

            {/* Session History Table */}
            {history.length > 0 && (
              <div className="saas-card p-6 border border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                    <Clock size={14} className="text-slate-400" /> Recent Session Log
                  </h4>
                  <span className="text-[11px] text-slate-400 font-mono">{history.length} logged</span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 uppercase font-semibold text-[10px]">
                        <th className="py-2 px-3">Time</th>
                        <th className="py-2 px-3">Frequency</th>
                        <th className="py-2 px-3">Monetary</th>
                        <th className="py-2 px-3">Status</th>
                        <th className="py-2 px-3 text-right">Probability</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 font-medium">
                      {history.slice(0, 5).map((item) => {
                        const isBuy = item.result.prediction === 1;
                        const prob = Math.round((typeof item.result.probability === 'number' ? item.result.probability : parseFloat(item.result.probability || 0)) * 100);
                        return (
                          <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-900/50">
                            <td className="py-2 px-3 text-slate-500 font-mono text-[11px]">{item.timestamp}</td>
                            <td className="py-2 px-3 text-slate-700 dark:text-slate-300">{item.request.Frequency} orders</td>
                            <td className="py-2 px-3 text-slate-700 dark:text-slate-300">${item.request.Monetary}</td>
                            <td className="py-2 px-3">
                              <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-semibold ${
                                isBuy ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400' : 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-400'
                              }`}>
                                {isBuy ? 'Will Return' : 'Churn Risk'}
                              </span>
                            </td>
                            <td className="py-2 px-3 text-right font-mono font-semibold text-slate-900 dark:text-white">{prob}%</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <BatchPredict />
      )}
    </div>
  );
};

export default PredictPage;
