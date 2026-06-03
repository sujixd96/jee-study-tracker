import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface ProgressBarProps {
  percentage: number;
  color?: string;
  height?: number;
  showLabel?: boolean;
  delay?: number;
}

export default function ProgressBar({
  percentage,
  color = 'var(--accent-cyan)',
  height = 8,
  showLabel = false,
  delay = 0,
}: ProgressBarProps) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setWidth(percentage), 100 + delay);
    return () => clearTimeout(timer);
  }, [percentage, delay]);

  return (
    <div className="flex items-center gap-3">
      <div
        className="flex-1 rounded-full overflow-hidden"
        style={{ height, background: 'rgba(255,255,255,0.06)' }}
      >
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${width}%` }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="h-full rounded-full"
          style={{ background: color }}
        />
      </div>
      {showLabel && (
        <span
          className="text-sm font-medium tabular-nums"
          style={{ color: 'var(--text-secondary)', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.875rem' }}
        >
          {Math.round(percentage)}%
        </span>
      )}
    </div>
  );
}
