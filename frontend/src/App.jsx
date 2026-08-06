import { Routes, Route, Link, useLocation } from 'react-router-dom';
import LandingPage from './pages/LandingPage.jsx';
import PredictPage from './pages/PredictPage.jsx';
import Sidebar from './components/Sidebar.jsx';
import { useSelector } from 'react-redux';
import { LayoutDashboard, BrainCircuit } from 'lucide-react';

function App() {
  const location = useLocation();
  const { apiStatus } = useSelector((state) => state.predict);

  const getPageTitle = () => {
    switch (location.pathname) {
      case '/predict':
        return 'AI Prediction Studio';
      default:
        return 'Overview';
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 w-full overflow-x-hidden font-sans">
      <Sidebar />
      
      <main className="flex-1 flex flex-col min-h-screen overflow-y-auto w-full transition-all">
        {/* Sticky Top Header */}
        <header className="h-16 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-6 sm:px-8 sticky top-0 z-20 w-full">
          <div className="flex items-center gap-3">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white tracking-tight">{getPageTitle()}</h2>
            <span className="hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-500 text-xs font-mono">
              v1.2 Standard Model
            </span>
          </div>

          {/* Mobile Nav Links & Status */}
          <div className="flex items-center gap-3">
            <div className="flex md:hidden items-center gap-1 bg-slate-100 dark:bg-slate-900 p-1 rounded-lg border border-slate-200 dark:border-slate-800">
              <Link 
                to="/" 
                className={`px-2.5 py-1 rounded text-xs font-medium flex items-center gap-1 ${
                  location.pathname === '/' ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 font-semibold' : 'text-slate-500'
                }`}
              >
                <LayoutDashboard size={14} /> Overview
              </Link>
              <Link 
                to="/predict" 
                className={`px-2.5 py-1 rounded text-xs font-medium flex items-center gap-1 ${
                  location.pathname === '/predict' ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 font-semibold' : 'text-slate-500'
                }`}
              >
                <BrainCircuit size={14} /> Predict
              </Link>
            </div>

            <div className="hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs">
              <span className={`w-2 h-2 rounded-full ${
                apiStatus === 'connected' ? 'bg-emerald-500' : 'bg-amber-500'
              }`}></span>
              <span className="text-slate-600 dark:text-slate-400 font-medium">
                {apiStatus === 'connected' ? 'API Online' : 'Offline Fallback'}
              </span>
            </div>
          </div>
        </header>

        {/* Content Container */}
        <div className="p-6 sm:p-8 flex-1 w-full max-w-7xl mx-auto">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/predict" element={<PredictPage />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

export default App;
