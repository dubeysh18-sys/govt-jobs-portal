import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import BottomNav from './components/BottomNav';
import HomePage from './pages/HomePage';
import DiscoverPage from './pages/DiscoverPage';
import CalendarPage from './pages/CalendarPage';
import DownloadsPage from './pages/DownloadsPage';
import ProfilePage from './pages/ProfilePage';
import ExamDetailPage from './pages/ExamDetailPage';
import JobDetailPage from './pages/JobDetailPage';
import LoginPage from './pages/LoginPage';

function AppContent() {
  const location = useLocation();
  const hideNav = ['/login'].includes(location.pathname) ||
    location.pathname.startsWith('/exam/') ||
    location.pathname.startsWith('/job/');

  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/discover" element={<DiscoverPage />} />
        <Route path="/calendar" element={<CalendarPage />} />
        <Route path="/downloads" element={<DownloadsPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/exam/:id" element={<ExamDetailPage />} />
        <Route path="/job/:id" element={<JobDetailPage />} />
        <Route path="/login" element={<LoginPage />} />
      </Routes>
      {!hideNav && <BottomNav />}
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </AppProvider>
  );
}
