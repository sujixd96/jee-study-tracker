import { NavLink, useLocation } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import {
  LayoutDashboard,
  CheckCircle,
  BookOpen,
  BarChart2,
  Clock,
  Settings,
  Menu,
  X,
  Flame,
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { differenceInDays, parseISO } from 'date-fns';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/tracker', icon: CheckCircle, label: 'Daily Tracker' },
  { to: '/subjects', icon: BookOpen, label: 'Subjects' },
  { to: '/analytics', icon: BarChart2, label: 'Analytics' },
  { to: '/history', icon: Clock, label: 'History' },
  { to: '/settings', icon: Settings, label: 'Settings' },
];

export default function Sidebar() {
  const { state } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const checkScreen = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };

    checkScreen();

    window.addEventListener('resize', checkScreen);

    return () => {
      window.removeEventListener('resize', checkScreen);
    };
  }, []);

  const daysLeft = differenceInDays(
    parseISO(state.settings.examDate),
    new Date()
  );

  return (
    <>
      {/* Mobile Toggle Button */}
      {!isDesktop && (
        <button
          onClick={() => setMobileOpen(true)}
          className="fixed top-4 left-4 z-[60] w-10 h-10 rounded-full flex items-center justify-center transition-colors"
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <Menu
            size={20}
            style={{ color: 'var(--text-primary)' }}
          />
        </button>
      )}

      {/* Mobile Overlay */}
      <AnimatePresence>
        {!isDesktop && mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            onClick={() => setMobileOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{
          x: isDesktop ? 0 : mobileOpen ? 0 : -260,
        }}
        transition={{
          duration: 0.35,
          ease: [0.16, 1, 0.3, 1],
        }}
        className={`${
          isDesktop
            ? 'relative shrink-0'
            : 'fixed left-0 top-0'
        } h-screen z-50`}
        style={{
          width: 260,
          background: 'var(--bg-elevated)',
          borderRight: '1px solid var(--border-subtle)',
          backdropFilter: 'blur(12px)',
        }}
      >
        <div className="flex flex-col h-full p-4">
          {/* Mobile Close Button */}
          {!isDesktop && (
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center"
              style={{
                background: 'var(--bg-card)',
              }}
            >
              <X
                size={16}
                style={{ color: 'var(--text-primary)' }}
              />
            </button>
          )}

          {/* Brand */}
          <div className="flex items-center gap-3 mb-2 px-2 pt-2">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{
                background:
                  'linear-gradient(135deg,var(--accent-cyan),var(--accent-blue))',
              }}
            >
              <Flame size={18} className="text-white" />
            </div>

            <div>
              <h1
                className="text-lg font-medium leading-tight"
                style={{
                  fontFamily: '"Playfair Display", serif',
                  color: 'var(--text-primary)',
                }}
              >
                JEE Tracker
              </h1>

              <p
                style={{
                  color: 'var(--text-muted)',
                  fontSize: 12,
                  fontWeight: 500,
                  letterSpacing: '0.02em',
                }}
              >
                Mains 2026
              </p>
            </div>
          </div>

          {/* Divider */}
          <div
            className="my-4"
            style={{
              borderTop: '1px solid var(--border-subtle)',
            }}
          />

          {/* Navigation */}
          <nav className="flex flex-col gap-1 flex-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 h-11 rounded-[10px] text-sm font-medium transition-all duration-200 ${
                    isActive ? 'active-nav' : 'hover-nav'
                  }`
                }
                style={({ isActive }) =>
                  isActive
                    ? {
                        background:
                          'rgba(36,208,242,0.08)',
                        color: 'var(--accent-cyan)',
                        borderLeft:
                          '3px solid var(--accent-cyan)',
                      }
                    : {
                        color: 'var(--text-secondary)',
                      }
                }
              >
                <item.icon size={20} />

                <span
                  style={{
                    fontFamily: '"Inter", sans-serif',
                    fontSize: '0.875rem',
                    fontWeight: 500,
                    letterSpacing: '0.01em',
                  }}
                >
                  {item.label}
                </span>
              </NavLink>
            ))}
          </nav>

          {/* Footer */}
          <div
            className="mt-auto pt-4 px-2"
            style={{
              borderTop:
                '1px solid var(--border-subtle)',
            }}
          >
            <p
              style={{
                color: 'var(--text-muted)',
                fontSize: 12,
                fontWeight: 500,
              }}
            >
              Exam Date: Oct 31, 2026
            </p>

            <p
              style={{
                color: 'var(--accent-cyan)',
                fontSize: 14,
                fontWeight: 600,
                marginTop: 4,
              }}
            >
              {Math.max(0, daysLeft)} days left
            </p>
          </div>
        </div>
      </motion.aside>
    </>
  );
}