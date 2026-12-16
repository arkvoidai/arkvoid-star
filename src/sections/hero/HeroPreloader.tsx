import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { SealStampIcon } from '../../icons/ArkvoidIcons';
import { useReducedMotion } from '../../lib/lenis';

const SESSION_KEY = 'arkvoid_preloader_seen';

export const HeroPreloader: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;
    try {
      return !window.sessionStorage.getItem(SESSION_KEY);
    } catch {
      return false;
    }
  });

  const dismiss = () => {
    setVisible(false);
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore storage failure
    }
  };

  useEffect(() => {
    if (!visible) return;
    if (reducedMotion) {
      dismiss();
      return;
    }

    const timer = window.setTimeout(dismiss, 820);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismiss();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
    };
  }, [visible, reducedMotion]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          role="dialog"
          aria-label="Arkvoid seal intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          onClick={dismiss}
          className="fixed inset-0 z-[95] flex flex-col items-center justify-center bg-[var(--porcelain)]/95 backdrop-blur-sm cursor-pointer"
        >
          <motion.div
            initial={{ scale: 0.82, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-4"
          >
            <div className="w-16 h-16 rounded-[20px] bg-[var(--cinnabar)] text-[var(--paper)] flex items-center justify-center shadow-[0_18px_40px_-10px_rgba(229,72,47,0.45)]">
              <SealStampIcon size={32} />
            </div>
            <span className="type-mono-label text-[var(--ink)] tracking-[0.22em]">
              ARKVOID · SEASON 0
            </span>
          </motion.div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              dismiss();
            }}
            className="mt-8 min-h-[44px] px-4 rounded-full border border-[var(--mist)] bg-[var(--paper)] type-mono-label text-[var(--slate)] hover:text-[var(--ink)] transition-colors cursor-pointer"
          >
            Skip
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};
