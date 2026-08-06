import React, { useState } from 'react';
import { CheckCircle2, AlertTriangle, ArrowRight, ShieldCheck, Zap, Info, Layers } from 'lucide-react';
import FeatureImpact from './FeatureImpact';

const ResultCard = ({ result, requestData }) => {
  const [showSHAP, setShowSHAP] = useState(true);
  if (!result) return null;

  const isWillBuy = result.prediction === 1;
  const rawProb = typeof result.probability === 'number' ? result.probability : parseFloat(result.probability || 0);
  const confidence = Math.round(rawProb * 100);
  const circumference = 2 * Math.PI * 44;
  const strokeDashoffset = circumference - (confidence / 100) * circumference;

  let segment = { title: 'Standard Repeat Customer', badgeColor: 'bg-blue-500/10 text-blue-400 border-blue-500/30' };
  if (isWillBuy && confidence >= 75) {
    segment = { title: 'High-Value VIP Champion', badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' };
  } else if (isWillBuy) {
    segment = { title: 'Active Repeat Customer', badgeColor: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30' };
  } else if (confidence <= 30) {
    segment = { title: 'High Churn Risk (Inactive)', badgeColor: 'bg-rose-500/10 text-rose-400 border-rose-500/30' };
  } else {
    segment = { title: 'At-Risk Customer', badgeColor: 'bg-amber-500/10 text-amber-400 border-amber-500/30' };
  }

  return (
    <div className="space-y-6">
      {/* Primary Result Glass Card */}
      <div className={`
        glass-panel rounded-3xl p-6 sm:p-8 border transition-all duration-500 transform animate-in fade-in slide-in-from-bottom-4 relative overflow-hidden
        ${isWillBuy ? 'border-emerald-500/30 glow-emerald' : 'border-rose-500/30 glow-rose'}
      `}>
        {/* Decorative ambient background */}
        <div className={`absolute -top-16 -right-16 w-48 h-48 rounded-full blur-3xl pointer-events-none ${isWillBuy ? 'bg-emerald-500/20' : 'bg-rose-500/20'}`}></div>

        {/* Offline fallback note */}
        {result.isOfflineDemo && (
          <div className="mb-5 px-3.5 py-2 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-between text-amber-300 text-xs font-semibold">
            <div className="flex items-center gap-2">
              <Info size={15} className="text-amber-400 shrink-0" />
              <span>Smart Client Engine Active (Live Preview Mode)</span>
            </div>
            <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-amber-500/20 border border-amber-500/30">Offline</span>
          </div>
        )}

        {/* Header */}
        <div className="flex items-center justify-between pb-5 border-b border-slate-800">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">Prediction Intelligence</span>
            <h4 className="text-xl font-black text-white tracking-tight">Return Likelihood Analysis</h4>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-extrabold border ${segment.badgeColor}`}>
            {segment.title}
          </span>
        </div>

        {/* Gauge & Metrics */}
        <div className="mt-6 flex flex-col md:flex-row items-center gap-8">
          {/* Glowing Circular Gauge Meter */}
          <div className="relative flex items-center justify-center shrink-0">
            <svg className="w-36 h-36 transform -rotate-90">
              <circle
                cx="72"
                cy="72"
                r="44"
                className="stroke-slate-900"
                strokeWidth="10"
                fill="transparent"
              />
              <circle
                cx="72"
                cy="72"
                r="44"
                className={`transition-all duration-1000 ease-out ${
                  isWillBuy ? 'stroke-emerald-400' : 'stroke-rose-400'
                }`}
                strokeWidth="10"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                fill="transparent"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className={`text-3xl font-black font-mono ${isWillBuy ? 'text-emerald-400' : 'text-rose-400'}`}>
                {confidence}%
              </span>
              <span className="text-[9px] font-extrabold tracking-widest uppercase text-slate-400">Probability</span>
            </div>
          </div>

          {/* Details */}
          <div className="flex-1 text-center md:text-left space-y-3">
            <div className="flex items-center justify-center md:justify-start gap-2.5">
              {isWillBuy ? (
                <CheckCircle2 className="w-7 h-7 text-emerald-400 shrink-0" />
              ) : (
                <AlertTriangle className="w-7 h-7 text-rose-400 shrink-0" />
              )}
              <h3 className={`text-2xl font-black tracking-tight ${isWillBuy ? 'text-emerald-400' : 'text-rose-400'}`}>
                {isWillBuy ? 'Customer Likely to Return' : 'High Customer Churn Risk'}
              </h3>
            </div>

            <p className="text-slate-300 text-xs leading-relaxed font-medium max-w-md">
              {isWillBuy
                ? `Model indicates a high probability (${confidence}%) of repeat purchase based on recent purchase frequency and spending threshold.`
                : `Model flags this customer profile as unlikely to return (${confidence}% probability). Recommended intervention to prevent loss.`
              }
            </p>

            <div className="flex flex-wrap gap-2 justify-center md:justify-start pt-1">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 text-[11px] font-semibold">
                <ShieldCheck size={13} className="text-blue-400" /> High Model Confidence
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 text-[11px] font-semibold">
                <Zap size={13} className="text-amber-400" /> Real-time XGBoost
              </span>
              <button
                onClick={() => setShowSHAP(!showSHAP)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-[11px] font-bold hover:bg-indigo-500/20 transition-colors"
              >
                <Layers size={13} /> {showSHAP ? 'Hide Feature SHAP' : 'View Feature SHAP'}
              </button>
            </div>
          </div>
        </div>

        {/* Action Suggestion */}
        <div className="mt-6 p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-start gap-3">
          <div className={`p-2 rounded-xl shrink-0 mt-0.5 ${isWillBuy ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'}`}>
            <ArrowRight size={18} />
          </div>
          <div>
            <h5 className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">AI Engagement Strategy</h5>
            <p className="text-xs font-semibold text-slate-200 mt-0.5">
              {isWillBuy 
                ? 'Enroll in VIP Loyalty Tier & send early access invitation to upcoming product releases.' 
                : 'Trigger win-back campaign with automated 15% discount code and recommended product catalog.'
              }
            </p>
          </div>
        </div>
      </div>

      {/* SHAP Feature Impact Breakdown */}
      {showSHAP && requestData && (
        <FeatureImpact requestData={requestData} result={result} />
      )}
    </div>
  );
};

export default ResultCard;
