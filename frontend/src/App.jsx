import { Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage.jsx';
import PredictPage from './pages/PredictPage.jsx';
import Sidebar from './components/Sidebar.jsx';

function App() {
  return (
    <div className="flex min-h-screen bg-slate-50 w-full overflow-hidden">
      <Sidebar />
      <main className="flex-1 md:ml-64 flex flex-col h-screen overflow-y-auto w-full transition-all">
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center px-8 sticky top-0 z-10 w-full">
          <h2 className="text-xl font-bold text-slate-800">Workspace</h2>
        </header>
        <div className="p-4 sm:p-8 flex-1 w-full max-w-7xl mx-auto">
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
