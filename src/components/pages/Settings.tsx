import { useState, useRef } from 'react';
import { useApp } from '@/context/AppContext';
import GlassCard from '@/components/shared/GlassCard';
import { motion } from 'framer-motion';
import { Sun, Download, Upload, Trash2, Check, AlertTriangle } from 'lucide-react';

const accentColors = [
  { color: '#24d0f2', name: 'Cyan' },
  { color: '#448cfc', name: 'Blue' },
  { color: '#9276ff', name: 'Purple' },
  { color: '#22c55e', name: 'Green' },
  { color: '#f59e0b', name: 'Amber' },
];

export default function Settings() {
  const { state, dispatch } = useApp();
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [saveIndicator, setSaveIndicator] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const showSaved = () => {
    setSaveIndicator(true);
    setTimeout(() => setSaveIndicator(false), 2000);
  };

  const updateSetting = (settings: Partial<typeof state.settings>) => {
    dispatch({ type: 'UPDATE_SETTINGS', settings });
    showSaved();
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(state, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `jee-tracker-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target?.result as string);
        if (imported.subjects && imported.settings) {
          dispatch({ type: 'LOAD_STATE', state: imported });
          showSaved();
        }
      } catch {
        alert('Invalid backup file');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleReset = () => {
    dispatch({ type: 'RESET_ALL' });
    setShowResetConfirm(false);
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1
          className="text-3xl lg:text-4xl font-medium mb-2"
          style={{ fontFamily: '"Playfair Display", serif', color: 'var(--text-primary)' }}
        >
          Settings
        </h1>
      </motion.section>

      {/* Appearance */}
      <GlassCard delay={0.1}>
        <div className="p-6">
          <h3
            className="text-lg font-medium mb-5"
            style={{ fontFamily: '"Playfair Display", serif', color: 'var(--text-primary)' }}
          >
            Appearance
          </h3>

          {/* Theme Toggle */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Sun size={18} style={{ color: 'var(--text-secondary)' }} />
              <span className="text-sm" style={{ color: 'var(--text-primary)' }}>Dark Mode</span>
            </div>
            <button
              onClick={() => updateSetting({ theme: state.settings.theme === 'dark' ? 'light' : 'dark' })}
              className="relative w-12 h-6 rounded-full transition-colors duration-200"
              style={{
                background: state.settings.theme === 'dark' ? 'var(--accent-cyan)' : 'rgba(255,255,255,0.2)',
              }}
            >
              <motion.div
                className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow"
                animate={{ left: state.settings.theme === 'dark' ? 26 : 2 }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              />
            </button>
          </div>

          {/* Accent Color */}
          <div>
            <p className="text-sm mb-3" style={{ color: 'var(--text-primary)' }}>Accent Color</p>
            <div className="flex gap-3">
              {accentColors.map((ac) => (
                <button
                  key={ac.color}
                  onClick={() => updateSetting({ accentColor: ac.color })}
                  className="w-8 h-8 rounded-full transition-all flex items-center justify-center"
                  style={{
                    background: ac.color,
                    boxShadow: state.settings.accentColor === ac.color ? `0 0 0 2px white, 0 0 0 4px ${ac.color}` : 'none',
                    transform: state.settings.accentColor === ac.color ? 'scale(1.1)' : 'scale(1)',
                  }}
                  title={ac.name}
                >
                  {state.settings.accentColor === ac.color && <Check size={14} className="text-white" />}
                </button>
              ))}
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Study Preferences */}
      <GlassCard delay={0.2}>
        <div className="p-6">
          <h3
            className="text-lg font-medium mb-5"
            style={{ fontFamily: '"Playfair Display", serif', color: 'var(--text-primary)' }}
          >
            Study Preferences
          </h3>

          <div className="space-y-4">
            <div>
              <label className="text-sm block mb-2" style={{ color: 'var(--text-primary)' }}>
                Daily Lecture Target
              </label>
              <input
                type="number"
                min={1}
                max={10}
                value={state.settings.dailyLectureTarget}
                onChange={(e) => updateSetting({ dailyLectureTarget: Math.max(1, Math.min(10, parseInt(e.target.value) || 1)) })}
                className="w-full rounded-xl px-4 py-2.5 text-sm outline-none"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--text-primary)' }}
              />
            </div>

            <div>
              <label className="text-sm block mb-2" style={{ color: 'var(--text-primary)' }}>
                Daily Question Target
              </label>
              <input
                type="number"
                min={5}
                max={100}
                value={state.settings.dailyQuestionTarget}
                onChange={(e) => updateSetting({ dailyQuestionTarget: Math.max(5, Math.min(100, parseInt(e.target.value) || 5)) })}
                className="w-full rounded-xl px-4 py-2.5 text-sm outline-none"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--text-primary)' }}
              />
            </div>

            <div>
              <label className="text-sm block mb-2" style={{ color: 'var(--text-primary)' }}>
                JEE Mains Exam Date
              </label>
              <input
                type="date"
                value={state.settings.examDate}
                onChange={(e) => updateSetting({ examDate: e.target.value })}
                className="w-full rounded-xl px-4 py-2.5 text-sm outline-none"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--text-primary)' }}
              />
            </div>
          </div>

          {saveIndicator && (
            <motion.p
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs mt-4 flex items-center gap-1"
              style={{ color: 'var(--success)' }}
            >
              <Check size={12} /> All changes saved
            </motion.p>
          )}
        </div>
      </GlassCard>

      {/* Data Management */}
      <GlassCard delay={0.3}>
        <div className="p-6">
          <h3
            className="text-lg font-medium mb-5"
            style={{ fontFamily: '"Playfair Display", serif', color: 'var(--text-primary)' }}
          >
            Data Management
          </h3>

          <div className="space-y-3">
            <button
              onClick={handleExport}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--text-primary)' }}
            >
              <Download size={16} style={{ color: 'var(--accent-cyan)' }} />
              Export Progress (JSON)
            </button>

            <div
              className="w-full rounded-xl text-center flex flex-col items-center justify-center cursor-pointer transition-all hover:bg-white/5"
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '2px dashed rgba(255,255,255,0.15)',
                minHeight: 100,
              }}
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload size={20} className="mb-2" style={{ color: 'var(--text-muted)' }} />
              <span className="text-sm" style={{ color: 'var(--text-muted)' }}>
                Click to import backup file
              </span>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json"
                onChange={handleImport}
                className="hidden"
              />
            </div>

            <button
              onClick={() => setShowResetConfirm(true)}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all"
              style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', color: '#ef4444' }}
            >
              <Trash2 size={16} />
              Reset All Progress
            </button>
          </div>
        </div>
      </GlassCard>

      {/* About */}
      <GlassCard delay={0.4}>
        <div className="p-6">
          <h3
            className="text-lg font-medium mb-3"
            style={{ fontFamily: '"Playfair Display", serif', color: 'var(--text-primary)' }}
          >
            About
          </h3>
          <p className="text-sm mb-1" style={{ color: 'var(--text-secondary)' }}>
            JEE Mains Study Tracker v1.0
          </p>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            Built for JEE Mains 2026 aspirants. Track your progress, maintain streaks, and achieve your goals.
          </p>
        </div>
      </GlassCard>

      {/* Reset Confirmation Modal */}
      {showResetConfirm && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
          onClick={() => setShowResetConfirm(false)}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-md rounded-2xl p-6"
            style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ background: 'rgba(239,68,68,0.15)' }}
              >
                <AlertTriangle size={20} style={{ color: '#ef4444' }} />
              </div>
              <h3
                className="text-lg font-medium"
                style={{ fontFamily: '"Playfair Display", serif', color: 'var(--text-primary)' }}
              >
                Reset All Progress?
              </h3>
            </div>
            <p className="text-sm mb-6" style={{ color: 'var(--text-secondary)' }}>
              This will erase all your progress, history, streaks, and achievements. This action cannot be undone.
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowResetConfirm(false)}
                className="px-4 py-2 rounded-xl text-sm font-medium transition-all"
                style={{ border: '1px solid var(--border-subtle)', color: 'var(--text-secondary)' }}
              >
                Cancel
              </button>
              <button
                onClick={handleReset}
                className="px-4 py-2 rounded-xl text-sm font-medium text-white transition-all"
                style={{ background: '#ef4444' }}
              >
                Reset Everything
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
