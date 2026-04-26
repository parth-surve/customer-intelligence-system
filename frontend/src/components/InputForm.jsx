import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { predictCustomer } from '../store/predictSlice';
import { Activity, DollarSign, Target, TrendingUp, BarChart2 } from 'lucide-react';

const InputForm = () => {
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.predict);

  const [formData, setFormData] = useState({
    Frequency: '',
    Monetary: '',
    Avg_Value: '',
    High_Value: '0',
    Freq_level: '0'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      Frequency: Number(formData.Frequency),
      Monetary: Number(formData.Monetary),
      Avg_Value: Number(formData.Avg_Value),
      High_Value: Number(formData.High_Value),
      Freq_level: Number(formData.Freq_level)
    };
    dispatch(predictCustomer(payload));
  };

  const inputClasses = "w-full pl-11 pr-4 py-3 border border-slate-200 rounded-xl text-base font-normal bg-slate-50 text-slate-800 transition-all focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:bg-white shadow-sm";
  const labelClasses = "block text-sm font-semibold text-slate-600 mb-2";

  return (
    <div className="bg-white rounded-2xl shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-1px_rgba(0,0,0,0.06)] p-6 sm:p-8 w-full border border-slate-100">
      <div className="mb-8 border-b border-slate-100 pb-4 flex justify-between items-end">
        <div>
          <h3 className="text-2xl font-bold text-slate-800">Customer Data</h3>
          <p className="text-slate-500 text-sm mt-1">Configure profile metrics for AI analysis</p>
        </div>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="relative">
            <label className={labelClasses}>Purchasing Frequency</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Activity className="h-5 w-5 text-slate-400" />
              </div>
              <input 
                type="number" 
                name="Frequency"
                className={inputClasses} 
                value={formData.Frequency}
                onChange={handleChange}
                required 
                min="0"
                placeholder="Total purchases (e.g., 5)"
              />
            </div>
          </div>
          
          <div className="relative">
            <label className={labelClasses}>Monetary Total ($)</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <DollarSign className="h-5 w-5 text-slate-400" />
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
                placeholder="Lifetime value (e.g., 500.00)"
              />
            </div>
          </div>
        </div>

        <div className="relative">
          <label className={labelClasses}>Average Order Value ($)</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <TrendingUp className="h-5 w-5 text-slate-400" />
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
              placeholder="e.g., 100.00"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-2">
          <div className="relative">
            <label className={labelClasses}>High Value Segment</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Target className="h-5 w-5 text-slate-400" />
              </div>
              <select 
                name="High_Value"
                className={inputClasses} 
                value={formData.High_Value}
                onChange={handleChange}
              >
                <option value="1">Yes (Premium Customer)</option>
                <option value="0">No (Standard Customer)</option>
              </select>
            </div>
          </div>

          <div className="relative">
            <label className={labelClasses}>Activity Level</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <BarChart2 className="h-5 w-5 text-slate-400" />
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

        <button 
          type="submit" 
          className="w-full relative group overflow-hidden inline-flex items-center justify-center px-8 py-4 text-base font-bold rounded-xl text-white bg-blue-600 hover:bg-blue-700 transition-all hover:shadow-xl hover:shadow-blue-500/40 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:shadow-none" 
          disabled={loading}
        >
          <span className="relative z-10 flex items-center gap-2">
            {loading ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processing Model...
              </>
            ) : (
              <>
                <Activity size={20} /> Generate AI Prediction
              </>
            )}
          </span>
          {!loading && <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>}
        </button>
      </form>
    </div>
  );
};

export default InputForm;
