import { useApp } from '@/context/AppContext';
import GlassCard from '@/components/shared/GlassCard';
import CircularProgress from '@/components/shared/CircularProgress';
import ProgressBar from '@/components/shared/ProgressBar';
import { differenceInDays, parseISO } from 'date-fns';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Atom,
  FlaskConical,
  Sigma,
  Target,
  CheckCircle,
  BookOpen,
  Flame,
  ArrowRight,
  Trophy,
} from 'lucide-react';

export default function Dashboard() {
  const { state } = useApp();

  const totalChapters = state.subjects.reduce((sum, s) => sum + s.chapters.length, 0);
  const completedChapters = state.subjects.reduce(
    (sum, s) => sum + s.chapters.filter((c) => c.completed).length,
    0
  );

  const subjectStats = state.subjects.map((s) => {
    const total = s.chapters.length;
    const completed = s.chapters.filter((c) => c.completed).length;
    return { ...s, total, completed, pct: total > 0 ? (completed / total) * 100 : 0 };
  });

  const overallPct = totalChapters > 0 ? (completedChapters / totalChapters) * 100 : 0;

  const daysLeft = Math.max(0, differenceInDays(parseISO(state.settings.examDate), new Date()));
  const chaptersRemaining = totalChapters - completedChapters;
  const requiredDailyPace = daysLeft > 0 ? (chaptersRemaining / daysLeft).toFixed(1) : '0';

  const recentActivity = state.subjects
    .flatMap((s) =>
      s.chapters
        .filter((c) => c.completed && c.completedDate)
        .map((c) => ({
          subject: s.name,
          subjectColor: s.color,
          chapter: c.name,
          date: c.completedDate!,
        }))
    )
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  const status = overallPct >= (daysLeft > 0 ? ((completedChapters + (parseFloat(requiredDailyPace) * daysLeft)) / totalChapters * 100) : 100)
    ? { label: 'On Track', color: '#22c55e', bg: 'rgba(34,197,94,0.15)' }
    : parseFloat(requiredDailyPace) > 1.5
    ? { label: 'Behind Schedule', color: '#ef4444', bg: 'rgba(239,68,68,0.15)' }
    : { label: 'Slightly Behind', color: '#f59e0b', bg: 'rgba(245,158,11,0.15)' };

  const todayEntry = state.dailyTracker;
  const lecturesDone = todayEntry.lectures.filter((l) => l.completed).length;

  const subjectIcons: Record<string, React.ElementType> = {
    physics: Atom,
    chemistry: FlaskConical,
    mathematics: Sigma,
  };

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-2xl p-8 lg:p-10"
        style={{ background: 'linear-gradient(180deg, rgba(36,208,242,0.05) 0%, transparent 100%)' }}
      >
        <h1
          className="text-4xl lg:text-5xl font-medium mb-4"
          style={{ fontFamily: '"Playfair Display", serif', color: 'var(--text-primary)' }}
        >
          JEE Mains 2026
        </h1>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <span
            className="text-5xl lg:text-6xl font-medium tabular-nums"
            style={{
              fontFamily: '"JetBrains Mono", monospace',
              background: 'linear-gradient(90deg, #24d0f2, #448cfc)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            {daysLeft}
          </span>
          <span className="text-2xl ml-2" style={{ color: 'var(--text-secondary)' }}>Days Remaining</span>
        </motion.div>
        <p className="mt-3 text-sm" style={{ color: 'var(--text-muted)' }}>
          Exam Date: October 31, 2026
        </p>
        <div className="flex items-center gap-4 mt-4 flex-wrap">
          <span
            className="px-4 py-1.5 rounded-full text-sm font-semibold"
            style={{ background: status.bg, color: status.color }}
          >
            {status.label}
          </span>
          <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            Complete ~{requiredDailyPace} chapters/day to finish on time
          </span>
        </div>
      </motion.section>

      {/* Overall Progress Stats */}
      <section>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {subjectStats.map((s, i) => {
            const Icon = subjectIcons[s.id];
            return (
              <GlassCard key={s.id} delay={i * 0.08}>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <Icon size={22} style={{ color: s.color }} />
                    <span className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                      {s.name} Progress
                    </span>
                  </div>
                  <motion.p
                    className="text-3xl font-medium tabular-nums mb-3"
                    style={{ fontFamily: '"JetBrains Mono", monospace', color: 'var(--text-primary)' }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                  >
                    {Math.round(s.pct)}%
                  </motion.p>
                  <ProgressBar percentage={s.pct} color={s.color} delay={i * 100} />
                </div>
              </GlassCard>
            );
          })}
          <GlassCard delay={0.24}>
            <div className="p-5">
              <div className="flex items-center gap-2 mb-3">
                <Target size={22} style={{ color: 'var(--accent-cyan)' }} />
                <span className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                  Overall Progress
                </span>
              </div>
              <motion.p
                className="text-3xl font-medium tabular-nums mb-3"
                style={{ fontFamily: '"JetBrains Mono", monospace', color: 'var(--text-primary)' }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                {Math.round(overallPct)}%
              </motion.p>
              <ProgressBar
                percentage={overallPct}
                color="linear-gradient(90deg, #24d0f2, #448cfc)"
                delay={300}
              />
            </div>
          </GlassCard>
        </div>
        <p className="text-center mt-4 text-sm" style={{ color: 'var(--text-secondary)' }}>
          Total Chapters: {totalChapters} | Completed: {completedChapters} | Remaining: {chaptersRemaining}
        </p>
      </section>

      {/* Summary Stats */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <GlassCard delay={0.3}>
          <div className="p-5 text-center">
            <Flame size={24} className="mx-auto mb-2" style={{ color: 'var(--accent-cyan)' }} />
            <p className="text-2xl font-medium" style={{ fontFamily: '"JetBrains Mono", monospace', color: 'var(--text-primary)' }}>
              {state.currentStreak}
            </p>
            <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>Current Streak</p>
          </div>
        </GlassCard>
        <GlassCard delay={0.35}>
          <div className="p-5 text-center">
            <Trophy size={24} className="mx-auto mb-2" style={{ color: '#f59e0b' }} />
            <p className="text-2xl font-medium" style={{ fontFamily: '"JetBrains Mono", monospace', color: 'var(--text-primary)' }}>
              {state.longestStreak}
            </p>
            <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>Longest Streak</p>
          </div>
        </GlassCard>
        <GlassCard delay={0.4}>
          <div className="p-5 text-center">
            <CheckCircle size={24} className="mx-auto mb-2" style={{ color: '#22c55e' }} />
            <p className="text-2xl font-medium" style={{ fontFamily: '"JetBrains Mono", monospace', color: 'var(--text-primary)' }}>
              {lecturesDone}/3
            </p>
            <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>Today's Lectures</p>
          </div>
        </GlassCard>
        <GlassCard delay={0.45}>
          <div className="p-5 text-center">
            <Target size={24} className="mx-auto mb-2" style={{ color: 'var(--accent-purple)' }} />
            <p className="text-2xl font-medium" style={{ fontFamily: '"JetBrains Mono", monospace', color: 'var(--text-primary)' }}>
              {todayEntry.questionsSolved}/{state.settings.dailyQuestionTarget}
            </p>
            <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>Today's Questions</p>
          </div>
        </GlassCard>
      </section>

      {/* Quick Actions */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <GlassCard delay={0.5}>
          <Link to="/tracker" className="block p-6">
            <div className="flex items-start justify-between">
              <div>
                <CheckCircle size={32} style={{ color: 'var(--accent-cyan)' }} className="mb-3" />
                <h3 className="text-lg font-medium mb-1" style={{ fontFamily: '"Playfair Display", serif', color: 'var(--text-primary)' }}>
                  Daily Tracker
                </h3>
                <p className="text-sm mb-3" style={{ color: 'var(--text-secondary)' }}>
                  Mark today's lectures and questions
                </p>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  Today's Progress: {lecturesDone}/3 lectures, {todayEntry.questionsSolved}/{state.settings.dailyQuestionTarget} questions
                </p>
              </div>
              <ArrowRight size={20} style={{ color: 'var(--accent-cyan)' }} />
            </div>
          </Link>
        </GlassCard>
        <GlassCard delay={0.55}>
          <Link to="/subjects" className="block p-6">
            <div className="flex items-start justify-between">
              <div>
                <BookOpen size={32} style={{ color: 'var(--accent-blue)' }} className="mb-3" />
                <h3 className="text-lg font-medium mb-1" style={{ fontFamily: '"Playfair Display", serif', color: 'var(--text-primary)' }}>
                  Continue Studying
                </h3>
                <p className="text-sm mb-3" style={{ color: 'var(--text-secondary)' }}>
                  Track chapter completions across subjects
                </p>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  {completedChapters} chapters completed across all subjects
                </p>
              </div>
              <ArrowRight size={20} style={{ color: 'var(--accent-blue)' }} />
            </div>
          </Link>
        </GlassCard>
      </section>

      {/* Subject Overview */}
      <section>
        <h2
          className="text-xl font-medium mb-4"
          style={{ fontFamily: '"Playfair Display", serif', color: 'var(--text-primary)' }}
        >
          Subjects
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {subjectStats.map((s, i) => {
            const Icon = subjectIcons[s.id];
            return (
              <GlassCard key={s.id} delay={0.6 + i * 0.1}>
                <Link to={`/subjects/${s.id}`} className="block p-6 text-center">
                  <CircularProgress
                    percentage={s.pct}
                    color={s.color}
                    delay={600 + i * 100}
                  />
                  <div className="flex items-center justify-center gap-2 mt-4">
                    <Icon size={18} style={{ color: s.color }} />
                    <h3
                      className="text-lg font-medium"
                      style={{ fontFamily: '"Playfair Display", serif', color: 'var(--text-primary)' }}
                    >
                      {s.name}
                    </h3>
                  </div>
                  <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
                    {s.completed} / {s.total} Chapters
                  </p>
                </Link>
              </GlassCard>
            );
          })}
        </div>
      </section>

      {/* Recent Activity */}
      <section>
        <GlassCard delay={0.8}>
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3
                className="text-lg font-medium"
                style={{ fontFamily: '"Playfair Display", serif', color: 'var(--text-primary)' }}
              >
                Recent Activity
              </h3>
              <Link to="/history" className="text-sm flex items-center gap-1" style={{ color: 'var(--accent-cyan)' }}>
                View All <ArrowRight size={14} />
              </Link>
            </div>
            {recentActivity.length > 0 ? (
              <div className="space-y-3">
                {recentActivity.map((act, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.9 + i * 0.06, duration: 0.4 }}
                    className="flex items-center gap-3"
                  >
                    <div
                      className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{ background: act.subjectColor }}
                    />
                    <p className="text-sm flex-1 truncate" style={{ color: 'var(--text-primary)' }}>
                      Completed <span className="font-medium">{act.chapter}</span>
                    </p>
                    <span
                      className="text-xs px-2 py-0.5 rounded-full"
                      style={{ background: `${act.subjectColor}20`, color: act.subjectColor }}
                    >
                      {act.subject}
                    </span>
                    <span className="text-xs flex-shrink-0" style={{ color: 'var(--text-muted)' }}>
                      {act.date}
                    </span>
                  </motion.div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-center py-6" style={{ color: 'var(--text-muted)' }}>
                No activity yet. Start completing chapters to see your progress here.
              </p>
            )}
          </div>
        </GlassCard>
      </section>
    </div>
  );
}
