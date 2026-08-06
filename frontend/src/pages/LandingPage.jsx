import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight, BrainCircuit, ShieldCheck, BarChart3, Users, Zap, Award, Layers, CheckCircle2 } from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full space-y-16 py-4 animate-in fade-in duration-500 pb-16">
      {/* 2026 Futuristic Hero Section */}
      <div className="relative overflow-hidden rounded-3xl glass-panel p-8 sm:p-14 border border-slate-800 shadow-2xl">
        {/* Glow backdrop decorative blobs */}
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-blue-600/25 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-indigo-600/25 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-wider">
            <Sparkles size={15} className="text-blue-400 animate-spin" style={{ animationDuration: '6s' }} /> Next-Gen Customer Behavioral AI
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] font-heading">
            Predict & Retain High-Value <span className="gradient-text-blue">Customers with AI</span>
          </h1>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl font-medium">
            Transform raw purchasing frequency, lifetime spend, and engagement attributes into accurate return forecasts. Prevent churn before it happens with XGBoost machine learning.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <button 
              onClick={() => navigate('/predict')}
              className="group inline-flex items-center gap-3 px-8 py-4 rounded-xl text-base font-extrabold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-500 hover:to-indigo-500 shadow-xl shadow-blue-600/30 hover:shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
            >
              <BrainCircuit size={22} /> Launch AI Intelligence Studio
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      {/* Stats Counter Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { icon: <Users className="text-blue-400" />, title: 'RFM Metrics', subtitle: 'Frequency & Spend Analytics' },
          { icon: <Zap className="text-amber-400" />, title: '< 50ms Inference', subtitle: 'FastAPI Microservice Engine' },
          { icon: <BarChart3 className="text-emerald-400" />, title: 'XGBoost ML Model', subtitle: 'Trained on Retail Datasets' },
          { icon: <Award className="text-indigo-400" />, title: 'SHAP Attribution', subtitle: 'Explainable AI Feature Weights' },
        ].map((item, idx) => (
          <div key={idx} className="glass-card glass-card-hover rounded-2xl p-6 border border-slate-800 space-y-2">
            <div className="p-3 rounded-xl bg-slate-900/80 w-fit border border-slate-800">
              {item.icon}
            </div>
            <h4 className="text-base font-extrabold text-white">{item.title}</h4>
            <p className="text-xs text-slate-400 font-medium">{item.subtitle}</p>
          </div>
        ))}
      </div>

      {/* Feature Deep-Dive Cards */}
      <div className="glass-panel rounded-3xl p-8 sm:p-10 border border-slate-800 shadow-2xl space-y-8">
        <div className="max-w-2xl">
          <span className="text-xs font-extrabold uppercase tracking-wider text-blue-400">Core Architecture</span>
          <h3 className="text-2xl sm:text-3xl font-black text-white mt-1">Why Customer Intelligence Matters</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-3 p-6 rounded-2xl bg-slate-900/60 border border-slate-800">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20 flex items-center justify-center font-black">1</div>
            <h4 className="text-lg font-bold text-white">Data-Driven Forecasting</h4>
            <p className="text-slate-400 text-xs leading-relaxed font-medium">
              Eliminate guess-work by scoring customer purchase probability with machine learning algorithms built on historical retail patterns.
            </p>
          </div>

          <div className="space-y-3 p-6 rounded-2xl bg-slate-900/60 border border-slate-800">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 flex items-center justify-center font-black">2</div>
            <h4 className="text-lg font-bold text-white">Smart Segmentation</h4>
            <p className="text-slate-400 text-xs leading-relaxed font-medium">
              Automatically classify customers into VIP Champions, Active Buyers, and At-Risk segments before churn occurs.
            </p>
          </div>

          <div className="space-y-3 p-6 rounded-2xl bg-slate-900/60 border border-slate-800">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center font-black">3</div>
            <h4 className="text-lg font-bold text-white">Tailored Retention Strategy</h4>
            <p className="text-slate-400 text-xs leading-relaxed font-medium">
              Receive AI-guided suggestions on whether to deploy loyalty tier upgrades or win-back promotion discounts.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
