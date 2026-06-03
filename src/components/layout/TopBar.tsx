import { useApp } from '@/context/AppContext';
import { Sun, Moon } from 'lucide-react';
import { format } from 'date-fns';
import { useLocation } from 'react-router-dom';

const pageTitles: Record<string, string> = {
  '/': 'Dashboard',
  '/tracker': 'Daily Tracker',
  '/subjects': 'Subjects',
  '/analytics': 'Analytics',
  '/history': 'History',
  '/settings': 'Settings',
};

export default function TopBar() {
  const { state, dispatch } = useApp();
  const location = useLocation();

  const title = pageTitles[location.pathname] || 'JEE Tracker';

  const toggleTheme = () => {
    dispatch({
      type: 'UPDATE_SETTINGS',
      settings: { theme: state.settings.theme === 'dark' ? 'light' : 'dark' },
    });
  };

  return (
    <header
      className="sticky top-0 z-30 flex items-center justify-between px-8 h-16 transition-all duration-300"
      style={{
        background: 'var(--bg-primary)',
        borderBottom: '1px solid var(--border-subtle)',
        backdropFilter: 'blur(12px)',
      }}
    >
      <h2
        className="text-xl font-medium ml-12 lg:ml-0"
        style={{
          fontFamily: '"Playfair Display", serif',
          color: 'var(--text-primary)',
        }}
      >
        {title}
      </h2>
      <div className="flex items-center gap-4">
        <span
          className="text-sm hidden sm:block"
          style={{ color: 'var(--text-secondary)', fontFamily: '"Inter", sans-serif', fontSize: '0.75rem', fontWeight: 500 }}
        >
          {format(new Date(), 'EEEE, MMMM d, yyyy')}
        </span>
        <button
          onClick={toggleTheme}
          className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105"
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          {state.settings.theme === 'dark' ? (
            <Sun size={18} style={{ color: 'var(--text-primary)' }} />
          ) : (
            <Moon size={18} style={{ color: 'var(--text-primary)' }} />
          )}
        </button>
      </div>
    </header>
  );
}
