import React from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';

const ResultCard = ({ result }) => {
  if (!result) return null;

  // Assume result = { prediction: 1 | 0, probability: 0.82 }
  const isWillBuy = result.prediction === 1;
  const confidence = Math.round((result.probability || 0) * 100);

  return (
    <div className={`
      animate-fade-in w-full max-w-lg mx-auto mt-8 rounded-2xl shadow-lg p-6 sm:p-8 border-t-[6px]
      ${isWillBuy 
        ? 'bg-emerald-50 border-emerald-500' 
        : 'bg-red-50 border-red-500'
      }
    `}>
      <div className="border-b border-black/5 pb-4 mb-6">
        <h3 className="text-xl font-bold text-center text-slate-800 m-0">Prediction Result</h3>
      </div>
      
      <div className="flex flex-col items-center text-center">
        <div className="flex justify-center mb-4">
          {isWillBuy 
            ? <CheckCircle2 size={64} className="text-emerald-500 drop-shadow-sm" /> 
            : <XCircle size={64} className="text-red-500 drop-shadow-sm" />
          }
        </div>
        
        <h4 className={`text-2xl font-extrabold mb-2 ${isWillBuy ? 'text-emerald-600' : 'text-red-600'}`}>
          {isWillBuy ? 'Customer WILL Buy Again' : 'Customer will NOT Buy Again'}
        </h4>
        
        <div className="text-lg text-slate-600">
          Confidence: <strong className="text-slate-800">{confidence}%</strong>
        </div>

        <div className="mt-8 bg-white/60 p-4 rounded-xl text-left w-full border border-black/5">
          <p className="text-sm font-semibold text-slate-500 mb-1">Suggested Action:</p>
          <p className="text-base font-medium text-slate-800">
            {isWillBuy 
              ? '→ Offer loyalty rewards to maintain engagement' 
              : '→ Send a re-engagement email or targeted promotion'
            }
          </p>
        </div>
      </div>
    </div>
  );
};

export default ResultCard;
