import React, { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { resetPrediction } from '../store/predictSlice';
import InputForm from '../components/InputForm';
import ResultCard from '../components/ResultCard';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const PredictPage = () => {
  const dispatch = useDispatch();
  const { result, error, loading, history } = useSelector((state) => state.predict);

  useEffect(() => {
    // Optionally reset just the current result, but keep history
    return () => {
      dispatch(resetPrediction());
    };
  }, [dispatch]);

  const hasResult = !!result;

  // Generate dynamic chart data based on user session history
  const chartData = useMemo(() => {
    if (!history || history.length === 0) return [];
    
    return history.map((item, idx) => {
      return {
        name: `Req ${idx + 1}`,
        confidence: Math.round((item.result.probability || 0) * 100),
        // Map 1 vs 0 to a scalable metric for aesthetic chart comparison
        retention_outcome: item.result.prediction === 1 ? 95 : 20 
      };
    }).slice(-10); // Show last 10 requests max to avoid crowding
  }, [history]);

  return (
    <div className="w-full animate-fade-in pb-12">
      <div className="mb-8 pl-1">
        <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight">AI Prediction Engine</h2>
        <p className="text-slate-500 mt-2 text-base">Analyze customer behaviors to forecast future purchase probability.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full">
        {/* Left Column: Form */}
        <div className="lg:col-span-6 xl:col-span-5">
          <InputForm />
          
          {error && (
            <div className="bg-white rounded-xl shadow-sm p-5 mt-6 border border-red-200 border-l-4 border-l-red-500">
              <div className="flex items-start">
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-red-800">Prediction Error</h3>
                  <div className="mt-1 text-sm text-red-700">
                    <p>{typeof error === 'string' ? error : 'Failed to connect to the ML API endpoint.'}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Analytics / Result */}
        <div className="lg:col-span-6 xl:col-span-7 space-y-8">
          
          <div className={`transition-all duration-500 ${hasResult ? 'opacity-100 scale-100' : 'opacity-50 grayscale'}`}>
            {hasResult ? (
              <ResultCard result={result} />
            ) : (
              <div className="bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 p-12 text-center h-[350px] flex flex-col items-center justify-center">
                <div className="bg-slate-200 p-4 rounded-full mb-4">
                  <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                </div>
                <h3 className="text-lg font-semibold text-slate-700 mb-1">Awaiting Data</h3>
                <p className="text-slate-500 max-w-xs mx-auto">Fill out the customer metrics and generate an AI prediction to view the results here.</p>
              </div>
            )}
          </div>

          <div className="bg-white rounded-2xl shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)] p-6 border border-slate-100">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-slate-800">Live Session Trajectory</h3>
              {chartData.length > 0 ? (
                <span className="text-xs font-semibold bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full">
                  {chartData.length} Predictions Logged
                </span>
              ) : (
                <span className="text-xs font-semibold bg-slate-100 text-slate-500 px-3 py-1 rounded-full">
                  No predictions yet
                </span>
              )}
            </div>
            
            {chartData.length > 0 ? (
              <div className="h-64 w-full animate-fade-in">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dx={-10} domain={[0, 100]} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                      cursor={{ stroke: '#cbd5e1', strokeWidth: 1, strokeDasharray: '4 4' }}
                    />
                    <Line type="monotone" dataKey="confidence" name="Model Confidence (%)" stroke="#3b82f6" strokeWidth={3} dot={{r: 4, fill: '#3b82f6', strokeWidth: 2, stroke: '#fff'}} activeDot={{r: 6}} />
                    <Line type="monotone" dataKey="retention_outcome" name="Retention Scale" stroke="#10b981" strokeWidth={3} dot={{r: 4, fill: '#10b981', strokeWidth: 2, stroke: '#fff'}} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="h-64 w-full flex items-center justify-center bg-slate-50/50 rounded-xl border border-slate-100">
                <p className="text-slate-400 font-medium">Chart will populate automatically after your first prediction.</p>
              </div>
            )}
            
            <div className="mt-4 flex gap-6 px-2 justify-center">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                <span className="text-xs text-slate-500 font-medium">Prediction Confidence</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                <span className="text-xs text-slate-500 font-medium">Retention Likelihood</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PredictPage;
