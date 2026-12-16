import React from 'react';
import { motion } from 'motion/react';
import { useReducedMotion } from '../../lib/lenis';

export interface RevealProps {
  children: React.ReactNode;
  lines?: string[];
  delay?: number;
  className?: string;
}

const ARK_CURVE = [0.22, 1, 0.36, 1] as const;

export const Reveal: React.FC<RevealProps> = ({
  children,
  lines,
  delay = 0,
  className = '',
}) => {
  const reducedMotion = useReducedMotion();

  if (lines && lines.length > 0) {
    return (
      <div className={className}>
        {lines.map((line, i) => (
          <span key={`${line}-${i}`} className="block overflow-hidden">
            <motion.span
              className="block"
              initial={reducedMotion ? { opacity: 0 } : { y: '105%', opacity: 0 }}
              whileInView={reducedMotion ? { opacity: 1 } : { y: '0%', opacity: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: reducedMotion ? 0.2 : 0.9,
                delay: reducedMotion ? 0 : delay + i * 0.09,
                ease: ARK_CURVE,
              }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </div>
    );
  }

  return (
    <div className={`overflow-hidden ${className}`.trim()}>
      <motion.div
        initial={reducedMotion ? { opacity: 0 } : { y: '28px', opacity: 0 }}
        whileInView={reducedMotion ? { opacity: 1 } : { y: '0px', opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: reducedMotion ? 0.2 : 0.9,
          delay: reducedMotion ? 0 : delay,
          ease: ARK_CURVE,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};
