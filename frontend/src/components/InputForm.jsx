import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { predictCustomer } from '../store/predictSlice';
import { Activity, DollarSign, Target, TrendingUp, BarChart2, Zap, Sparkles, RefreshCw, SlidersHorizontal } from 'lucide-react';

const PRESETS = [
  {
    id: 'vip',
    name: 'VIP Champion',
    badge: 'High Loyalty',
    color: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20',
    data: { Frequency: '18', Monetary: '1450.00', Avg_Value: '80.55', High_Value: '1', Freq_level: '2' }
  },
  {
    id: 'active',
    name: 'Active Repeat Buyer',
    badge: 'Steady Buyer',
    color: 'border-blue-500/30 bg-blue-500/10 text-blue-400 hover:bg-blue-500/20',
    data: { Frequency: '6', Monetary: '480.00', Avg_Value: '80.00', High_Value: '0', Freq_level: '1' }
  },
  {
    id: 'atrisk',
    name: 'Low-Activity Customer',
    badge: 'Churn Risk',
    color: 'border-amber-500/30 bg-amber-500/10 text-amber-400 hover:bg-amber-500/20',
    data: { Frequency: '1', Monetary: '45.00', Avg_Value: '45.00', High_Value: '0', Freq_level: '0' }
  }
];

const InputForm = () => {
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.predict);
  const [activePreset, setActivePreset] = useState('active');

  const [formData, setFormData] = useState({
    Frequency: '8',
    Monetary: '620.50',
    Avg_Value: '77.56',
    High_Value: '1',
    Freq_level: '1'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setActivePreset(null);
  };

  const applyPreset = (preset) => {
    setFormData(preset.data);
    setActivePreset(preset.id);
  };

  const handleReset = () => {
    setFormData({
      Frequency: '',
      Monetary: '',
      Avg_Value: '',
      High_Value: '0',
      Freq_level: '0'
    });
    setActivePreset(null);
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

  const inputClasses = "w-full pl-11 pr-4 py-3 bg-slate-900/80 border border-slate-800 rounded-xl text-slate-100 font-medium placeholder-slate-500 transition-all duration-200 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 hover:border-slate-700 shadow-inner";
  const labelClasses = "block text-[11px] font-extrabold uppercase tracking-wider text-slate-400 mb-1.5";

  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-500/10 rounded-full blur-2xl pointer-events-none"></div>

      {/* Header */}
      <div className="mb-6 pb-5 border-b border-slate-800/80 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
              <Sparkles size={18} className="animate-pulse" />
            </span>
            <h3 className="text-xl font-black text-white tracking-tight">Customer Input Matrix</h3>
          </div>
          <p className="text-slate-400 text-xs mt-1">Configure profile metrics or choose a preset profile</p>
        </div>

        <button 
          type="button" 
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white transition-colors px-3 py-1.5 rounded-lg border border-slate-800 bg-slate-900/60 hover:bg-slate-800"
        >
          <RefreshCw size={13} /> Reset Form
        </button>
      </div>

      {/* Quick Load Presets */}
      <div className="mb-6">
        <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
          <Zap size={14} className="text-amber-400" /> Quick Load Profiles:
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {PRESETS.map((p) => {
            const isSelected = activePreset === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => applyPreset(p)}
                className={`p-3 rounded-xl border text-left transition-all duration-200 flex flex-col justify-between ${
                  isSelected ? 'border-blue-500 ring-2 ring-blue-500/20 bg-blue-500/10 text-white' : p.color
                }`}
              >
                <div className="text-xs font-bold flex items-center justify-between">
                  <span>{p.name}</span>
                  <span className="text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded font-extrabold bg-black/40">
                    {p.badge}
                  </span>
                </div>
                <div className="text-[10px] opacity-75 mt-1 font-mono">
                  Freq: {p.data.Frequency} | Spend: ${p.data.Monetary}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Form Controls */}
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Frequency */}
          <div>
            <label className={labelClasses}>Purchasing Frequency</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500 group-focus-within:text-blue-400 transition-colors">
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
                placeholder="Total purchases"
              />
            </div>
          </div>

          {/* Monetary Total */}
          <div>
            <label className={labelClasses}>Monetary Total ($)</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500 group-focus-within:text-blue-400 transition-colors">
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
                placeholder="Lifetime spend"
              />
            </div>
          </div>
        </div>

        {/* Average Order Value */}
        <div>
          <label className={labelClasses}>Average Order Value ($)</label>
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500 group-focus-within:text-blue-400 transition-colors">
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* High Value Segment */}
          <div>
            <label className={labelClasses}>High Value Segment</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500 group-focus-within:text-blue-400 transition-colors">
                <Target size={18} />
              </div>
              <select 
                name="High_Value"
                className={inputClasses} 
                value={formData.High_Value}
                onChange={handleChange}
              >
                <option value="1">Yes (VIP Premium Tier)</option>
                <option value="0">No (Standard Tier)</option>
              </select>
            </div>
          </div>

          {/* Activity Level */}
          <div>
            <label className={labelClasses}>Activity Engagement</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500 group-focus-within:text-blue-400 transition-colors">
                <BarChart2 size={18} />
              </div>
              <select 
                name="Freq_level"
                className={inputClasses} 
                value={formData.Freq_level}
                onChange={handleChange}
              >
                <option value="0">0 - Low Activity</option>
                <option value="1">1 - Medium Activity</option>
                <option value="2">2 - High Activity</option>
              </select>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <button 
          type="submit" 
          disabled={loading}
          className="w-full relative group overflow-hidden inline-flex items-center justify-center py-4 px-8 rounded-xl text-sm font-black text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-500 hover:to-indigo-500 shadow-lg shadow-blue-600/30 hover:shadow-xl hover:shadow-blue-500/50 transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
        >
          <span className="relative z-10 flex items-center gap-2">
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Evaluating XGBoost Classifier...</span>
              </>
            ) : (
              <>
                <Activity size={18} className="group-hover:rotate-12 transition-transform duration-300" />
                <span>Run AI Customer Prediction</span>
              </>
            )}
          </span>
          {!loading && (
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
          )}
        </button>
      </form>
    </div>
  );
};

export default InputForm;
