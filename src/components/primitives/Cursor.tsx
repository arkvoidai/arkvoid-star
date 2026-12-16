import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { useReducedMotion } from '../../lib/lenis';

export const Cursor: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 520, damping: 38, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 520, damping: 38, mass: 0.4 });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setEnabled(mq.matches && !reducedMotion);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, [reducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      if (!visible) setVisible(true);

      const target = (e.target as HTMLElement | null)?.closest('[data-cursor]');
      const nextLabel = target?.getAttribute('data-cursor') || null;
      setLabel(nextLabel);
    };

    const onLeave = () => {
      setVisible(false);
      setLabel(null);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled, visible, x, y]);

  if (!enabled) return null;

  const hasLabel = Boolean(label);

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 z-[90] pointer-events-none select-none"
      style={{
        x: sx,
        y: sy,
        translateX: '-50%',
        translateY: '-50%',
        opacity: visible ? 1 : 0,
      }}
    >
      <motion.div
        animate={{
          scale: hasLabel ? 1 : 1,
          paddingLeft: hasLabel ? 14 : 0,
          paddingRight: hasLabel ? 14 : 0,
          height: hasLabel ? 32 : 14,
          minWidth: hasLabel ? 64 : 14,
        }}
        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        className={`flex items-center justify-center rounded-full shadow-[0_6px_20px_-4px_rgba(10,13,24,0.28)] ${
          hasLabel
            ? 'bg-[var(--ink)] text-[var(--paper)]'
            : 'bg-[var(--ultramarine)]/90'
        }`}
      >
        {hasLabel ? (
          <span className="type-mono-label text-[11px] tracking-[0.12em] whitespace-nowrap">
            {label}
          </span>
        ) : null}
      </motion.div>
    </motion.div>
  );
};
