import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from '@/context/AppContext';
import Layout from '@/components/layout/Layout';
import Dashboard from '@/components/pages/Dashboard';
import DailyTracker from '@/components/pages/DailyTracker';
import Subjects from '@/components/pages/Subjects';
import SubjectDetail from '@/components/pages/SubjectDetail';
import Analytics from '@/components/pages/Analytics';
import History from '@/components/pages/History';
import Settings from '@/components/pages/Settings';

function App() {
  return (
    <HashRouter>
      <AppProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/tracker" element={<DailyTracker />} />
            <Route path="/subjects" element={<Subjects />} />
            <Route path="/subjects/:subject" element={<SubjectDetail />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/history" element={<History />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </AppProvider>
    </HashRouter>
  );
}

export default App;
