import { useState, useMemo } from 'react';
import { useApp } from '@/context/AppContext';
import GlassCard from '@/components/shared/GlassCard';
import { motion } from 'framer-motion';
import { format, isSameWeek, startOfWeek } from 'date-fns';
import { BookOpen, PenTool, Flame, ChevronLeft, ChevronRight, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function History() {
  const { state } = useApp();
  const [weekFilter, setWeekFilter] = useState('all');
  const [monthFilter, setMonthFilter] = useState('all');
  const [page, setPage] = useState(1);
  const ITEMS_PER_PAGE = 10;

  const months = ['June', 'July', 'August', 'September', 'October'];

  const filteredHistory = useMemo(() => {
    return state.history.filter((record) => {
      const recordDate = new Date(record.date + 'T00:00:00');
      const now = new Date();

      if (weekFilter !== 'all') {
        if (weekFilter === 'this' && !isSameWeek(recordDate, now, { weekStartsOn: 1 })) return false;
        if (weekFilter === 'last') {
          const lastWeek = startOfWeek(new Date(now.getTime() - 7 * 86400000), { weekStartsOn: 1 });
          if (!isSameWeek(recordDate, lastWeek, { weekStartsOn: 1 })) return false;
        }
      }

      if (monthFilter !== 'all') {
        const monthIdx = months.indexOf(monthFilter);
        if (monthIdx === -1) return false;
        const targetMonth = 5 + monthIdx; // June = 5
        if (recordDate.getMonth() !== targetMonth) return false;
      }

      return true;
    });
  }, [state.history, weekFilter, monthFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredHistory.length / ITEMS_PER_PAGE));
  const paginatedHistory = filteredHistory.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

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
          History
        </h1>
        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
          Your complete study log
        </p>
      </motion.section>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 items-center">
        <select
          value={weekFilter}
          onChange={(e) => { setWeekFilter(e.target.value); setPage(1); }}
          className="rounded-xl px-3 py-2 text-sm outline-none"
          style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--text-primary)' }}
        >
          <option value="all">All Weeks</option>
          <option value="this">This Week</option>
          <option value="last">Last Week</option>
        </select>
        <select
          value={monthFilter}
          onChange={(e) => { setMonthFilter(e.target.value); setPage(1); }}
          className="rounded-xl px-3 py-2 text-sm outline-none"
          style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--text-primary)' }}
        >
          <option value="all">All Months</option>
          {months.map((m) => (
            <option key={m} value={m}>{m}</option>
          ))}
        </select>
        <span className="text-xs ml-auto" style={{ color: 'var(--text-muted)' }}>
          Showing {filteredHistory.length} entries
        </span>
      </div>

      {/* Records */}
      {paginatedHistory.length > 0 ? (
        <div className="space-y-3">
          {paginatedHistory.map((record, i) => (
            <motion.div
              key={record.date}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06, duration: 0.4 }}
            >
              <GlassCard>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
                    <div>
                      <h3
                        className="text-base font-medium"
                        style={{ fontFamily: '"Playfair Display", serif', color: 'var(--text-primary)' }}
                      >
                        {format(new Date(record.date + 'T00:00:00'), 'MMMM d, yyyy')}
                      </h3>
                      <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                        {format(new Date(record.date + 'T00:00:00'), 'EEEE')}
                      </p>
                    </div>
                    <span
                      className="px-3 py-1 rounded-full text-xs font-semibold"
                      style={{
                        background: record.targetMet ? 'rgba(34,197,94,0.15)' : 'rgba(239,68,68,0.15)',
                        color: record.targetMet ? '#22c55e' : '#ef4444',
                      }}
                    >
                      {record.targetMet ? 'Complete' : 'Incomplete'}
                    </span>
                  </div>
                  <div className="flex items-center gap-6 flex-wrap">
                    <div className="flex items-center gap-2">
                      <BookOpen size={14} style={{ color: 'var(--text-muted)' }} />
                      <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                        {record.lecturesCompleted}/3 Lectures
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <PenTool size={14} style={{ color: 'var(--text-muted)' }} />
                      <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                        {record.questionsSolved}/{state.settings.dailyQuestionTarget} Questions
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Flame size={14} style={{ color: 'var(--accent-cyan)' }} />
                      <span className="text-sm" style={{ color: 'var(--accent-cyan)' }}>
                        Day {record.streakAtDate}
                      </span>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      ) : (
        <GlassCard>
          <div className="p-12 text-center">
            <Calendar size={48} className="mx-auto mb-4" style={{ color: 'var(--text-muted)', opacity: 0.3 }} />
            <h3
              className="text-lg font-medium mb-2"
              style={{ fontFamily: '"Playfair Display", serif', color: 'var(--text-secondary)' }}
            >
              No history yet
            </h3>
            <p className="text-sm mb-4" style={{ color: 'var(--text-muted)' }}>
              Complete your first daily target to see records here.
            </p>
            <Link
              to="/tracker"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-white"
              style={{ background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-blue))' }}
            >
              Go to Daily Tracker
            </Link>
          </div>
        </GlassCard>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="w-9 h-9 rounded-full flex items-center justify-center transition-all disabled:opacity-30"
            style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--text-primary)' }}
          >
            <ChevronLeft size={16} />
          </button>
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => setPage(i + 1)}
              className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-medium transition-all"
              style={{
                background: page === i + 1 ? 'var(--accent-cyan)' : 'rgba(255,255,255,0.05)',
                color: page === i + 1 ? '#000' : 'var(--text-primary)',
              }}
            >
              {i + 1}
            </button>
          ))}
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="w-9 h-9 rounded-full flex items-center justify-center transition-all disabled:opacity-30"
            style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--text-primary)' }}
          >
            <ChevronRight size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
