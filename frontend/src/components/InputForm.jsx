import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { predictCustomer } from '../store/predictSlice';
import { Activity, DollarSign, Target, TrendingUp, BarChart2, RefreshCw, Layers } from 'lucide-react';

const PRESETS = [
  {
    id: 'vip',
    name: 'VIP Customer',
    badge: 'High Loyalty',
    data: { Frequency: '18', Monetary: '1450.00', Avg_Value: '80.55', High_Value: '1', Freq_level: '2' }
  },
  {
    id: 'active',
    name: 'Standard Repeat',
    badge: 'Active',
    data: { Frequency: '6', Monetary: '480.00', Avg_Value: '80.00', High_Value: '0', Freq_level: '1' }
  },
  {
    id: 'atrisk',
    name: 'Low Activity',
    badge: 'At-Risk',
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

  return (
    <div className="saas-card p-6 border border-slate-200 dark:border-slate-800 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">Customer Data Matrix</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Input customer metrics or select a test profile</p>
        </div>

        <button 
          type="button" 
          onClick={handleReset}
          className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-900 dark:hover:text-slate-200 transition-colors px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900"
        >
          <RefreshCw size={12} /> Reset
        </button>
      </div>

      {/* Profile Presets */}
      <div className="space-y-1.5">
        <label className="saas-label text-slate-500 dark:text-slate-400 font-semibold">Test Profiles:</label>
        <div className="grid grid-cols-3 gap-2">
          {PRESETS.map((p) => {
            const isSelected = activePreset === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => applyPreset(p)}
                className={`p-2.5 rounded-lg border text-left transition-colors ${
                  isSelected 
                    ? 'border-blue-600 bg-blue-50/50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 font-medium' 
                    : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                <div className="text-xs font-semibold flex items-center justify-between">
                  <span>{p.name}</span>
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 font-mono">
                  Freq {p.data.Frequency} · ${p.data.Monetary}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Form Controls */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="saas-label">Purchasing Frequency</label>
            <input 
              type="number" 
              name="Frequency"
              className="saas-input" 
              value={formData.Frequency}
              onChange={handleChange}
              required 
              min="0"
              placeholder="e.g. 8"
            />
          </div>

          <div>
            <label className="saas-label">Monetary Total ($)</label>
            <input 
              type="number" 
              name="Monetary"
              className="saas-input" 
              value={formData.Monetary}
              onChange={handleChange}
              required 
              min="0"
              step="0.01"
              placeholder="e.g. 620.50"
            />
          </div>
        </div>

        <div>
          <label className="saas-label">Average Order Value ($)</label>
          <input 
            type="number" 
            name="Avg_Value"
            className="saas-input" 
            value={formData.Avg_Value}
            onChange={handleChange}
            required 
            min="0"
            step="0.01"
            placeholder="e.g. 77.56"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="saas-label">High Value Segment</label>
            <select 
              name="High_Value"
              className="saas-input" 
              value={formData.High_Value}
              onChange={handleChange}
            >
              <option value="1">Yes (VIP Tier)</option>
              <option value="0">No (Standard Tier)</option>
            </select>
          </div>

          <div>
            <label className="saas-label">Activity Level</label>
            <select 
              name="Freq_level"
              className="saas-input" 
              value={formData.Freq_level}
              onChange={handleChange}
            >
              <option value="0">0 - Low Activity</option>
              <option value="1">1 - Medium Activity</option>
              <option value="2">2 - High Activity</option>
            </select>
          </div>
        </div>

        {/* Primary Action Button */}
        <button 
          type="submit" 
          disabled={loading}
          className="w-full py-2.5 px-4 rounded-lg text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 transition-colors shadow-2xs disabled:opacity-60 flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Processing ML Model...</span>
            </>
          ) : (
            <>
              <Activity size={16} />
              <span>Run Customer Prediction</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default InputForm;
