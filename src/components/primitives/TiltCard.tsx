import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { useReducedMotion } from '../../lib/lenis';

export interface TiltCardProps {
  maxDeg?: number;
  className?: string;
  children: React.ReactNode;
}

export const TiltCard: React.FC<TiltCardProps> = ({
  maxDeg = 6,
  className = '',
  children,
}) => {
  const reducedMotion = useReducedMotion();
  const [desktopFinePointer, setDesktopFinePointer] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setDesktopFinePointer(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 260, damping: 24 });
  const sry = useSpring(ry, { stiffness: 260, damping: 24 });

  const enabled = desktopFinePointer && !reducedMotion;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rx.set(-py * maxDeg * 2);
    ry.set(px * maxDeg * 2);
  };

  const handlePointerLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <div style={{ perspective: '1100px' }} className={className}>
      <motion.div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={
          enabled
            ? {
                rotateX: srx,
                rotateY: sry,
                transformStyle: 'preserve-3d',
              }
            : undefined
        }
        className="w-full h-full"
      >
        {children}
      </motion.div>
    </div>
  );
};
