import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles } from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-4xl w-full mx-auto py-16 px-4 flex flex-col items-center animate-fade-in">
      <div className="max-w-2xl flex flex-col items-center text-center">
        <div className="bg-white p-6 rounded-full shadow-[0_10px_25px_-5px_rgba(59,130,246,0.1),0_8px_10px_-6px_rgba(59,130,246,0.1)] mb-8 text-blue-500">
          <Sparkles size={48} />
        </div>
        
        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-slate-800 mb-4 bg-gradient-to-r from-blue-500 to-slate-800 bg-clip-text text-transparent">
          Customer Intelligence System
        </h1>
        
        <p className="text-lg md:text-xl text-slate-500 leading-relaxed max-w-xl">
          Predict customer purchase behavior using AI. 
          Upload your data, analyze the trends, and get actionable insights to boost retention.
        </p>
        
        <button 
          className="mt-10 inline-flex items-center justify-center px-8 py-4 text-lg font-semibold rounded-xl text-white bg-blue-500 hover:bg-blue-600 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/30"
          onClick={() => navigate('/predict')}
        >
          Predict Customer Now
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 w-full mt-20">
        <div className="bg-white p-8 rounded-2xl text-center shadow-sm border border-slate-200 transition-all hover:-translate-y-1 hover:shadow-xl">
          <h3 className="text-xl font-semibold mb-3 text-slate-800">Data Driven</h3>
          <p className="text-slate-500 text-sm md:text-base">Utilize historical data to forecast future purchase chances</p>
        </div>
        <div className="bg-white p-8 rounded-2xl text-center shadow-sm border border-slate-200 transition-all hover:-translate-y-1 hover:shadow-xl">
          <h3 className="text-xl font-semibold mb-3 text-slate-800">AI Powered</h3>
          <p className="text-slate-500 text-sm md:text-base">Advanced machine learning to determine purchase probability</p>
        </div>
        <div className="bg-white p-8 rounded-2xl text-center shadow-sm border border-slate-200 transition-all hover:-translate-y-1 hover:shadow-xl">
          <h3 className="text-xl font-semibold mb-3 text-slate-800">Actionable</h3>
          <p className="text-slate-500 text-sm md:text-base">Get insights to guide your next marketing and retention steps</p>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
