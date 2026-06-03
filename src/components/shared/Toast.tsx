import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, Info, AlertTriangle, AlertCircle } from 'lucide-react';
import type { Toast as ToastType } from '@/hooks/useToast';

interface ToastContainerProps {
  toasts: ToastType[];
  removeToast: (id: string) => void;
}

const icons = {
  success: CheckCircle,
  info: Info,
  warning: AlertTriangle,
  error: AlertCircle,
};

const colors = {
  success: '#22c55e',
  info: '#24d0f2',
  warning: '#f59e0b',
  error: '#ef4444',
};

export default function ToastContainer({ toasts, removeToast }: ToastContainerProps) {
  return (
    <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2">
      <AnimatePresence>
        {toasts.map((toast) => {
          const Icon = icons[toast.type];
          return (
            <motion.div
              key={toast.id}
              initial={{ x: 120, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 120, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3 px-5 py-4 rounded-xl min-w-[300px]"
              style={{
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border-subtle)',
                borderLeft: `4px solid ${colors[toast.type]}`,
                backdropFilter: 'blur(12px)',
              }}
            >
              <Icon size={18} style={{ color: colors[toast.type], flexShrink: 0 }} />
              <p className="text-sm flex-1" style={{ color: 'var(--text-primary)' }}>{toast.message}</p>
              <button onClick={() => removeToast(toast.id)} style={{ color: 'var(--text-muted)' }}>
                <X size={14} />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
