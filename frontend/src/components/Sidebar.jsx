import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, BrainCircuit, Activity, History, Cpu, FileSpreadsheet } from 'lucide-react';
import { useSelector } from 'react-redux';

const Sidebar = () => {
  const location = useLocation();
  const { history, apiStatus } = useSelector((state) => state.predict);

  const navItems = [
    { name: 'Dashboard Overview', path: '/', icon: <LayoutDashboard size={20} /> },
    { name: 'AI Prediction Studio', path: '/predict', icon: <BrainCircuit size={20} /> },
  ];

  return (
    <aside className="w-64 bg-slate-950 border-r border-slate-800/80 text-slate-300 hidden md:flex flex-col h-screen sticky top-0 left-0 shrink-0 z-30">
      {/* Brand Header */}
      <div className="h-20 flex items-center px-6 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
        <div className="p-2 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 text-white shadow-lg shadow-blue-500/20 mr-3">
          <Cpu size={22} className="animate-pulse" />
        </div>
        <div>
          <span className="text-base font-black text-white tracking-tight block font-heading">Customer<span className="text-blue-500">Intel</span></span>
          <span className="text-[10px] font-bold text-slate-400 tracking-wider uppercase block">AI Retention Hub</span>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 py-6 px-4 space-y-6 overflow-y-auto">
        <div>
          <p className="px-3 text-[11px] font-extrabold text-slate-400 uppercase tracking-widest mb-3">Workspace Studio</p>
          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex items-center justify-between px-3.5 py-3 rounded-xl text-xs font-extrabold transition-all duration-200 group ${
                    isActive 
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-600/25' 
                      : 'text-slate-400 hover:bg-slate-900 hover:text-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`transition-colors ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'}`}>
                      {item.icon}
                    </span>
                    {item.name}
                  </div>
                  {isActive && (
                    <div className="w-1.5 h-1.5 rounded-full bg-white animate-ping"></div>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Engine Status Widget */}
        <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-slate-300">
            <span className="flex items-center gap-1.5">
              <History size={14} className="text-blue-400" /> Evaluations Run
            </span>
            <span className="px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 font-black font-mono">
              {history.length}
            </span>
          </div>

          <div className="flex items-center justify-between text-xs font-semibold text-slate-300 pt-2 border-t border-slate-800">
            <span className="flex items-center gap-1.5">
              <Activity size={14} className="text-emerald-400" /> Engine Status
            </span>
            <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md ${
              apiStatus === 'connected' 
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' 
                : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
            }`}>
              {apiStatus === 'connected' ? 'FastAPI Online' : 'Smart Offline'}
            </span>
          </div>
        </div>
      </div>

      {/* Model Spec Footer */}
      <div className="p-4 border-t border-slate-800/80 bg-slate-950">
        <div className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
          <div className="w-8 h-8 rounded-lg bg-blue-600/20 text-blue-400 font-black flex items-center justify-center text-xs">
            ML
          </div>
          <div className="flex-1 truncate">
            <span className="text-xs font-bold text-slate-200 block truncate">XGBoost Classifier</span>
            <span className="text-[10px] text-slate-400 block truncate">v1.2 Active Pipeline</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
