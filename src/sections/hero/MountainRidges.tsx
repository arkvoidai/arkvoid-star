import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { useReducedMotion } from '../../lib/lenis';

function seededNoise(x: number, seed: number): number {
  const n = Math.sin(x * 12.9898 + seed * 78.233) * 43758.5453;
  return n - Math.floor(n);
}

function smoothNoise(x: number, seed: number): number {
  const i = Math.floor(x);
  const f = x - i;
  const u = f * f * (3 - 2 * f);
  const a = seededNoise(i, seed);
  const b = seededNoise(i + 1, seed);
  return a + (b - a) * u;
}

function ridgePath(seed: number, baseY: number, amplitude: number, freq: number): string {
  const steps = 54;
  const width = 1800;
  const height = 340;
  const pts: string[] = [];

  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = Math.round(t * width);
    const n1 = smoothNoise(t * freq, seed);
    const n2 = smoothNoise(t * freq * 2.3, seed + 7.1) * 0.45;
    const crest = Math.abs((n1 + n2) / 1.45 - 0.5) * 2;
    const y = Math.round(baseY - (1 - crest) * amplitude);
    pts.push(`${i === 0 ? 'M' : 'L'}${x} ${y}`);
  }

  pts.push(`L${width} ${height} L0 ${height} Z`);
  return pts.join(' ');
}

export const MountainRidges: React.FC<{ className?: string }> = ({ className = '' }) => {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.02 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const layers = useMemo(
    () => [
      {
        id: 'ridge-1',
        d: ridgePath(11.3, 184, 96, 4.2),
        fill: 'url(#ark-ridge-grad-1)',
        opacity: 0.25,
        drift: 18,
        duration: 28,
      },
      {
        id: 'ridge-2',
        d: ridgePath(24.7, 210, 86, 4.8),
        fill: 'url(#ark-ridge-grad-2)',
        opacity: 0.34,
        drift: -22,
        duration: 24,
      },
      {
        id: 'ridge-3',
        d: ridgePath(38.1, 236, 76, 5.4),
        fill: 'url(#ark-ridge-grad-3)',
        opacity: 0.42,
        drift: 24,
        duration: 20,
      },
      {
        id: 'ridge-4',
        d: ridgePath(52.9, 264, 62, 6.2),
        fill: 'url(#ark-ridge-grad-4)',
        opacity: 0.51,
        drift: -26,
        duration: 17,
      },
      {
        id: 'ridge-5',
        d: ridgePath(71.4, 294, 48, 7.0),
        fill: 'url(#ark-ridge-grad-5)',
        opacity: 0.6,
        drift: 28,
        duration: 14,
      },
    ],
    [],
  );

  const shouldAnimate = inView && !reducedMotion;

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className={`absolute inset-x-0 bottom-0 h-[28%] md:h-[34%] overflow-visible pointer-events-none select-none ${className}`.trim()}
    >
      {/* Own overflow-visible container behind far layer so sun-seal disc is partly veiled behind ridge-1 without edge clipping */}
      <div className="absolute inset-0 overflow-visible z-0">
        <div
          className="absolute right-[12%] md:right-[18%] bottom-[44%] w-12 h-12 md:w-16 md:h-16 rounded-full bg-[var(--cinnabar)]/82"
          style={{
            boxShadow: '0 0 36px rgba(229, 72, 47, 0.28)',
          }}
        />
      </div>

      {/* 5 layered SVG ridges: 140% panel width, -20% offset, left/right 8% fade mask-image */}
      <div
        className="relative z-10 w-full h-full overflow-visible"
        style={{
          maskImage:
            'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
        }}
      >
        {layers.map((layer) => (
          <motion.svg
            key={layer.id}
            viewBox="0 0 1800 340"
            preserveAspectRatio="none"
            className="absolute inset-y-0 block will-change-transform"
            style={{
              width: '140%',
              left: '-20%',
              height: '100%',
              opacity: layer.opacity,
              maskImage:
                'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
            }}
            animate={
              shouldAnimate
                ? { x: [-layer.drift, layer.drift, -layer.drift] }
                : { x: 0 }
            }
            transition={
              shouldAnimate
                ? { duration: layer.duration, repeat: Infinity, ease: 'easeInOut' }
                : { duration: 0 }
            }
          >
            <defs>
              <linearGradient id="ark-ridge-grad-1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#9CC4FF" />
                <stop offset="100%" stopColor="#E4E8F2" />
              </linearGradient>
              <linearGradient id="ark-ridge-grad-2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#7A5CFF" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#9CC4FF" stopOpacity="0.4" />
              </linearGradient>
              <linearGradient id="ark-ridge-grad-3" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2A3BFF" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#7A5CFF" stopOpacity="0.3" />
              </linearGradient>
              <linearGradient id="ark-ridge-grad-4" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6B7385" stopOpacity="0.72" />
                <stop offset="100%" stopColor="#0A0D18" stopOpacity="0.45" />
              </linearGradient>
              <linearGradient id="ark-ridge-grad-5" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0A0D18" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#0B0F1E" stopOpacity="0.82" />
              </linearGradient>
            </defs>
            <path d={layer.d} fill={layer.fill} />
          </motion.svg>
        ))}
      </div>
    </div>
  );
};
