import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { predictCustomer } from '../store/predictSlice';
import { Activity, DollarSign, Target, TrendingUp, BarChart2, Zap, Sparkles, RefreshCw } from 'lucide-react';

const PRESETS = [
  {
    name: 'VIP Champion',
    badge: 'High Loyalty',
    color: 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100',
    data: { Frequency: '18', Monetary: '1450.00', Avg_Value: '80.55', High_Value: '1', Freq_level: '2' }
  },
  {
    name: 'Standard Repeat Buyer',
    badge: 'Active',
    color: 'border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100',
    data: { Frequency: '6', Monetary: '480.00', Avg_Value: '80.00', High_Value: '0', Freq_level: '1' }
  },
  {
    name: 'Low-Activity Customer',
    badge: 'At-Risk',
    color: 'border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100',
    data: { Frequency: '1', Monetary: '45.00', Avg_Value: '45.00', High_Value: '0', Freq_level: '0' }
  }
];

const InputForm = () => {
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.predict);

  const [formData, setFormData] = useState({
    Frequency: '8',
    Monetary: '620.50',
    Avg_Value: '77.56',
    High_Value: '1',
    Freq_level: '1'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const applyPreset = (presetData) => {
    setFormData(presetData);
  };

  const handleReset = () => {
    setFormData({
      Frequency: '',
      Monetary: '',
      Avg_Value: '',
      High_Value: '0',
      Freq_level: '0'
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      Frequency: Number(formData.Frequency) || 0,
      Monetary: Number(formData.Monetary) || 0,
      Avg_Value: Number(formData.Avg_Value) || 0,
      High_Value: Number(formData.High_Value),
      Freq_level: Number(formData.Freq_level)
    };
    dispatch(predictCustomer(payload));
  };

  const inputClasses = "w-full pl-11 pr-4 py-3.5 border border-slate-200 rounded-xl text-slate-800 font-medium bg-slate-50/50 transition-all duration-200 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:bg-white shadow-sm hover:border-slate-300";
  const labelClasses = "block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2";

  return (
    <div className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-xl border border-slate-200/80 p-6 sm:p-8 transition-all duration-300 hover:shadow-2xl">
      {/* Header & Preset Profile selector */}
      <div className="mb-6 pb-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-lg bg-blue-50 text-blue-600">
              <Sparkles size={20} className="animate-pulse" />
            </span>
            <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">Customer Input Matrix</h3>
          </div>
          <p className="text-slate-500 text-xs mt-1">Configure profile metrics or choose a preset for instant scoring</p>
        </div>

        <button 
          type="button" 
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors self-start md:self-auto px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50"
        >
          <RefreshCw size={14} /> Clear Inputs
        </button>
      </div>

      {/* Preset Pills */}
      <div className="mb-8">
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5 flex items-center gap-1.5">
          <Zap size={14} className="text-amber-500" /> Quick Load Presets:
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {PRESETS.map((p, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => applyPreset(p.data)}
              className={`p-3 rounded-xl border text-left transition-all duration-200 flex flex-col justify-between group hover:scale-[1.02] ${p.color}`}
            >
              <div className="text-xs font-bold flex items-center justify-between">
                <span>{p.name}</span>
                <span className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded font-extrabold bg-white/70 shadow-xs">
                  {p.badge}
                </span>
              </div>
              <div className="text-[11px] opacity-80 mt-1">
                Freq: {p.data.Frequency} | Val: ${p.data.Monetary}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Purchasing Frequency */}
          <div>
            <label className={labelClasses}>Purchasing Frequency</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-500 transition-colors">
                <Activity size={18} />
              </div>
              <input 
                type="number" 
                name="Frequency"
                className={inputClasses} 
                value={formData.Frequency}
                onChange={handleChange}
                required 
                min="0"
                placeholder="Total completed purchases"
              />
            </div>
          </div>

          {/* Monetary Total */}
          <div>
            <label className={labelClasses}>Monetary Total ($)</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-500 transition-colors">
                <DollarSign size={18} />
              </div>
              <input 
                type="number" 
                name="Monetary"
                className={inputClasses} 
                value={formData.Monetary}
                onChange={handleChange}
                required 
                min="0"
                step="0.01"
                placeholder="Total lifetime spend"
              />
            </div>
          </div>
        </div>

        {/* Average Order Value */}
        <div>
          <label className={labelClasses}>Average Order Value ($)</label>
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-500 transition-colors">
              <TrendingUp size={18} />
            </div>
            <input 
              type="number" 
              name="Avg_Value"
              className={inputClasses} 
              value={formData.Avg_Value}
              onChange={handleChange}
              required 
              min="0"
              step="0.01"
              placeholder="Average order amount"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* High Value Segment */}
          <div>
            <label className={labelClasses}>High Value Segment</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-500 transition-colors">
                <Target size={18} />
              </div>
              <select 
                name="High_Value"
                className={inputClasses} 
                value={formData.High_Value}
                onChange={handleChange}
              >
                <option value="1">Yes (Premium VIP Tier)</option>
                <option value="0">No (Standard Tier)</option>
              </select>
            </div>
          </div>

          {/* Activity Level */}
          <div>
            <label className={labelClasses}>Activity Level</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-500 transition-colors">
                <BarChart2 size={18} />
              </div>
              <select 
                name="Freq_level"
                className={inputClasses} 
                value={formData.Freq_level}
                onChange={handleChange}
              >
                <option value="0">0 - Low Engagement</option>
                <option value="1">1 - Medium Engagement</option>
                <option value="2">2 - High Engagement</option>
              </select>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <button 
          type="submit" 
          disabled={loading}
          className="w-full relative group overflow-hidden inline-flex items-center justify-center py-4 px-8 rounded-xl text-base font-extrabold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-500 hover:to-indigo-600 shadow-lg shadow-blue-500/25 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/40 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-75 disabled:cursor-not-allowed disabled:transform-none"
        >
          <span className="relative z-10 flex items-center gap-2">
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Evaluating XGBoost Model...</span>
              </>
            ) : (
              <>
                <Activity size={20} className="group-hover:rotate-12 transition-transform duration-300" />
                <span>Run AI Customer Prediction</span>
              </>
            )}
          </span>
          {!loading && (
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>
          )}
        </button>
      </form>
    </div>
  );
};

export default InputForm;
