import { useParams, Link } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import GlassCard from '@/components/shared/GlassCard';
import ChapterRow from '@/components/shared/ChapterRow';
import ProgressBar from '@/components/shared/ProgressBar';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Atom, FlaskConical, Sigma, ChevronDown } from 'lucide-react';
import { useState } from 'react';

const subjectIcons: Record<string, React.ElementType> = {
  physics: Atom,
  chemistry: FlaskConical,
  mathematics: Sigma,
};

const tierConfig = {
  'sure-shot': { label: 'Sure Shot Chapters', borderColor: '#24d0f2', dotColor: '#24d0f2' },
  'effort-based': { label: 'Effort Based Chapters', borderColor: '#f59e0b', dotColor: '#f59e0b' },
  'manageable': { label: 'Manageable Chapters', borderColor: '#448cfc', dotColor: '#448cfc' },
};

export default function SubjectDetail() {
  const { subject } = useParams<{ subject: string }>();
  const { state } = useApp();
  const [expandedTiers, setExpandedTiers] = useState<Record<string, boolean>>({
    'sure-shot': true,
    'effort-based': true,
    'manageable': true,
  });

  const subjectData = state.subjects.find((s) => s.id === subject);

  if (!subjectData) {
    return (
      <div className="text-center py-20">
        <p style={{ color: 'var(--text-secondary)' }}>Subject not found</p>
        <Link to="/subjects" className="text-sm mt-2 inline-block" style={{ color: 'var(--accent-cyan)' }}>
          Back to Subjects
        </Link>
      </div>
    );
  }

  const Icon = subjectIcons[subjectData.id];
  const total = subjectData.chapters.length;
  const completed = subjectData.chapters.filter((c) => c.completed).length;
  const pct = total > 0 ? (completed / total) * 100 : 0;

  const chaptersByTier = {
    'sure-shot': subjectData.chapters.filter((c) => c.difficulty === 'sure-shot'),
    'effort-based': subjectData.chapters.filter((c) => c.difficulty === 'effort-based'),
    'manageable': subjectData.chapters.filter((c) => c.difficulty === 'manageable'),
  };

  const toggleTier = (tier: string) => {
    setExpandedTiers((prev) => ({ ...prev, [tier]: !prev[tier] }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <Link
          to="/subjects"
          className="inline-flex items-center gap-1 text-sm mb-4 transition-colors"
          style={{ color: 'var(--accent-cyan)' }}
        >
          <ArrowLeft size={16} /> Subjects
        </Link>
        <div className="flex items-center gap-3 mb-3">
          <Icon size={40} style={{ color: subjectData.color }} />
          <h1
            className="text-3xl lg:text-4xl font-medium"
            style={{ fontFamily: '"Playfair Display", serif', color: subjectData.color }}
          >
            {subjectData.name}
          </h1>
        </div>
        <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>
          {completed} of {total} Chapters Completed ({Math.round(pct)}%)
        </p>
        <ProgressBar percentage={pct} color={subjectData.color} height={12} />
      </motion.section>

      {/* Chapter Tiers */}
      <div className="space-y-4">
        {(Object.keys(tierConfig) as Array<keyof typeof tierConfig>).map((tierKey) => {
          const config = tierConfig[tierKey];
          const chapters = chaptersByTier[tierKey];
          const tierCompleted = chapters.filter((c) => c.completed).length;
          const isExpanded = expandedTiers[tierKey];

          return (
            <GlassCard key={tierKey} delay={0.1}>
              <div className="overflow-hidden rounded-2xl">
                {/* Tier Header */}
                <button
                  onClick={() => toggleTier(tierKey)}
                  className="w-full flex items-center justify-between p-5 text-left transition-colors"
                  style={{ borderLeft: `3px solid ${config.borderColor}` }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ background: config.dotColor }}
                    />
                    <h2
                      className="text-lg font-medium"
                      style={{ fontFamily: '"Playfair Display", serif', color: 'var(--text-primary)' }}
                    >
                      {config.label}
                    </h2>
                    <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      ({chapters.length} chapters)
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                      {tierCompleted}/{chapters.length}
                    </span>
                    <motion.div
                      animate={{ rotate: isExpanded ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ChevronDown size={18} style={{ color: 'var(--text-muted)' }} />
                    </motion.div>
                  </div>
                </button>

                {/* Expanded Chapter List */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="p-4 pt-0 space-y-2">
                        {chapters.map((chapter) => (
                          <ChapterRow
                            key={chapter.id}
                            chapter={chapter}
                            subjectId={subjectData.id}
                            subjectColor={subjectData.color}
                          />
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </div>
  );
}
