import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { resetPrediction, clearHistory } from '../store/predictSlice';
import InputForm from '../components/InputForm';
import ResultCard from '../components/ResultCard';
import BatchPredict from '../components/BatchPredict';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Sparkles, Trash2, Activity, Clock, FileSpreadsheet, UserCheck, Layers } from 'lucide-react';

const PredictPage = () => {
  const dispatch = useDispatch();
  const { result, error, history } = useSelector((state) => state.predict);
  const [activeTab, setActiveTab] = useState('single'); // 'single' | 'batch'

  useEffect(() => {
    return () => {
      dispatch(resetPrediction());
    };
  }, [dispatch]);

  const hasResult = !!result;
  const latestRequest = history.length > 0 ? history[0].request : null;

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
      };
    });
  }, [history]);

  return (
    <div className="w-full space-y-8 animate-in fade-in duration-500 pb-16">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-950 via-indigo-950 to-slate-950 text-white p-6 sm:p-8 border border-slate-800 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-wider">
            <Sparkles size={14} className="text-blue-400 animate-spin" style={{ animationDuration: '6s' }} /> Real-Time Machine Learning Studio
          </div>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight">AI Customer Intelligence Studio</h2>
          <p className="text-slate-400 text-xs sm:text-sm max-w-xl font-medium">
            Evaluate customer repeat purchase likelihood, churn risk, and attribution weights in real-time.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex items-center gap-1.5 bg-slate-900 p-1.5 rounded-2xl border border-slate-800 self-start md:self-auto shrink-0 z-10">
          <button
            onClick={() => setActiveTab('single')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-extrabold transition-all ${
              activeTab === 'single'
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-600/20'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <UserCheck size={15} /> Single Customer
          </button>
          <button
            onClick={() => setActiveTab('batch')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-extrabold transition-all ${
              activeTab === 'batch'
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-600/20'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <FileSpreadsheet size={15} /> Batch CSV Mode
          </button>
        </div>
      </div>

      {/* Single Customer Mode */}
      {activeTab === 'single' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Form */}
          <div className="lg:col-span-6 xl:col-span-5 space-y-6">
            <InputForm />

            {error && (
              <div className="glass-panel rounded-2xl p-4 border border-rose-500/30 text-rose-300 text-xs space-y-1">
                <span className="font-extrabold block uppercase tracking-wider text-rose-400">API Connection Status</span>
                <p>{typeof error === 'string' ? error : 'Backend offline. Using Smart Client Engine.'}</p>
              </div>
            )}
          </div>

          {/* Right Column: Output Result & Session Trajectory */}
          <div className="lg:col-span-6 xl:col-span-7 space-y-8">
            {/* Active Result Card or Placeholder */}
            <div>
              {hasResult ? (
                <ResultCard result={result} requestData={latestRequest} />
              ) : (
                <div className="glass-panel rounded-3xl border-2 border-dashed border-slate-800 p-10 text-center h-[340px] flex flex-col items-center justify-center space-y-3">
                  <div className="w-16 h-16 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 animate-bounce" style={{ animationDuration: '3s' }}>
                    <Activity size={30} />
                  </div>
                  <h3 className="text-lg font-black text-white">Awaiting Profile Input</h3>
                  <p className="text-slate-400 text-xs max-w-xs mx-auto font-medium">
                    Choose a quick load profile on the left or enter metrics to generate return probability & SHAP breakdown.
                  </p>
                </div>
              )}
            </div>

            {/* Session Trajectory Chart */}
            <div className="glass-panel rounded-3xl p-6 border border-slate-800 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div>
                  <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
                    <Activity size={16} className="text-blue-400" /> Session Return Score Curve
                  </h3>
                  <p className="text-[11px] text-slate-400">Sequential probability evaluations across current session</p>
                </div>

                {history.length > 0 && (
                  <button
                    onClick={() => dispatch(clearHistory())}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-400 hover:text-rose-400 transition-colors px-2.5 py-1 rounded-lg border border-slate-800 bg-slate-900/60"
                  >
                    <Trash2 size={12} /> Clear ({history.length})
                  </button>
                )}
              </div>

              {chartData.length > 0 ? (
                <div className="h-56 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 11}} dy={6} />
                      <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 11}} domain={[0, 100]} dx={-6} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#f8fafc' }}
                        cursor={{ stroke: '#6366f1', strokeWidth: 1.5, strokeDasharray: '4 4' }}
                      />
                      <Line type="monotone" dataKey="confidence" name="Return Probability (%)" stroke="#6366f1" strokeWidth={3} dot={{r: 5, fill: '#6366f1', strokeWidth: 2, stroke: '#fff'}} activeDot={{r: 7}} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <div className="h-44 w-full flex items-center justify-center bg-slate-900/40 rounded-2xl border border-slate-800/80 text-center p-4">
                  <p className="text-slate-500 text-xs font-medium">Trajectory chart populates automatically as you test queries.</p>
                </div>
              )}
            </div>

            {/* Session History Table */}
            {history.length > 0 && (
              <div className="glass-panel rounded-3xl p-6 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-300 flex items-center gap-2">
                    <Clock size={15} className="text-indigo-400" /> Recent Session Queries
                  </h4>
                  <span className="text-[11px] text-slate-400 font-mono font-bold">{history.length} logged</span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-500 uppercase tracking-wider font-extrabold text-[10px]">
                        <th className="py-2.5 px-3">Time</th>
                        <th className="py-2.5 px-3">Frequency</th>
                        <th className="py-2.5 px-3">Monetary</th>
                        <th className="py-2.5 px-3">Status</th>
                        <th className="py-2.5 px-3 text-right">Probability</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60 font-medium">
                      {history.slice(0, 5).map((item) => {
                        const isBuy = item.result.prediction === 1;
                        const prob = Math.round((typeof item.result.probability === 'number' ? item.result.probability : parseFloat(item.result.probability || 0)) * 100);
                        return (
                          <tr key={item.id} className="hover:bg-slate-900/40 transition-colors">
                            <td className="py-2.5 px-3 text-slate-400 font-mono text-[11px]">{item.timestamp}</td>
                            <td className="py-2.5 px-3 text-slate-200">{item.request.Frequency} orders</td>
                            <td className="py-2.5 px-3 text-slate-200 font-semibold">${item.request.Monetary}</td>
                            <td className="py-2.5 px-3">
                              <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold ${
                                isBuy ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                              }`}>
                                {isBuy ? 'Will Return' : 'Churn Risk'}
                              </span>
                            </td>
                            <td className="py-2.5 px-3 text-right font-black text-white">{prob}%</td>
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
        /* Batch CSV Mode */
        <BatchPredict />
      )}
    </div>
  );
};

export default PredictPage;
