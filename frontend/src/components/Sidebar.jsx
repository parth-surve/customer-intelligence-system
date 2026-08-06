import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, BrainCircuit, Activity, BarChart2, CheckCircle2 } from 'lucide-react';
import { useSelector } from 'react-redux';

const Sidebar = () => {
  const location = useLocation();
  const { history, apiStatus } = useSelector((state) => state.predict);

  const navItems = [
    { name: 'Overview', path: '/', icon: <LayoutDashboard size={18} /> },
    { name: 'AI Prediction Studio', path: '/predict', icon: <BrainCircuit size={18} /> },
  ];

  return (
    <aside className="w-60 bg-white dark:bg-slate-950 border-r border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hidden md:flex flex-col h-screen sticky top-0 left-0 shrink-0 z-30">
      {/* Workspace Brand Header */}
      <div className="h-16 flex items-center px-5 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-blue-600 text-white flex items-center justify-center font-black text-xs shadow-2xs">
            CI
          </div>
          <div>
            <span className="text-sm font-bold text-slate-900 dark:text-white tracking-tight block">Customer Intel</span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 block font-normal">Retention & Churn</span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 py-5 px-3 space-y-6 overflow-y-auto">
        <div>
          <p className="px-3 text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">Platform</p>
          <nav className="space-y-1">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                    isActive 
                      ? 'bg-slate-100 dark:bg-slate-900 text-blue-600 dark:text-blue-400 font-semibold' 
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900/60 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className={isActive ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400'}>
                      {item.icon}
                    </span>
                    {item.name}
                  </div>
                  {isActive && (
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400"></div>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* System Health Card */}
        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500 dark:text-slate-400 font-normal">Session Queries</span>
            <span className="font-semibold text-slate-900 dark:text-slate-100 font-mono">{history.length}</span>
          </div>

          <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-200 dark:border-slate-800">
            <span className="text-slate-500 dark:text-slate-400 font-normal">API Engine</span>
            <span className={`inline-flex items-center gap-1 text-[11px] font-medium ${
              apiStatus === 'connected' ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'
            }`}>
              <span className={`w-1.5 h-1.5 rounded-full ${
                apiStatus === 'connected' ? 'bg-emerald-500' : 'bg-amber-500'
              }`}></span>
              {apiStatus === 'connected' ? 'Connected' : 'Offline Fallback'}
            </span>
          </div>
        </div>
      </div>

      {/* Model Spec Footer */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2.5 text-xs text-slate-500 dark:text-slate-400">
          <div className="w-2 h-2 rounded-full bg-blue-500"></div>
          <span className="font-medium truncate">XGBoost Customer Classifier v1.2</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
