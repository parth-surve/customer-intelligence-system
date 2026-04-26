import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Target, BrainCircuit } from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();

  const navItems = [
    { name: 'Overview', path: '/', icon: <LayoutDashboard size={20} /> },
    { name: 'AI Prediction', path: '/predict', icon: <BrainCircuit size={20} /> },
  ];

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 text-slate-300 hidden md:flex flex-col min-h-screen fixed left-0 top-0">
      <div className="h-20 flex items-center px-6 border-b border-slate-800/50">
        <Target className="text-blue-500 mr-3" size={28} />
        <span className="text-lg font-bold text-white tracking-tight">Customer<span className="text-blue-500">Intel</span></span>
      </div>

      <div className="flex-1 py-8 overflow-y-auto">
        <nav className="space-y-1.5 px-4">
          <p className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">Core Platform</p>
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  isActive 
                    ? 'bg-blue-600/10 text-blue-400 font-medium' 
                    : 'hover:bg-slate-800 hover:text-white'
                }`}
              >
                <div className={`${isActive ? 'text-blue-500' : 'text-slate-500'}`}>
                  {item.icon}
                </div>
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
