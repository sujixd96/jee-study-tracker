import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useApp } from '@/context/AppContext';
import GlassCard from '@/components/shared/GlassCard';
import CircularProgress from '@/components/shared/CircularProgress';
import { Atom, FlaskConical, Sigma, ArrowRight } from 'lucide-react';

const subjectIcons: Record<string, React.ElementType> = {
  physics: Atom,
  chemistry: FlaskConical,
  mathematics: Sigma,
};

export default function Subjects() {
  const { state } = useApp();

  return (
    <div className="space-y-8">
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1
          className="text-3xl lg:text-4xl font-medium mb-2"
          style={{ fontFamily: '"Playfair Display", serif', color: 'var(--text-primary)' }}
        >
          Subjects
        </h1>
        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
          Choose a subject to track your chapter progress
        </p>
      </motion.section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {state.subjects.map((subject, i) => {
          const total = subject.chapters.length;
          const completed = subject.chapters.filter((c) => c.completed).length;
          const pct = total > 0 ? (completed / total) * 100 : 0;
          const Icon = subjectIcons[subject.id];

          return (
            <GlassCard key={subject.id} delay={i * 0.12}>
              <Link to={`/subjects/${subject.id}`} className="block p-8 text-center">
                <CircularProgress percentage={pct} color={subject.color} size={140} delay={i * 150} />
                <div className="flex items-center justify-center gap-2 mt-5">
                  <Icon size={22} style={{ color: subject.color }} />
                  <h2
                    className="text-xl font-medium"
                    style={{ fontFamily: '"Playfair Display", serif', color: 'var(--text-primary)' }}
                  >
                    {subject.name}
                  </h2>
                </div>
                <p className="text-sm mt-2 mb-4" style={{ color: 'var(--text-secondary)' }}>
                  {completed} / {total} Chapters Completed
                </p>
                <div className="flex justify-center gap-4 text-xs" style={{ color: 'var(--text-muted)' }}>
                  <span>
                    {subject.chapters.filter((c) => c.difficulty === 'sure-shot' && c.completed).length}/
                    {subject.chapters.filter((c) => c.difficulty === 'sure-shot').length} Sure Shot
                  </span>
                  <span>
                    {subject.chapters.filter((c) => c.difficulty === 'effort-based' && c.completed).length}/
                    {subject.chapters.filter((c) => c.difficulty === 'effort-based').length} Effort
                  </span>
                  <span>
                    {subject.chapters.filter((c) => c.difficulty === 'manageable' && c.completed).length}/
                    {subject.chapters.filter((c) => c.difficulty === 'manageable').length} Manageable
                  </span>
                </div>
                <div className="flex items-center justify-center gap-1 mt-4 text-sm font-medium" style={{ color: subject.color }}>
                  View Chapters <ArrowRight size={16} />
                </div>
              </Link>
            </GlassCard>
          );
        })}
      </div>
    </div>
  );
}
