import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { BackgroundMusicProvider } from './context/BackgroundMusicContext';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import Game1 from './pages/Game1';
import RewardPage from './pages/RewardPage';
import Game2 from './pages/Game2';
import Reward2Page from './pages/Reward2Page';
import MemoryTrainPage from './pages/MemoryTrainPage';
import HackathonsPage from './pages/HackathonsPage';
import HackathonDetailPage from './pages/HackathonDetailPage';
import FinalVideoPage from './pages/FinalVideoPage';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <BackgroundMusicProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/memories" element={<Dashboard />} />
          <Route path="/game-1" element={<Game1 />} />
          <Route path="/reward" element={<RewardPage />} />
          <Route path="/game-2" element={<Game2 />} />
          <Route path="/next-chapter" element={<Navigate to="/game-2" replace />} />
          <Route path="/reward-2" element={<Reward2Page />} />
          <Route path="/memory-train" element={<MemoryTrainPage />} />
          <Route path="/achievements" element={<Navigate to="/hackathons" replace />} />
          <Route path="/hackathons" element={<HackathonsPage />} />
          <Route path="/hackathons/:houseId" element={<HackathonDetailPage />} />
          <Route path="/final-surprise" element={<FinalVideoPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </BackgroundMusicProvider>
  );
}
