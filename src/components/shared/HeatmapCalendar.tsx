import { motion } from 'framer-motion';
import type { HistoryRecord } from '@/types';
import { eachDayOfInterval, subDays, format, getDay, isSameDay } from 'date-fns';

interface HeatmapCalendarProps {
  history: HistoryRecord[];
}

const getIntensity = (record: HistoryRecord | undefined) => {
  if (!record) return 0;
  const score = (record.lecturesCompleted / 3) * 50 + (Math.min(record.questionsSolved, 40) / 40) * 50;
  if (score >= 100) return 5;
  if (score >= 75) return 4;
  if (score >= 50) return 3;
  if (score >= 25) return 2;
  return 1;
};

const intensityColors = [
  'rgba(255,255,255,0.03)',
  'rgba(36,208,242,0.2)',
  'rgba(36,208,242,0.4)',
  'rgba(36,208,242,0.6)',
  'rgba(36,208,242,0.8)',
  '#24d0f2',
];

export default function HeatmapCalendar({ history }: HeatmapCalendarProps) {
  const endDate = new Date();
  const startDate = subDays(endDate, 89);
  const days = eachDayOfInterval({ start: startDate, end: endDate });

  const weeks: Date[][] = [];
  let currentWeek: Date[] = [];

  const firstDayOfWeek = getDay(startDate);
  for (let i = 0; i < firstDayOfWeek; i++) {
    currentWeek.push(new Date(startDate.getTime() - (firstDayOfWeek - i) * 86400000));
  }

  days.forEach((day) => {
    currentWeek.push(day);
    if (getDay(day) === 6) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  });
  if (currentWeek.length > 0) weeks.push(currentWeek);

  const getRecord = (date: Date) => history.find((h) => isSameDay(new Date(h.date + 'T00:00:00'), date));

  return (
    <div className="overflow-x-auto">
      <div className="flex gap-[3px] min-w-max">
        {weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-[3px]">
            {week.map((day, di) => {
              const record = getRecord(day);
              const intensity = getIntensity(record);
              return (
                <motion.div
                  key={di}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: (wi * 7 + di) * 0.01, duration: 0.3 }}
                  className="w-4 h-4 rounded-[4px] relative group"
                  style={{ background: intensityColors[intensity] }}
                  title={`${format(day, 'MMM d, yyyy')}${record ? ` - ${record.lecturesCompleted} lectures, ${record.questionsSolved} questions` : ''}`}
                >
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 rounded-lg text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20"
                    style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
                  >
                    {format(day, 'MMM d, yyyy')}
                    {record && (
                      <span style={{ color: 'var(--text-secondary)' }}>
                        <br />{record.lecturesCompleted} lectures, {record.questionsSolved} questions
                      </span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 mt-4" style={{ color: 'var(--text-muted)', fontSize: 12, fontWeight: 500 }}>
        <span>Less</span>
        {intensityColors.map((c, i) => (
          <div key={i} className="w-3 h-3 rounded-[3px]" style={{ background: c }} />
        ))}
        <span>More</span>
      </div>
    </div>
  );
}
