import React, { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { resetPrediction, clearHistory } from '../store/predictSlice';
import InputForm from '../components/InputForm';
import ResultCard from '../components/ResultCard';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Sparkles, Trash2, Activity, Clock } from 'lucide-react';

const PredictPage = () => {
  const dispatch = useDispatch();
  const { result, error, history } = useSelector((state) => state.predict);

  useEffect(() => {
    return () => {
      dispatch(resetPrediction());
    };
  }, [dispatch]);

  const hasResult = !!result;

  // Chart trajectory data
  const chartData = useMemo(() => {
    if (!history || history.length === 0) return [];
    
    return [...history].reverse().slice(-10).map((item, idx) => {
      const prob = typeof item.result.probability === 'number' 
        ? item.result.probability 
        : parseFloat(item.result.probability || 0);
      return {
        name: `#${idx + 1}`,
        confidence: Math.round(prob * 100),
        outcome: item.result.prediction === 1 ? 85 : 25
      };
    });
  }, [history]);

  return (
    <div className="w-full space-y-8 animate-in fade-in duration-500 pb-16">
      {/* Page Title Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-6 sm:p-8 rounded-3xl shadow-xl border border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles size={14} className="text-blue-400 animate-spin" style={{ animationDuration: '4s' }} /> Real-Time ML Scoring
          </div>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight">AI Customer Intelligence Studio</h2>
          <p className="text-slate-300 text-sm mt-1.5 max-w-xl">
            Input RFM customer parameters to compute return likelihood, churn risk, and actionable engagement strategies.
          </p>
        </div>

        {history.length > 0 && (
          <button
            onClick={() => dispatch(clearHistory())}
            className="self-start md:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800/80 hover:bg-rose-900/40 text-slate-300 hover:text-rose-300 border border-slate-700/80 transition-all text-xs font-bold"
          >
            <Trash2 size={14} /> Clear History ({history.length})
          </button>
        )}
      </div>

      {/* Grid: Left Input Form, Right Result & Trajectory */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Form */}
        <div className="lg:col-span-6 xl:col-span-5 space-y-6">
          <InputForm />

          {error && (
            <div className="bg-rose-50 rounded-2xl p-5 border border-rose-200 shadow-sm animate-in fade-in">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-rose-100 text-rose-600 font-bold text-xs shrink-0">ERR</div>
                <div>
                  <h4 className="text-sm font-extrabold text-rose-800">API Connection Note</h4>
                  <p className="text-xs text-rose-700 mt-0.5">
                    {typeof error === 'string' ? error : 'Unable to connect to live API. Using Smart Client Fallback.'}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Output & Charts */}
        <div className="lg:col-span-6 xl:col-span-7 space-y-8">
          {/* Active Result Card or Empty Placeholder */}
          <div>
            {hasResult ? (
              <ResultCard result={result} />
            ) : (
              <div className="bg-white/70 backdrop-blur-md rounded-2xl border-2 border-dashed border-slate-200/90 p-10 text-center h-[340px] flex flex-col items-center justify-center shadow-xs">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-50 to-indigo-50 border border-blue-100 flex items-center justify-center text-blue-500 mb-4 shadow-sm animate-bounce" style={{ animationDuration: '3s' }}>
                  <Activity size={32} />
                </div>
                <h3 className="text-lg font-extrabold text-slate-800 mb-1">Awaiting Metric Input</h3>
                <p className="text-slate-500 text-sm max-w-sm">
                  Select a quick load preset or fill out the customer parameters on the left to evaluate intelligence score.
                </p>
              </div>
            )}
          </div>

          {/* Session Trajectory Chart */}
          <div className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-xl p-6 border border-slate-200/80">
            <div className="flex items-center justify-between mb-6 border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                  <Activity size={18} className="text-blue-500" /> Live Session Score Trajectory
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">Confidence trend across current session evaluation queries</p>
              </div>

              <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${
                chartData.length > 0 
                  ? 'bg-blue-50 text-blue-700 border-blue-200' 
                  : 'bg-slate-50 text-slate-400 border-slate-200'
              }`}>
                {chartData.length} Evaluations Recorded
              </span>
            </div>

            {chartData.length > 0 ? (
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={8} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} domain={[0, 100]} dx={-8} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)' }}
                      cursor={{ stroke: '#6366f1', strokeWidth: 1.5, strokeDasharray: '4 4' }}
                    />
                    <Line type="monotone" dataKey="confidence" name="Return Probability (%)" stroke="#6366f1" strokeWidth={3.5} dot={{r: 5, fill: '#6366f1', strokeWidth: 3, stroke: '#fff'}} activeDot={{r: 8}} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="h-48 w-full flex items-center justify-center bg-slate-50/60 rounded-xl border border-slate-100 text-center p-6">
                <p className="text-slate-400 text-xs font-semibold">
                  Session trajectory chart will render automatically as you test customer metrics.
                </p>
              </div>
            )}
          </div>

          {/* Session History Log Table */}
          {history.length > 0 && (
            <div className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-xl p-6 border border-slate-200/80 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h4 className="text-sm font-extrabold text-slate-800 flex items-center gap-2">
                  <Clock size={16} className="text-indigo-500" /> Recent Session Log
                </h4>
                <span className="text-xs text-slate-400 font-semibold">{history.length} items logged</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-100 text-slate-400 uppercase tracking-wider font-extrabold">
                      <th className="py-2.5 px-3">Time</th>
                      <th className="py-2.5 px-3">Frequency</th>
                      <th className="py-2.5 px-3">Monetary</th>
                      <th className="py-2.5 px-3">Prediction</th>
                      <th className="py-2.5 px-3 text-right">Probability</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium">
                    {history.slice(0, 5).map((item) => {
                      const isBuy = item.result.prediction === 1;
                      const prob = Math.round((typeof item.result.probability === 'number' ? item.result.probability : parseFloat(item.result.probability || 0)) * 100);
                      return (
                        <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                          <td className="py-3 px-3 text-slate-500 font-mono">{item.timestamp}</td>
                          <td className="py-3 px-3 text-slate-800 font-semibold">{item.request.Frequency}</td>
                          <td className="py-3 px-3 text-slate-800 font-semibold">${item.request.Monetary}</td>
                          <td className="py-3 px-3">
                            <span className={`px-2 py-0.5 rounded-full font-bold text-[10px] uppercase ${
                              isBuy ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                            }`}>
                              {isBuy ? 'Will Return' : 'Churn Risk'}
                            </span>
                          </td>
                          <td className="py-3 px-3 text-right font-bold text-slate-900">{prob}%</td>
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
    </div>
  );
};

export default PredictPage;
