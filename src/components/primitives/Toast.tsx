import React, { createContext, useCallback, useContext, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckSealIcon } from '../../icons/ArkvoidIcons';
import { useReducedMotion } from '../../lib/lenis';

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  tone?: 'neutral' | 'ultramarine' | 'cinnabar';
}

interface ToastContextValue {
  pushToast: (toast: Omit<ToastItem, 'id'>) => void;
  dismissToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextValue>({
  pushToast: () => {},
  dismissToast: () => {},
});

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const reducedMotion = useReducedMotion();

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const pushToast = useCallback(
    (toast: Omit<ToastItem, 'id'>) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { ...toast, id }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 4200);
    },
    [],
  );

  return (
    <ToastContext.Provider value={{ pushToast, dismissToast }}>
      {children}
      <div
        aria-live="polite"
        aria-label="Notifications"
        className="fixed bottom-5 right-5 z-[85] flex flex-col gap-2.5 max-w-[calc(100vw-40px)] w-[360px] pointer-events-none"
      >
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              role="status"
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
              animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto squircle-sm bg-[var(--ink)] text-[var(--paper)] px-4 py-3.5 shadow-[0_18px_40px_-12px_rgba(10,13,24,0.35)] border border-white/10 flex items-start gap-3"
            >
              <span
                className={`mt-0.5 shrink-0 ${
                  toast.tone === 'cinnabar'
                    ? 'text-[var(--cinnabar)]'
                    : toast.tone === 'ultramarine'
                      ? 'text-[var(--sky)]'
                      : 'text-[var(--paper)]'
                }`}
              >
                <CheckSealIcon size={18} />
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-[14px] font-medium leading-snug">{toast.title}</p>
                {toast.description ? (
                  <p className="mt-0.5 text-[13px] text-[var(--slate-soft)] leading-snug">
                    {toast.description}
                  </p>
                ) : null}
              </div>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                aria-label="Dismiss notification"
                className="shrink-0 w-8 h-8 -mr-1 -mt-1 inline-flex items-center justify-center rounded-full text-[var(--slate-soft)] hover:text-[var(--paper)] hover:bg-white/10 transition-colors cursor-pointer"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                >
                  <path d="M6 6L18 18" />
                  <path d="M18 6L6 18" />
                </svg>
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
};

export function useToast() {
  return useContext(ToastContext);
}
