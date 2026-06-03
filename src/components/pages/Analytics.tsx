import { useState, useMemo } from 'react';
import { useApp } from '@/context/AppContext';
import GlassCard from '@/components/shared/GlassCard';
import { motion } from 'framer-motion';
import {
  Flame,
  Medal,
  Trophy,
  Crown,
  Lock,
  Check,
} from 'lucide-react';
import { format, subDays, isSameDay, startOfWeek } from 'date-fns';

const achievementIcons: Record<string, React.ElementType> = {
  flame: Flame,
  fire: Flame,
  medal: Medal,
  trophy: Trophy,
  crown: Crown,
};

const achievementColors: Record<string, string> = {
  'streak-7': '#f59e0b',
  'streak-30': '#ef4444',
  'syllabus-50': '#24d0f2',
  'syllabus-75': '#9276ff',
  'syllabus-100': '#f59e0b',
};

export default function Analytics() {
  const { state } = useApp();
  const [weeklyFilter, setWeeklyFilter] = useState<'this' | 'last' | '4weeks'>('this');

  // Subject completion data
  const subjectData = useMemo(
    () =>
      state.subjects.map((s) => {
        const total = s.chapters.length;
        const completed = s.chapters.filter((c) => c.completed).length;
        return { name: s.name, color: s.color, total, completed, pct: total > 0 ? (completed / total) * 100 : 0 };
      }),
    [state.subjects]
  );

  // Daily consistency data (last 30 days)
  const dailyData = useMemo(() => {
    const days: { date: string; score: number }[] = [];
    for (let i = 29; i >= 0; i--) {
      const day = subDays(new Date(), i);
      const record = state.history.find((h) => isSameDay(new Date(h.date + 'T00:00:00'), day));
      let score = 0;
      if (record) {
        score = Math.min(100, (record.lecturesCompleted / state.settings.dailyLectureTarget) * 50 + (Math.min(record.questionsSolved, 40) / 40) * 50);
      }
      days.push({ date: format(day, 'MMM d'), score });
    }
    return days;
  }, [state.history, state.settings.dailyLectureTarget]);

  // Weekly data
  const weeklyData = useMemo(() => {
    const now = new Date();
    const weeks: { label: string; physics: number; chemistry: number; math: number }[] = [];
    const weekCount = weeklyFilter === 'this' ? 1 : weeklyFilter === 'last' ? 1 : 4;
    const offset = weeklyFilter === 'this' ? 0 : weeklyFilter === 'last' ? 1 : 3;

    for (let i = offset + weekCount - 1; i >= offset; i--) {
      const weekStart = startOfWeek(subDays(now, i * 7), { weekStartsOn: 1 });
      const label = i === 0 ? 'This Week' : i === 1 ? 'Last Week' : `Week -${i}`;

      const weekStartTime = weekStart.getTime();
      const weekEndTime = weekStartTime + 7 * 86400000;
      const weekRecords = state.history.filter((h) => {
        const hDate = new Date(h.date + 'T00:00:00').getTime();
        return hDate >= weekStartTime && hDate < weekEndTime;
      });

      weeks.push({
        label,
        physics: weekRecords.reduce((sum, r) => sum + r.lecturesCompleted, 0),
        chemistry: weekRecords.reduce((sum, r) => sum + Math.floor(r.questionsSolved / 10), 0),
        math: weekRecords.reduce((sum, r) => sum + Math.floor(r.questionsSolved / 15), 0),
      });
    }
    return weeks;
  }, [state.history, weeklyFilter]);

  // Subject distribution (based on completed chapters)
  const distributionData = useMemo(() => {
    const totalCompleted = subjectData.reduce((sum, s) => sum + s.completed, 0);
    if (totalCompleted === 0) return subjectData.map((s) => ({ ...s, pct: 33.33 }));
    return subjectData.map((s) => ({
      ...s,
      pct: totalCompleted > 0 ? (s.completed / totalCompleted) * 100 : 0,
    }));
  }, [subjectData]);

  // Monthly data
  const months = ['June', 'July', 'August', 'September', 'October'];
  const monthlyData = months.map((month) => {
    const monthRecords = state.history.filter((h) => h.date.startsWith(`2026-${String(months.indexOf(month) + 6).padStart(2, '0')}`));
    return {
      month,
      chapters: monthRecords.reduce((sum, r) => sum + r.lecturesCompleted, 0),
    };
  });

  const totalCompletedAll = subjectData.reduce((sum, s) => sum + s.completed, 0);

  return (
    <div className="space-y-6">
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1
          className="text-3xl lg:text-4xl font-medium mb-2"
          style={{ fontFamily: '"Playfair Display", serif', color: 'var(--text-primary)' }}
        >
          Analytics
        </h1>
        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
          Track your study patterns and progress over time
        </p>
      </motion.section>

      {/* Subject Completion */}
      <GlassCard delay={0.1}>
        <div className="p-6">
          <h3
            className="text-lg font-medium mb-4"
            style={{ fontFamily: '"Playfair Display", serif', color: 'var(--text-primary)' }}
          >
            Subject Completion
          </h3>
          <div className="space-y-4">
            {subjectData.map((s, i) => (
              <div key={s.name}>
                <div className="flex justify-between text-sm mb-2">
                  <span style={{ color: 'var(--text-primary)' }}>{s.name}</span>
                  <span className="tabular-nums" style={{ fontFamily: '"JetBrains Mono", monospace', color: 'var(--text-secondary)' }}>
                    {Math.round(s.pct)}%
                  </span>
                </div>
                <div className="h-8 rounded-lg overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
                  <motion.div
                    className="h-full rounded-lg flex items-center px-3"
                    style={{ background: `linear-gradient(90deg, ${s.color}, ${s.color}88)` }}
                    initial={{ width: 0 }}
                    animate={{ width: `${s.pct}%` }}
                    transition={{ duration: 0.8, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {s.pct > 20 && (
                      <span className="text-xs font-medium text-white">{s.completed}/{s.total}</span>
                    )}
                  </motion.div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </GlassCard>

      {/* Daily Consistency */}
      <GlassCard delay={0.2}>
        <div className="p-6">
          <h3
            className="text-lg font-medium mb-4"
            style={{ fontFamily: '"Playfair Display", serif', color: 'var(--text-primary)' }}
          >
            Daily Study Consistency (Last 30 Days)
          </h3>
          <div className="h-48 flex items-end gap-1">
            {dailyData.map((d, i) => (
              <motion.div
                key={i}
                className="flex-1 rounded-t"
                style={{
                  background: d.score >= 100 ? 'var(--accent-cyan)' : `rgba(36,208,242,${0.2 + (d.score / 100) * 0.5})`,
                  height: `${Math.max(4, d.score)}%`,
                }}
                initial={{ height: 0 }}
                animate={{ height: `${Math.max(4, d.score)}%` }}
                transition={{ delay: i * 0.02, duration: 0.4 }}
                title={`${d.date}: ${Math.round(d.score)}%`}
              />
            ))}
          </div>
          <div className="flex justify-between mt-2 text-xs" style={{ color: 'var(--text-muted)' }}>
            <span>{dailyData[0]?.date}</span>
            <span>{dailyData[dailyData.length - 1]?.date}</span>
          </div>
        </div>
      </GlassCard>

      {/* Weekly Progress */}
      <GlassCard delay={0.3}>
        <div className="p-6">
          <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
            <h3
              className="text-lg font-medium"
              style={{ fontFamily: '"Playfair Display", serif', color: 'var(--text-primary)' }}
            >
              Weekly Progress
            </h3>
            <div className="flex gap-1 p-1 rounded-lg" style={{ background: 'rgba(255,255,255,0.03)' }}>
              {(['this', 'last', '4weeks'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setWeeklyFilter(f)}
                  className="px-3 py-1 rounded-md text-xs font-medium transition-all"
                  style={{
                    background: weeklyFilter === f ? 'var(--accent-cyan)' : 'transparent',
                    color: weeklyFilter === f ? '#000' : 'var(--text-muted)',
                  }}
                >
                  {f === 'this' ? 'This Week' : f === 'last' ? 'Last Week' : 'Last 4 Weeks'}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-end gap-4 h-40">
            {weeklyData.map((w, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <div className="flex gap-1 items-end h-32 w-full justify-center">
                  <motion.div
                    className="w-4 rounded-t"
                    style={{ background: '#448cfc' }}
                    initial={{ height: 0 }}
                    animate={{ height: `${Math.max(4, (w.physics / 10) * 100)}%` }}
                    transition={{ delay: i * 0.1, duration: 0.6 }}
                    title={`Physics: ${w.physics}`}
                  />
                  <motion.div
                    className="w-4 rounded-t"
                    style={{ background: '#22c55e' }}
                    initial={{ height: 0 }}
                    animate={{ height: `${Math.max(4, (w.chemistry / 10) * 100)}%` }}
                    transition={{ delay: i * 0.1 + 0.05, duration: 0.6 }}
                    title={`Chemistry: ${w.chemistry}`}
                  />
                  <motion.div
                    className="w-4 rounded-t"
                    style={{ background: '#f59e0b' }}
                    initial={{ height: 0 }}
                    animate={{ height: `${Math.max(4, (w.math / 10) * 100)}%` }}
                    transition={{ delay: i * 0.1 + 0.1, duration: 0.6 }}
                    title={`Math: ${w.math}`}
                  />
                </div>
                <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{w.label}</span>
              </div>
            ))}
          </div>
          <div className="flex gap-4 mt-3 justify-center">
            {subjectData.map((s) => (
              <div key={s.name} className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded" style={{ background: s.color }} />
                <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{s.name}</span>
              </div>
            ))}
          </div>
        </div>
      </GlassCard>

      {/* Monthly Progress */}
      <GlassCard delay={0.4}>
        <div className="p-6">
          <h3
            className="text-lg font-medium mb-4"
            style={{ fontFamily: '"Playfair Display", serif', color: 'var(--text-primary)' }}
          >
            Monthly Progress
          </h3>
          <div className="flex items-end gap-4 h-32">
            {monthlyData.map((m, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <motion.div
                  className="w-full max-w-[60px] rounded-t-lg"
                  style={{ background: 'var(--accent-cyan)' }}
                  initial={{ height: 0 }}
                  animate={{ height: `${Math.max(8, Math.min(100, m.chapters * 8))}%` }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                />
                <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{m.month}</span>
              </div>
            ))}
          </div>
          <p className="text-sm mt-4" style={{ color: 'var(--text-secondary)' }}>
            Total chapters completed:{' '}
            <span className="font-medium" style={{ fontFamily: '"JetBrains Mono", monospace', color: 'var(--text-primary)' }}>
              {totalCompletedAll}
            </span>
          </p>
        </div>
      </GlassCard>

      {/* Subject Distribution */}
      <GlassCard delay={0.5}>
        <div className="p-6">
          <h3
            className="text-lg font-medium mb-4"
            style={{ fontFamily: '"Playfair Display", serif', color: 'var(--text-primary)' }}
          >
            Subject Time Distribution
          </h3>
          <div className="flex items-center justify-center">
            <div className="relative w-40 h-40">
              <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                {distributionData.reduce(
                  (acc, s, i) => {
                    const circumference = 2 * Math.PI * 35;
                    const offset = acc.cumulative * circumference;
                    const length = (s.pct / 100) * circumference;
                    const el = (
                      <circle
                        key={i}
                        cx="50"
                        cy="50"
                        r="35"
                        fill="none"
                        stroke={s.color}
                        strokeWidth="12"
                        strokeDasharray={`${length} ${circumference - length}`}
                        strokeDashoffset={-offset}
                        strokeLinecap="round"
                      />
                    );
                    return { cumulative: acc.cumulative + s.pct / 100, elements: [...acc.elements, el] };
                  },
                  { cumulative: 0, elements: [] as React.ReactNode[] }
                ).elements}
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-2xl font-medium" style={{ fontFamily: '"JetBrains Mono", monospace', color: 'var(--text-primary)' }}>
                    {state.history.length}
                  </p>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Study Days</p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex justify-center gap-6 mt-4">
            {distributionData.map((s) => (
              <div key={s.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ background: s.color }} />
                <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                  {s.name} {Math.round(s.pct)}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </GlassCard>

      {/* Achievements */}
      <GlassCard delay={0.6}>
        <div className="p-6">
          <h3
            className="text-lg font-medium mb-4"
            style={{ fontFamily: '"Playfair Display", serif', color: 'var(--text-primary)' }}
          >
            Achievements
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {state.achievements.map((ach) => {
              const Icon = achievementIcons[ach.icon] || Medal;
              const color = achievementColors[ach.id] || '#24d0f2';
              return (
                <motion.div
                  key={ach.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center gap-3 p-4 rounded-xl transition-all"
                  style={{
                    background: ach.unlocked ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.02)',
                    border: '1px solid var(--border-subtle)',
                    opacity: ach.unlocked ? 1 : 0.5,
                    filter: ach.unlocked ? 'none' : 'grayscale(0.5)',
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{
                      background: ach.unlocked ? `${color}20` : 'rgba(255,255,255,0.05)',
                      boxShadow: ach.unlocked ? `0 0 12px ${color}30` : 'none',
                    }}
                  >
                    <Icon size={18} style={{ color: ach.unlocked ? color : 'var(--text-muted)' }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                      {ach.name}
                    </p>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{ach.description}</p>
                  </div>
                  {ach.unlocked ? (
                    <Check size={16} style={{ color: '#22c55e' }} />
                  ) : (
                    <Lock size={14} style={{ color: 'var(--text-muted)' }} />
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
