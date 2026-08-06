import { Routes, Route, Link, useLocation } from 'react-router-dom';
import LandingPage from './pages/LandingPage.jsx';
import PredictPage from './pages/PredictPage.jsx';
import Sidebar from './components/Sidebar.jsx';
import { useSelector } from 'react-redux';
import { LayoutDashboard, BrainCircuit, Sparkles } from 'lucide-react';

function App() {
  const location = useLocation();
  const { apiStatus } = useSelector((state) => state.predict);

  const getPageTitle = () => {
    switch (location.pathname) {
      case '/predict':
        return 'AI Prediction Studio';
      default:
        return 'Dashboard Overview';
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100 w-full overflow-x-hidden font-sans relative">
      {/* Background ambient glow blobs */}
      <div className="fixed top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="fixed bottom-0 right-1/4 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none z-0"></div>

      <Sidebar />
      
      <main className="flex-1 flex flex-col min-h-screen overflow-y-auto w-full transition-all relative z-10">
        {/* Sticky Top Header */}
        <header className="h-20 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80 flex items-center justify-between px-6 sm:px-10 sticky top-0 z-20 w-full shadow-lg">
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-black text-white tracking-tight font-heading">{getPageTitle()}</h2>
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-300 text-xs font-bold">
              <Sparkles size={13} className="text-blue-400" /> Customer Intelligence v1.2
            </span>
          </div>

          {/* Header Mobile Nav & Engine Status */}
          <div className="flex items-center gap-3">
            <div className="flex md:hidden items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800">
              <Link 
                to="/" 
                className={`p-2 rounded-lg text-xs font-bold flex items-center gap-1 ${
                  location.pathname === '/' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-400'
                }`}
              >
                <LayoutDashboard size={15} /> Overview
              </Link>
              <Link 
                to="/predict" 
                className={`p-2 rounded-lg text-xs font-bold flex items-center gap-1 ${
                  location.pathname === '/predict' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-400'
                }`}
              >
                <BrainCircuit size={15} /> Predict
              </Link>
            </div>

            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold">
              <span className={`w-2.5 h-2.5 rounded-full animate-pulse ${
                apiStatus === 'connected' ? 'bg-emerald-400' : 'bg-amber-400'
              }`}></span>
              <span className="text-slate-300 font-bold">
                {apiStatus === 'connected' ? 'FastAPI Online' : 'Smart Offline'}
              </span>
            </div>
          </div>
        </header>

        {/* Content Container */}
        <div className="p-4 sm:p-8 md:p-10 flex-1 w-full max-w-7xl mx-auto">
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
