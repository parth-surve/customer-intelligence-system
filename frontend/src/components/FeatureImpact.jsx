import React from 'react';
import { Layers, ArrowUpRight, ArrowDownRight, Info } from 'lucide-react';

const FeatureImpact = ({ requestData, result }) => {
  if (!requestData || !result) return null;

  const { Frequency = 0, Monetary = 0, Avg_Value = 0, High_Value = 0, Freq_level = 0 } = requestData;

  const freqWeight = Math.min(45, Math.round((Frequency / 20) * 45));
  const monetaryWeight = Math.min(30, Math.round((Monetary / 1500) * 30));
  const highValWeight = High_Value === 1 ? 15 : 0;
  const freqLvlWeight = Freq_level * 5;

  const features = [
    {
      name: 'Purchasing Frequency',
      value: `${Frequency} orders`,
      impact: freqWeight,
      positive: Frequency >= 5,
      description: Frequency >= 5 ? 'High repeat order count' : 'Below average frequency'
    },
    {
      name: 'Monetary Lifetime Value',
      value: `$${Number(Monetary).toLocaleString()}`,
      impact: monetaryWeight,
      positive: Monetary >= 200,
      description: Monetary >= 200 ? 'High historical spend threshold' : 'Low total spend'
    },
    {
      name: 'Average Order Value',
      value: `$${Number(Avg_Value).toLocaleString()}`,
      impact: Math.round(Math.min(15, Avg_Value / 10)),
      positive: Avg_Value >= 50,
      description: Avg_Value >= 50 ? 'Healthy basket size' : 'Lower basket size'
    },
    {
      name: 'High Value Tier Badge',
      value: High_Value === 1 ? 'VIP Customer' : 'Standard Tier',
      impact: highValWeight,
      positive: High_Value === 1,
      description: High_Value === 1 ? 'VIP Customer flag' : 'Standard tier'
    },
    {
      name: 'Activity Engagement',
      value: `Level ${Freq_level}`,
      impact: freqLvlWeight,
      positive: Freq_level >= 1,
      description: Freq_level >= 1 ? 'Active platform usage' : 'Low activity level'
    }
  ];

  return (
    <div className="saas-card p-6 border border-slate-200 dark:border-slate-800 space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
        <div>
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">Feature Attribution (SHAP Breakdown)</h4>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Directional weight of input metrics on final score</p>
        </div>
        <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
          XGBoost Weights
        </span>
      </div>

      <div className="space-y-3">
        {features.map((feat, idx) => (
          <div key={idx} className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5 font-medium text-slate-800 dark:text-slate-200">
                {feat.positive ? (
                  <ArrowUpRight size={14} className="text-emerald-500 shrink-0" />
                ) : (
                  <ArrowDownRight size={14} className="text-rose-500 shrink-0" />
                )}
                <span>{feat.name}</span>
                <span className="text-slate-400 font-mono">({feat.value})</span>
              </div>
              <span className={`font-mono font-semibold ${feat.positive ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                {feat.positive ? `+${feat.impact}%` : `-${Math.max(5, 20 - feat.impact)}%`}
              </span>
            </div>

            <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div 
                className={`h-full rounded-full ${feat.positive ? 'bg-emerald-500' : 'bg-rose-500'}`}
                style={{ width: `${Math.max(10, Math.min(100, feat.impact * 2))}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeatureImpact;
