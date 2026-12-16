import React, { useEffect, useRef, useState } from 'react';
import { PausePlayIcon } from '../../icons/ArkvoidIcons';
import { useReducedMotion } from '../../lib/lenis';

export interface MarqueeProps {
  items: React.ReactNode[];
  speedSeconds?: number;
  pausable?: boolean;
  className?: string;
}

export const Marquee: React.FC<MarqueeProps> = ({
  items,
  speedSeconds = 28,
  pausable = true,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const [userPaused, setUserPaused] = useState(false);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const isPaused = userPaused || hoverPaused || !inView || reducedMotion;

  useEffect(() => {
    if (reducedMotion || !trackRef.current) return;
    const track = trackRef.current;
    let rafId = 0;
    let lastTime = performance.now();
    let offset = 0;

    const step = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      if (!isPaused) {
        const halfWidth = track.scrollWidth / 2;
        if (halfWidth > 0) {
          const pxPerSec = halfWidth / speedSeconds;
          offset = (offset + pxPerSec * dt) % halfWidth;
          track.style.transform = `translate3d(-${offset}px, 0, 0)`;
        }
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isPaused, speedSeconds, reducedMotion]);

  return (
    <div
      ref={containerRef}
      className={`relative flex items-center gap-3 overflow-hidden ${className}`.trim()}
      onMouseEnter={() => setHoverPaused(true)}
      onMouseLeave={() => setHoverPaused(false)}
    >
      <div
        className="relative flex-1 overflow-hidden"
        style={{
          maskImage:
            'linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)',
        }}
      >
        {reducedMotion ? (
          <div className="flex flex-wrap items-center gap-6 py-2">
            {items.map((item, idx) => (
              <div key={idx} className="shrink-0">
                {item}
              </div>
            ))}
          </div>
        ) : (
          <div ref={trackRef} className="flex w-max items-center will-change-transform">
            {[0, 1].map((pass) => (
              <div
                key={pass}
                aria-hidden={pass === 1 ? true : undefined}
                className="flex shrink-0 items-center gap-8 pr-8"
              >
                {items.map((item, idx) => (
                  <div key={`${pass}-${idx}`} className="shrink-0">
                    {item}
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}
      </div>

      {pausable && !reducedMotion ? (
        <button
          type="button"
          onClick={() => setUserPaused((v) => !v)}
          aria-pressed={userPaused}
          aria-label={userPaused ? 'Resume marquee' : 'Pause marquee'}
          className="shrink-0 inline-flex items-center justify-center w-11 h-11 rounded-full border border-[var(--mist)] bg-[var(--paper)] text-[var(--ink)] hover:border-[var(--ink)]/30 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--ultramarine)]"
        >
          <PausePlayIcon paused={userPaused} size={16} />
        </button>
      ) : null}
    </div>
  );
};
