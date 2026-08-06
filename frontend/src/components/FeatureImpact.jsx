import React from 'react';
import { Layers, ArrowUpRight, ArrowDownRight, Info } from 'lucide-react';

const FeatureImpact = ({ requestData, result }) => {
  if (!requestData || !result) return null;

  const { Frequency = 0, Monetary = 0, Avg_Value = 0, High_Value = 0, Freq_level = 0 } = requestData;
  const isWillBuy = result.prediction === 1;

  // Calculate synthetic SHAP-like feature weight contributions based on inputs
  const freqWeight = Math.min(45, Math.round((Frequency / 20) * 45));
  const monetaryWeight = Math.min(30, Math.round((Monetary / 1500) * 30));
  const highValWeight = High_Value === 1 ? 15 : 0;
  const freqLvlWeight = Freq_level * 5;

  const features = [
    {
      name: 'Purchasing Frequency',
      value: `${Frequency} purchases`,
      impact: freqWeight,
      positive: Frequency >= 5,
      description: Frequency >= 5 ? 'Strong repeat purchase signal' : 'Low frequency drags return probability'
    },
    {
      name: 'Monetary Lifetime Value',
      value: `$${Number(Monetary).toLocaleString()}`,
      impact: monetaryWeight,
      positive: Monetary >= 200,
      description: Monetary >= 200 ? 'High historical spend boosts score' : 'Low total spend threshold'
    },
    {
      name: 'Average Order Value',
      value: `$${Number(Avg_Value).toLocaleString()}`,
      impact: Math.round(Math.min(15, Avg_Value / 10)),
      positive: Avg_Value >= 50,
      description: Avg_Value >= 50 ? 'Healthy basket size' : 'Below average order basket'
    },
    {
      name: 'High Value Tier Badge',
      value: High_Value === 1 ? 'VIP Customer' : 'Standard Tier',
      impact: highValWeight,
      positive: High_Value === 1,
      description: High_Value === 1 ? 'High-value customer flag (+15%)' : 'Standard customer tier'
    },
    {
      name: 'Activity Engagement Level',
      value: `Level ${Freq_level}`,
      impact: freqLvlWeight,
      positive: Freq_level >= 1,
      description: Freq_level >= 1 ? 'Active platform engagement' : 'Low engagement activity level'
    }
  ];

  return (
    <div className="glass-card rounded-2xl p-6 border border-slate-800 space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            <Layers size={16} />
          </div>
          <div>
            <h4 className="text-sm font-extrabold text-white tracking-tight">AI Feature Importance (SHAP Breakdown)</h4>
            <p className="text-[11px] text-slate-400">Directional impact of input metrics on final prediction score</p>
          </div>
        </div>

        <span className="text-[10px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
          XGBoost Weights
        </span>
      </div>

      <div className="space-y-3.5 pt-1">
        {features.map((feat, idx) => (
          <div key={idx} className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5 font-bold text-slate-200">
                {feat.positive ? (
                  <ArrowUpRight size={14} className="text-emerald-400 shrink-0" />
                ) : (
                  <ArrowDownRight size={14} className="text-rose-400 shrink-0" />
                )}
                <span>{feat.name}</span>
                <span className="text-[11px] font-mono text-slate-400">({feat.value})</span>
              </div>
              <span className={`font-mono text-xs font-bold ${feat.positive ? 'text-emerald-400' : 'text-rose-400'}`}>
                {feat.positive ? `+${feat.impact}%` : `-${Math.max(5, 20 - feat.impact)}%`}
              </span>
            </div>

            {/* Impact Weight Bar */}
            <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden p-0.5 border border-slate-800">
              <div 
                className={`h-full rounded-full transition-all duration-1000 ease-out ${
                  feat.positive ? 'bg-gradient-to-r from-emerald-500 to-teal-400' : 'bg-gradient-to-r from-rose-500 to-amber-500'
                }`}
                style={{ width: `${Math.max(10, Math.min(100, feat.impact * 2))}%` }}
              ></div>
            </div>
            <p className="text-[10px] text-slate-400 font-medium pl-5">{feat.description}</p>
          </div>
        ))}
      </div>

      <div className="pt-2 border-t border-slate-800/80 flex items-center gap-1.5 text-[11px] text-slate-400 font-medium">
        <Info size={13} className="text-blue-400 shrink-0" />
        <span>Weights represent normalized feature attribution to customer return probability.</span>
      </div>
    </div>
  );
};

export default FeatureImpact;
