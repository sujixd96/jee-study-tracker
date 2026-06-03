import { useApp } from '@/context/AppContext';
import GlassCard from '@/components/shared/GlassCard';
import HeatmapCalendar from '@/components/shared/HeatmapCalendar';
import { motion } from 'framer-motion';
import { format, startOfWeek, addDays, isSameDay } from 'date-fns';
import { Flame, BookOpen, PenTool, Check, X } from 'lucide-react';
import { useConfetti } from '@/components/shared/ConfettiEffect';
import { useToast } from '@/hooks/useToast';
import ToastContainer from '@/components/shared/Toast';

const motivationalQuotes = [
  'Consistency beats intensity.',
  'Small steps every day lead to big results.',
  'The future depends on what you do today.',
  'Stay focused, stay consistent.',
  'Every chapter completed is a step closer to your dream.',
  'Believe in yourself and all that you are.',
];

export default function DailyTracker() {
  const { state, dispatch } = useApp();
  const triggerConfetti = useConfetti();
  const { toasts, addToast, removeToast } = useToast();

  const today = state.dailyTracker;
  const lecturesDone = today.lectures.filter((l) => l.completed).length;
  const questionsDone = today.questionsSolved;
  const lectureTarget = state.settings.dailyLectureTarget;
  const questionTarget = state.settings.dailyQuestionTarget;
  const allLecturesDone = lecturesDone >= lectureTarget;
  const questionsMet = questionsDone >= questionTarget;
  const dailyComplete = allLecturesDone && questionsMet;

  const quote = motivationalQuotes[Math.floor(new Date().getDate() % motivationalQuotes.length)];

  const handleLectureToggle = (index: number) => {
    dispatch({ type: 'TOGGLE_LECTURE', index });
    const newLectures = [...today.lectures];
    newLectures[index] = { ...newLectures[index], completed: !newLectures[index].completed };
    const newLecturesDone = newLectures.filter((l) => l.completed).length;
    if (newLecturesDone >= lectureTarget && questionsMet) {
      triggerConfetti();
      addToast('Daily target complete! Great job!', 'success');
    }
  };

  const handleQuestionChange = (delta: number) => {
    const newCount = Math.max(0, Math.min(200, questionsDone + delta));
    dispatch({ type: 'UPDATE_QUESTIONS', count: newCount });
    if (newCount >= questionTarget && allLecturesDone && questionsDone < questionTarget) {
      triggerConfetti();
      addToast('Daily target complete! Great job!', 'success');
    }
  };

  // Weekly overview
  const weekStart = startOfWeek(new Date(), { weekStartsOn: 1 });
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  const getWeekDayData = (day: Date) => {
    if (isSameDay(day, new Date())) {
      return { lectures: lecturesDone, targetMet: dailyComplete };
    }
    const record = state.history.find((h) => isSameDay(new Date(h.date + 'T00:00:00'), day));
    if (record) {
      return { lectures: record.lecturesCompleted, targetMet: record.targetMet };
    }
    return { lectures: 0, targetMet: false };
  };

  return (
    <div className="space-y-6">
      <ToastContainer toasts={toasts} removeToast={removeToast} />

      {/* Header */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1
          className="text-3xl lg:text-4xl font-medium mb-1"
          style={{ fontFamily: '"Playfair Display", serif', color: 'var(--text-primary)' }}
        >
          Daily Tracker
        </h1>
        <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>
          {format(new Date(), 'EEEE, MMMM d, yyyy')}
        </p>
        <div className="flex items-center gap-2">
          <Flame size={22} style={{ color: 'var(--accent-cyan)' }} />
          <span
            className="text-lg font-medium"
            style={{ fontFamily: '"Playfair Display", serif', color: 'var(--accent-cyan)' }}
          >
            Current Streak: {state.currentStreak} days
          </span>
        </div>
        <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
          Longest Streak: {state.longestStreak} days
        </p>
      </motion.section>

      {/* Daily Targets */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Lectures */}
        <GlassCard delay={0.1}>
          <div className="p-6">
            <div className="flex items-center gap-2 mb-5">
              <BookOpen size={22} style={{ color: 'var(--accent-cyan)' }} />
              <h3
                className="text-lg font-medium"
                style={{ fontFamily: '"Playfair Display", serif', color: 'var(--text-primary)' }}
              >
                Complete {lectureTarget} Lectures
              </h3>
            </div>
            <div className="space-y-3">
              {today.lectures.map((lecture, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <button
                    onClick={() => handleLectureToggle(i)}
                    className="w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 transition-all duration-200"
                    style={{
                      border: lecture.completed ? '2px solid #22c55e' : '2px solid rgba(255,255,255,0.2)',
                      background: lecture.completed ? '#22c55e' : 'transparent',
                    }}
                  >
                    {lecture.completed && <Check size={12} className="text-white" />}
                  </button>
                  <span className="text-sm flex-1" style={{ color: 'var(--text-primary)' }}>
                    Lecture {i + 1}
                  </span>
                  <select
                    value={lecture.subject || ''}
                    onChange={(e) =>
                      dispatch({
                        type: 'UPDATE_LECTURE_SUBJECT',
                        index: i,
                        subject: e.target.value || null,
                      })
                    }
                    className="text-xs rounded-lg px-2 py-1 outline-none"
                    style={{
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <option value="">Select Subject</option>
                    <option value="physics">Physics</option>
                    <option value="chemistry">Chemistry</option>
                    <option value="mathematics">Mathematics</option>
                  </select>
                </motion.div>
              ))}
            </div>
            <div className="mt-4">
              <div className="flex justify-between text-xs mb-1" style={{ color: 'var(--text-muted)' }}>
                <span>{lecturesDone}/{lectureTarget} Completed</span>
              </div>
              <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: 'var(--accent-cyan)' }}
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(100, (lecturesDone / lectureTarget) * 100)}%` }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>
            </div>
          </div>
        </GlassCard>

        {/* Questions */}
        <GlassCard delay={0.2}>
          <div className="p-6">
            <div className="flex items-center gap-2 mb-5">
              <PenTool size={22} style={{ color: 'var(--accent-blue)' }} />
              <h3
                className="text-lg font-medium"
                style={{ fontFamily: '"Playfair Display", serif', color: 'var(--text-primary)' }}
              >
                Solve {questionTarget} Questions
              </h3>
            </div>
            <div className="flex items-center justify-center gap-4 mb-6">
              <button
                onClick={() => handleQuestionChange(-1)}
                className="w-10 h-10 rounded-xl flex items-center justify-center text-lg font-medium transition-all"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
              >
                -
              </button>
              <div className="text-center">
                <motion.p
                  key={questionsDone}
                  initial={{ scale: 1.2 }}
                  animate={{ scale: 1 }}
                  className="text-4xl font-medium tabular-nums"
                  style={{ fontFamily: '"JetBrains Mono", monospace', color: 'var(--text-primary)' }}
                >
                  {questionsDone}
                </motion.p>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>questions solved</p>
              </div>
              <button
                onClick={() => handleQuestionChange(1)}
                className="w-10 h-10 rounded-xl flex items-center justify-center text-lg font-medium transition-all"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
              >
                +
              </button>
            </div>
            {questionsMet && (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-center mb-3"
              >
                <span
                  className="px-3 py-1 rounded-full text-xs font-semibold"
                  style={{ background: 'rgba(34,197,94,0.15)', color: '#22c55e' }}
                >
                  Goal Met!
                </span>
              </motion.div>
            )}
            <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
              <motion.div
                className="h-full rounded-full"
                style={{ background: 'var(--accent-blue)' }}
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(100, (questionsDone / questionTarget) * 100)}%` }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
          </div>
        </GlassCard>
      </section>

      {/* Daily Progress Summary */}
      <GlassCard delay={0.3}>
        <div className="p-5 flex items-center gap-4">
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
            style={{
              background: dailyComplete ? 'rgba(34,197,94,0.15)' : 'rgba(245,158,11,0.15)',
            }}
          >
            {dailyComplete ? (
              <Check size={24} style={{ color: '#22c55e' }} />
            ) : (
              <X size={24} style={{ color: '#f59e0b' }} />
            )}
          </div>
          <div>
            <p className="font-medium" style={{ color: 'var(--text-primary)' }}>
              {dailyComplete ? 'Daily Target Complete!' : 'Keep Going!'}
            </p>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
              {lecturesDone}/{lectureTarget} lectures, {questionsDone}/{questionTarget} questions
            </p>
          </div>
          <p className="ml-auto text-sm italic hidden sm:block" style={{ color: 'var(--text-muted)' }}>
            "{quote}"
          </p>
        </div>
      </GlassCard>

      {/* Calendar Heatmap */}
      <GlassCard delay={0.4}>
        <div className="p-6">
          <h3
            className="text-lg font-medium mb-4"
            style={{ fontFamily: '"Playfair Display", serif', color: 'var(--text-primary)' }}
          >
            Study Consistency
          </h3>
          <HeatmapCalendar history={state.history} />
        </div>
      </GlassCard>

      {/* Weekly Overview */}
      <GlassCard delay={0.5}>
        <div className="p-6">
          <h3
            className="text-lg font-medium mb-4"
            style={{ fontFamily: '"Playfair Display", serif', color: 'var(--text-primary)' }}
          >
            This Week
          </h3>
          <div className="flex items-end justify-between gap-2 h-32">
            {weekDays.map((day, i) => {
              const data = getWeekDayData(day);
              const barHeight = (data.lectures / lectureTarget) * 100;
              const isToday = isSameDay(day, new Date());
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <motion.div
                    className="w-full max-w-[40px] rounded-t-lg"
                    style={{
                      background: data.targetMet
                        ? 'var(--accent-cyan)'
                        : data.lectures > 0
                        ? 'rgba(255,255,255,0.15)'
                        : 'rgba(255,255,255,0.06)',
                      height: `${Math.max(8, Math.min(100, barHeight))}%`,
                    }}
                    initial={{ height: 0 }}
                    animate={{ height: `${Math.max(8, Math.min(100, barHeight))}%` }}
                    transition={{ delay: 0.6 + i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  />
                  <span
                    className="text-xs"
                    style={{
                      color: isToday ? 'var(--accent-cyan)' : 'var(--text-muted)',
                      fontWeight: isToday ? 600 : 400,
                    }}
                  >
                    {format(day, 'EEE')[0]}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
