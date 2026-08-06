import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight, BrainCircuit, ShieldCheck, BarChart3, Users, Zap, Award } from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full space-y-16 py-6 animate-in fade-in duration-500 pb-16">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 text-white p-8 sm:p-14 border border-slate-800 shadow-2xl">
        {/* Glow backdrop decorative elements */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-300 text-xs font-bold uppercase tracking-wider">
            <Sparkles size={15} className="text-blue-400 animate-spin" style={{ animationDuration: '6s' }} /> Next-Gen Behavioral Analytics
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]">
            Predict & Retain High-Value <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-cyan-400 bg-clip-text text-transparent">Customers with AI</span>
          </h1>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl font-medium">
            Empower your marketing and growth strategy using machine learning. Transform purchase frequency, monetary volume, and customer engagement metrics into actionable retention forecasts.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <button 
              onClick={() => navigate('/predict')}
              className="group inline-flex items-center gap-3 px-8 py-4 rounded-xl text-base font-extrabold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-xl shadow-blue-600/30 hover:shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 hover:-translate-y-0.5"
            >
              <BrainCircuit size={20} /> Launch AI Intelligence Studio
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { icon: <Users className="text-blue-500" />, title: 'RFM Analytics', subtitle: 'Recency, Frequency & Spend' },
          { icon: <Zap className="text-amber-500" />, title: 'Sub-second Inference', subtitle: 'FastAPI Microservice Engine' },
          { icon: <BarChart3 className="text-emerald-500" />, title: 'XGBoost ML', subtitle: 'Trained on Retail Data' },
          { icon: <Award className="text-indigo-500" />, title: 'Actionable Insights', subtitle: 'Targeted Retention Strategy' },
        ].map((item, idx) => (
          <div key={idx} className="p-6 rounded-2xl bg-white/80 backdrop-blur-xl border border-slate-200/80 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <div className="p-3 rounded-xl bg-slate-50 w-fit border border-slate-100 mb-4">
              {item.icon}
            </div>
            <h4 className="text-base font-extrabold text-slate-900">{item.title}</h4>
            <p className="text-xs text-slate-500 mt-1 font-medium">{item.subtitle}</p>
          </div>
        ))}
      </div>

      {/* Feature Deep Dive */}
      <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 sm:p-10 border border-slate-200/80 shadow-xl space-y-8">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Core Capabilities</span>
          <h3 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">Why Customer Intelligence Matters</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-3 p-5 rounded-2xl bg-slate-50/60 border border-slate-100">
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center font-bold">1</div>
            <h4 className="text-lg font-bold text-slate-900">Data-Driven Forecasting</h4>
            <p className="text-slate-500 text-xs leading-relaxed font-medium">
              Eliminate guess-work by scoring customer purchase probability with machine learning algorithms built on historical retail patterns.
            </p>
          </div>

          <div className="space-y-3 p-5 rounded-2xl bg-slate-50/60 border border-slate-100">
            <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold">2</div>
            <h4 className="text-lg font-bold text-slate-900">Smart Segmentation</h4>
            <p className="text-slate-500 text-xs leading-relaxed font-medium">
              Automatically identify VIP Champions, Standard Repeat Buyers, and At-Risk customers before churn happens.
            </p>
          </div>

          <div className="space-y-3 p-5 rounded-2xl bg-slate-50/60 border border-slate-100">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold">3</div>
            <h4 className="text-lg font-bold text-slate-900">Tailored Campaigns</h4>
            <p className="text-slate-500 text-xs leading-relaxed font-medium">
              Receive AI-guided suggestions on whether to deploy loyalty tier upgrades or win-back promotion discounts.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
