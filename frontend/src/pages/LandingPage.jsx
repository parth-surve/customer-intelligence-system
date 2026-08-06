import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, BrainCircuit, ShieldCheck, BarChart3, Users, Zap, Award, CheckCircle2 } from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full space-y-12 py-4 pb-16">
      {/* SaaS Hero Section */}
      <div className="saas-card p-8 sm:p-12 border border-slate-200 dark:border-slate-800 space-y-6">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-400 text-xs font-semibold">
            Customer Behavior Forecasting
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight font-heading">
            Predict & Retain High-Value Customers with Machine Learning
          </h1>

          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed font-normal">
            Turn purchasing frequency, lifetime volume, and engagement metrics into actionable repeat purchase forecasts. Detect churn risk before it impacts your growth.
          </p>

          <div className="pt-2">
            <button 
              onClick={() => navigate('/predict')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 transition-colors shadow-2xs"
            >
              <BrainCircuit size={18} /> Open Prediction Workspace
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: <Users className="text-blue-600 dark:text-blue-400" />, title: 'RFM Analytics', subtitle: 'Frequency & Spend Thresholds' },
          { icon: <Zap className="text-amber-600 dark:text-amber-400" />, title: '< 50ms Latency', subtitle: 'FastAPI Microservice Engine' },
          { icon: <BarChart3 className="text-emerald-600 dark:text-emerald-400" />, title: 'XGBoost ML', subtitle: 'Trained on Retail Data' },
          { icon: <Award className="text-indigo-600 dark:text-indigo-400" />, title: 'SHAP Attribution', subtitle: 'Explainable Feature Weights' },
        ].map((item, idx) => (
          <div key={idx} className="saas-card saas-card-hover p-5 border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-800 w-fit">
              {item.icon}
            </div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">{item.title}</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">{item.subtitle}</p>
          </div>
        ))}
      </div>

      {/* Feature Breakdown */}
      <div className="saas-card p-8 border border-slate-200 dark:border-slate-800 space-y-6">
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Platform Capabilities</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Automated customer intelligence pipeline built for ecommerce and retail SaaS</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2 p-4 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <div className="w-7 h-7 rounded-md bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-xs">1</div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">Data-Driven Forecasting</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Calculate repeat purchase probability using machine learning algorithms trained on historical purchase behaviors.
            </p>
          </div>

          <div className="space-y-2 p-4 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <div className="w-7 h-7 rounded-md bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-xs">2</div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">Customer Segmentation</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Automatically flag VIP Champions, Active Buyers, and At-Risk customer tiers before churn occurs.
            </p>
          </div>

          <div className="space-y-2 p-4 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <div className="w-7 h-7 rounded-md bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold text-xs">3</div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">Targeted Engagement Actions</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Receive clear strategy recommendations on whether to trigger VIP loyalty enrollment or win-back promotions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
