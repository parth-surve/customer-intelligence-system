import React from 'react';
import { CheckCircle2, AlertTriangle, ArrowRight, ShieldCheck, Zap, Info } from 'lucide-react';

const ResultCard = ({ result }) => {
  if (!result) return null;

  const isWillBuy = result.prediction === 1;
  const rawProb = typeof result.probability === 'number' ? result.probability : parseFloat(result.probability || 0);
  const confidence = Math.round(rawProb * 100);
  const circumference = 2 * Math.PI * 42; // radius 42
  const strokeDashoffset = circumference - (confidence / 100) * circumference;

  // Segment classification
  let segment = { title: 'Standard Buyer', badgeColor: 'bg-blue-100 text-blue-700 border-blue-200' };
  if (isWillBuy && confidence >= 75) {
    segment = { title: 'High-Value VIP Champion', badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300' };
  } else if (isWillBuy) {
    segment = { title: 'Active Repeat Customer', badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-200' };
  } else if (confidence <= 30) {
    segment = { title: 'High Churn Risk (Inactive)', badgeColor: 'bg-rose-100 text-rose-800 border-rose-300' };
  } else {
    segment = { title: 'At-Risk Customer', badgeColor: 'bg-amber-100 text-amber-800 border-amber-300' };
  }

  return (
    <div className={`
      w-full rounded-2xl shadow-xl p-6 sm:p-8 transition-all duration-500 transform animate-in fade-in slide-in-from-bottom-4 border
      ${isWillBuy 
        ? 'bg-gradient-to-b from-emerald-50/90 via-white to-emerald-50/30 border-emerald-200 shadow-emerald-500/10' 
        : 'bg-gradient-to-b from-rose-50/90 via-white to-rose-50/30 border-rose-200 shadow-rose-500/10'
      }
    `}>
      {/* Offline Mode Alert */}
      {result.isOfflineDemo && (
        <div className="mb-6 px-3.5 py-2 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center gap-2 text-amber-800 text-xs font-semibold">
          <Info size={15} className="text-amber-600 shrink-0" />
          <span>Client Intelligence Fallback active (Live preview prediction mode)</span>
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between pb-6 border-b border-slate-100">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Model Analysis</span>
          <h4 className="text-xl font-extrabold text-slate-900">Prediction Intelligence</h4>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-extrabold border ${segment.badgeColor}`}>
          {segment.title}
        </span>
      </div>

      <div className="mt-6 flex flex-col md:flex-row items-center gap-8">
        {/* Animated Circular Gauge */}
        <div className="relative flex items-center justify-center shrink-0">
          <svg className="w-32 h-32 transform -rotate-90">
            <circle
              cx="64"
              cy="64"
              r="42"
              className="stroke-slate-100"
              strokeWidth="8"
              fill="transparent"
            />
            <circle
              cx="64"
              cy="64"
              r="42"
              className={`transition-all duration-1000 ease-out ${
                isWillBuy ? 'stroke-emerald-500' : 'stroke-rose-500'
              }`}
              strokeWidth="8"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              fill="transparent"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className={`text-3xl font-black ${isWillBuy ? 'text-emerald-600' : 'text-rose-600'}`}>
              {confidence}%
            </span>
            <span className="text-[10px] font-bold tracking-wider uppercase text-slate-400">Return Prob.</span>
          </div>
        </div>

        {/* Prediction Status Details */}
        <div className="flex-1 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2.5 mb-2">
            {isWillBuy ? (
              <CheckCircle2 className="w-7 h-7 text-emerald-500 shrink-0" />
            ) : (
              <AlertTriangle className="w-7 h-7 text-rose-500 shrink-0" />
            )}
            <h3 className={`text-2xl font-black tracking-tight ${isWillBuy ? 'text-emerald-700' : 'text-rose-700'}`}>
              {isWillBuy ? 'Customer Likely to Return' : 'High Customer Churn Risk'}
            </h3>
          </div>

          <p className="text-slate-600 text-sm leading-relaxed mb-4">
            {isWillBuy
              ? `The XGBoost classifier predicts with ${confidence}% confidence that this customer will complete a repeat purchase based on their RFM behavioral profile.`
              : `The model flags this customer as unlikely to return (${confidence}% probability). Tactical intervention is recommended.`
            }
          </p>

          <div className="flex flex-wrap gap-2 justify-center md:justify-start">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white border border-slate-200 text-slate-700 text-xs font-semibold shadow-2xs">
              <ShieldCheck size={13} className="text-blue-500" /> High Model Confidence
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white border border-slate-200 text-slate-700 text-xs font-semibold shadow-2xs">
              <Zap size={13} className="text-amber-500" /> Instant Inference
            </span>
          </div>
        </div>
      </div>

      {/* Suggested Action Card */}
      <div className="mt-8 p-4 rounded-xl bg-white border border-slate-200/80 shadow-xs flex items-start gap-3">
        <div className={`p-2 rounded-lg shrink-0 mt-0.5 ${isWillBuy ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
          <ArrowRight size={18} />
        </div>
        <div>
          <h5 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">Recommended Action</h5>
          <p className="text-sm font-semibold text-slate-800 mt-0.5">
            {isWillBuy 
              ? 'Enroll in VIP Loyalty Tier & offer exclusive early access to upcoming product launches.' 
              : 'Trigger automated win-back campaign with a 15% discount coupon and product recommendations.'
            }
          </p>
        </div>
      </div>
    </div>
  );
};

export default ResultCard;
