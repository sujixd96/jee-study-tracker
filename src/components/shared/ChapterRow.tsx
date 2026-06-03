import { useState } from 'react';
import type { Chapter } from '@/types';
import { useApp } from '@/context/AppContext';
import { Check, Pencil } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useConfetti } from './ConfettiEffect';

interface ChapterRowProps {
  chapter: Chapter;
  subjectId: string;
  subjectColor: string;
}

const difficultyLabels: Record<string, { label: string; bg: string; color: string }> = {
  'sure-shot': { label: 'Sure Shot', bg: 'rgba(36,208,242,0.15)', color: '#24d0f2' },
  'effort-based': { label: 'Effort Based', bg: 'rgba(245,158,11,0.15)', color: '#f59e0b' },
  'manageable': { label: 'Manageable', bg: 'rgba(68,140,252,0.15)', color: '#448cfc' },
};

export default function ChapterRow({ chapter, subjectId }: ChapterRowProps) {
  const { dispatch } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [localNotes, setLocalNotes] = useState(chapter.notes);
  const triggerConfetti = useConfetti();

  const diff = difficultyLabels[chapter.difficulty];

  const handleToggle = () => {
    if (!chapter.completed) {
      triggerConfetti();
    }
    dispatch({ type: 'TOGGLE_CHAPTER', subjectId, chapterId: chapter.id });
  };

  const handleRevisionToggle = (idx: number) => {
    const currentDate = chapter.revisions[idx]?.date;
    dispatch({
      type: 'UPDATE_REVISION',
      subjectId,
      chapterId: chapter.id,
      revisionIndex: idx,
      date: currentDate ? null : new Date().toISOString().split('T')[0],
    });
  };

  const handleSaveNotes = () => {
    dispatch({ type: 'UPDATE_NOTES', subjectId, chapterId: chapter.id, notes: localNotes });
    setShowModal(false);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-4 p-4 rounded-xl transition-all duration-200"
        style={{
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.06)',
        }}
        whileHover={{ background: 'rgba(255,255,255,0.05)' }}
      >
        {/* Checkbox */}
        <button
          onClick={handleToggle}
          className="w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 transition-all duration-200"
          style={{
            border: chapter.completed ? '2px solid #22c55e' : '2px solid rgba(255,255,255,0.2)',
            background: chapter.completed ? '#22c55e' : 'transparent',
            transform: chapter.completed ? 'scale(1)' : 'scale(1)',
          }}
        >
          {chapter.completed && <Check size={12} className="text-white" />}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <p
            className="text-sm font-medium truncate"
            style={{
              color: 'var(--text-primary)',
              textDecoration: chapter.completed ? 'line-through' : 'none',
              opacity: chapter.completed ? 0.6 : 1,
            }}
          >
            {chapter.name}
          </p>
          <span
            className="inline-block mt-1 px-2 py-0.5 rounded-full text-xs font-medium"
            style={{ background: diff.bg, color: diff.color }}
          >
            {diff.label}
          </span>
        </div>

        {/* Revision dots */}
        <div className="flex items-center gap-1.5">
          {chapter.revisions.map((rev, i) => (
            <button
              key={i}
              onClick={() => handleRevisionToggle(i)}
              className="w-2 h-2 rounded-full transition-all duration-200"
              style={{
                background: rev.date ? 'var(--accent-cyan)' : 'rgba(255,255,255,0.1)',
                transform: rev.date ? 'scale(1.2)' : 'scale(1)',
              }}
              title={rev.date ? `Revision ${i + 1}: ${rev.date}` : `Mark Revision ${i + 1}`}
            />
          ))}
        </div>

        {/* Notes button */}
        <button
          onClick={() => setShowModal(true)}
          className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
          style={{ color: chapter.notes ? 'var(--accent-cyan)' : 'var(--text-muted)' }}
        >
          <Pencil size={14} />
        </button>
      </motion.div>

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-lg rounded-2xl p-8"
              style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}
              onClick={(e) => e.stopPropagation()}
            >
              <h3
                className="text-2xl font-medium mb-1"
                style={{ fontFamily: '"Playfair Display", serif', color: 'var(--text-primary)' }}
              >
                {chapter.name}
              </h3>
              <span
                className="inline-block mb-4 px-2 py-0.5 rounded-full text-xs font-medium"
                style={{ background: diff.bg, color: diff.color }}
              >
                {diff.label}
              </span>

              {/* Completion */}
              <div className="mb-4">
                <label className="flex items-center gap-3 cursor-pointer">
                  <button
                    onClick={handleToggle}
                    className="w-5 h-5 rounded-md flex items-center justify-center transition-all"
                    style={{
                      border: chapter.completed ? '2px solid #22c55e' : '2px solid rgba(255,255,255,0.2)',
                      background: chapter.completed ? '#22c55e' : 'transparent',
                    }}
                  >
                    {chapter.completed && <Check size={12} className="text-white" />}
                  </button>
                  <span style={{ color: 'var(--text-primary)' }}>Mark as Completed</span>
                </label>
                {chapter.completedDate && (
                  <p className="text-xs mt-1 ml-8" style={{ color: 'var(--text-muted)' }}>
                    Completed on {chapter.completedDate}
                  </p>
                )}
              </div>

              {/* Revisions */}
              <div className="mb-4">
                <p className="text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                  Revisions ({chapter.revisions.filter((r) => r.date).length}/3)
                </p>
                <div className="flex gap-4">
                  {chapter.revisions.map((rev, i) => (
                    <label key={i} className="flex items-center gap-2 cursor-pointer">
                      <button
                        onClick={() => handleRevisionToggle(i)}
                        className="w-4 h-4 rounded flex items-center justify-center transition-all"
                        style={{
                          border: rev.date ? '2px solid var(--accent-cyan)' : '2px solid rgba(255,255,255,0.2)',
                          background: rev.date ? 'var(--accent-cyan)' : 'transparent',
                        }}
                      >
                        {rev.date && <Check size={10} className="text-white" />}
                      </button>
                      <div>
                        <span className="text-sm" style={{ color: 'var(--text-primary)' }}>
                          Rev {i + 1}
                        </span>
                        {rev.date && (
                          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{rev.date}</p>
                        )}
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Notes */}
              <div className="mb-6">
                <p className="text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>Notes</p>
                <textarea
                  value={localNotes}
                  onChange={(e) => setLocalNotes(e.target.value)}
                  rows={4}
                  className="w-full rounded-xl p-3 text-sm resize-none outline-none focus:ring-2"
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: 'var(--text-primary)',
                  }}
                  placeholder="Add your notes, doubts, or important formulas here..."
                />
              </div>

              {/* Actions */}
              <div className="flex gap-3 justify-end">
                <button
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-xl text-sm font-medium transition-all"
                  style={{ border: '1px solid var(--border-subtle)', color: 'var(--text-secondary)' }}
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveNotes}
                  className="px-4 py-2 rounded-xl text-sm font-medium text-white transition-all hover:opacity-90"
                  style={{ background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-blue))' }}
                >
                  Save Changes
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
