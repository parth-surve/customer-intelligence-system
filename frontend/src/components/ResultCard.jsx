import React, { useState } from 'react';
import { CheckCircle2, AlertTriangle, ArrowRight, ShieldCheck, Zap, Info, Layers } from 'lucide-react';
import FeatureImpact from './FeatureImpact';

const ResultCard = ({ result, requestData }) => {
  const [showSHAP, setShowSHAP] = useState(true);
  if (!result) return null;

  const isWillBuy = result.prediction === 1;
  const rawProb = typeof result.probability === 'number' ? result.probability : parseFloat(result.probability || 0);
  const confidence = Math.round(rawProb * 100);

  let segment = { title: 'Standard Repeat Customer', badgeColor: 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-400 border-blue-200 dark:border-blue-800' };
  if (isWillBuy && confidence >= 75) {
    segment = { title: 'High-Value VIP Champion', badgeColor: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800' };
  } else if (isWillBuy) {
    segment = { title: 'Active Repeat Customer', badgeColor: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-400 border-indigo-200 dark:border-indigo-800' };
  } else if (confidence <= 30) {
    segment = { title: 'High Churn Risk (Inactive)', badgeColor: 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-400 border-rose-200 dark:border-rose-800' };
  } else {
    segment = { title: 'At-Risk Customer', badgeColor: 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-400 border-amber-200 dark:border-amber-800' };
  }

  return (
    <div className="space-y-6">
      {/* Primary Result Card */}
      <div className="saas-card p-6 border border-slate-200 dark:border-slate-800 space-y-6">
        {/* Offline notice */}
        {result.isOfflineDemo && (
          <div className="px-3 py-2 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 flex items-center justify-between text-amber-800 dark:text-amber-300 text-xs">
            <div className="flex items-center gap-2">
              <Info size={14} className="text-amber-600 dark:text-amber-400" />
              <span>Offline Fallback Active (Live Preview Mode)</span>
            </div>
            <span className="text-[10px] font-mono font-semibold uppercase">Offline</span>
          </div>
        )}

        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Prediction Intelligence</span>
            <h4 className="text-base font-bold text-slate-900 dark:text-white">Return Forecast</h4>
          </div>
          <span className={`px-2.5 py-1 rounded-md text-xs font-semibold border ${segment.badgeColor}`}>
            {segment.title}
          </span>
        </div>

        {/* Score Readout & Gauge Bar */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {isWillBuy ? (
                <div className="p-2 rounded-lg bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 size={24} />
                </div>
              ) : (
                <div className="p-2 rounded-lg bg-rose-100 dark:bg-rose-950/80 text-rose-600 dark:text-rose-400">
                  <AlertTriangle size={24} />
                </div>
              )}
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {isWillBuy ? 'Customer Likely to Return' : 'High Churn Risk Detected'}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Model confidence score: <span className="font-semibold text-slate-900 dark:text-slate-100">{confidence}%</span>
                </p>
              </div>
            </div>

            <div className="text-right font-mono font-bold text-2xl text-slate-900 dark:text-white">
              {confidence}%
            </div>
          </div>

          {/* Progress Bar */}
          <div className="space-y-1">
            <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div 
                className={`h-full transition-all duration-500 ${isWillBuy ? 'bg-emerald-500' : 'bg-rose-500'}`}
                style={{ width: `${confidence}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Action Suggestion */}
        <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-start gap-3">
          <div className="p-1.5 rounded bg-blue-100 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5">
            <ArrowRight size={16} />
          </div>
          <div>
            <h5 className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Recommended Action</h5>
            <p className="text-xs font-medium text-slate-800 dark:text-slate-200 mt-0.5">
              {isWillBuy 
                ? 'Enroll customer in VIP Loyalty Tier and send exclusive preview offer.' 
                : 'Trigger automated win-back campaign with a 15% discount code.'
              }
            </p>
          </div>
        </div>

        {/* Feature SHAP toggle */}
        <div className="flex justify-end pt-1">
          <button
            onClick={() => setShowSHAP(!showSHAP)}
            className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-900 dark:hover:text-slate-200 font-medium"
          >
            <Layers size={14} /> {showSHAP ? 'Hide Feature Attribution' : 'View Feature Attribution'}
          </button>
        </div>
      </div>

      {/* SHAP Breakdown */}
      {showSHAP && requestData && (
        <FeatureImpact requestData={requestData} result={result} />
      )}
    </div>
  );
};

export default ResultCard;
