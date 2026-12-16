import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  CompassNodeIcon,
  LedgerSealIcon,
  PortalFrameIcon,
  RidgelineIcon,
} from '../../icons/ArkvoidIcons';
import { useReducedMotion } from '../../lib/lenis';

export interface JournalEventItem {
  id: string;
  time: string;
  text: string;
  seal: string;
}

const AWAY_EVENTS: JournalEventItem[] = [
  {
    id: 'ev-1',
    time: 'DAY 2 MORNING',
    text: 'Seren completes morning drill at the East Gate.',
    seal: '#01',
  },
  {
    id: 'ev-2',
    time: 'DAY 2 DUSK',
    text: 'A timber merchant arrives from the lower valley.',
    seal: '#02',
  },
  {
    id: 'ev-3',
    time: 'DAY 3 DAWN',
    text: 'Orin from the lower court repairs the gate lock.',
    seal: '#03',
  },
];

export interface IPhone16ProProps {
  className?: string;
}

export const IPhone16Pro: React.FC<IPhone16ProProps> = ({ className = '' }) => {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [cycleSeed, setCycleSeed] = useState(0);
  const [inView, setInView] = useState(true);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = frameRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion || !inView || paused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % AWAY_EVENTS.length);
    }, 2000);

    return () => window.clearInterval(timer);
  }, [reducedMotion, inView, paused, cycleSeed]);

  const handleCycleCard = () => {
    setActiveIndex((prev) => (prev + 1) % AWAY_EVENTS.length);
    setCycleSeed((s) => s + 1);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleCycleCard();
    }
  };

  return (
    <div
      ref={frameRef}
      role="button"
      tabIndex={0}
      aria-label="Arkvoid mobile journal preview. Activate to cycle active journal entry."
      onClick={handleCycleCard}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className={`relative w-full select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ultramarine)] focus-visible:ring-offset-4 rounded-[38px] sm:rounded-[44px] ${className}`.trim()}
    >
      {/* Faint ultramarine ambient glow behind phone */}
      <div
        aria-hidden="true"
        className="absolute -inset-6 rounded-full blur-2xl opacity-60 pointer-events-none"
        style={{
          background:
            'radial-gradient(closest-side, rgba(42, 59, 255, 0.16), rgba(156, 196, 255, 0.1), transparent)',
        }}
      />

      {/* Soft elliptical shadow underneath phone */}
      <div
        aria-hidden="true"
        className="absolute -bottom-4 inset-x-[12%] h-7 rounded-full blur-xl opacity-42 pointer-events-none"
        style={{
          background: 'radial-gradient(closest-side, rgba(10,13,24,0.68), transparent)',
        }}
      />

      {/* Titanium Chassis */}
      <div
        className="relative rounded-[36px] sm:rounded-[44px] p-[2.5px] sm:p-[3px]"
        style={{
          background:
            'linear-gradient(135deg, #D9DDE6 0%, #868D9B 34%, #575E6B 66%, #C4CAD5 100%)',
          boxShadow:
            '0 28px 64px -18px rgba(10,13,24,0.38), inset 0 1px 0 rgba(255,255,255,0.8)',
        }}
      >
        {/* Side hardware buttons */}
        <span
          aria-hidden="true"
          className="absolute -left-[2.5px] top-[16%] w-[2.5px] h-[4%] rounded-l-[3px] bg-gradient-to-b from-[#B4BBC8] to-[#6B7280]"
        />
        <span
          aria-hidden="true"
          className="absolute -left-[2.5px] top-[23%] w-[2.5px] h-[8%] rounded-l-[3px] bg-gradient-to-b from-[#B4BBC8] to-[#6B7280]"
        />
        <span
          aria-hidden="true"
          className="absolute -left-[2.5px] top-[33%] w-[2.5px] h-[8%] rounded-l-[3px] bg-gradient-to-b from-[#B4BBC8] to-[#6B7280]"
        />
        <span
          aria-hidden="true"
          className="absolute -right-[2.5px] top-[26%] w-[2.5px] h-[12%] rounded-r-[3px] bg-gradient-to-b from-[#C7CDD8] to-[#6B7280]"
        />

        {/* Black OLED bezel */}
        <div className="relative rounded-[33.5px] sm:rounded-[41px] bg-[#090B12] p-[5px] sm:p-[7px]">
          {/* Continuous-corner screen */}
          <div
            className="relative aspect-[393/852] w-full overflow-hidden rounded-[28.5px] sm:rounded-[34px] flex flex-col justify-between text-[var(--ink)]"
            style={{
              background:
                'linear-gradient(180deg, #FFFFFF 0%, #F4F5F8 46%, #E8EEF9 100%)',
            }}
          >
            {/* Status Bar + Dynamic Island */}
            <div className="relative z-10 px-3.5 sm:px-4 pt-2 pb-1 flex items-center justify-between shrink-0">
              <span className="text-[10px] sm:text-[11px] font-semibold tracking-[-0.02em] tabular-nums text-[var(--ink)]">
                9:41
              </span>

              <div
                aria-hidden="true"
                className="w-[58px] sm:w-[70px] h-[15px] sm:h-[18px] rounded-full bg-[#090B12] flex items-center justify-end px-1.5 shadow-inner"
              >
                <span className="w-[5px] h-[5px] sm:w-[6px] sm:h-[6px] rounded-full bg-[#182138] ring-1 ring-white/10" />
              </div>

              <div className="flex items-center gap-1 text-[var(--ink)]" aria-hidden="true">
                <svg width="11" height="8" viewBox="0 0 13 10" fill="currentColor">
                  <rect x="0" y="6.5" width="2" height="3.5" rx="0.6" />
                  <rect x="3.5" y="4.5" width="2" height="5.5" rx="0.6" />
                  <rect x="7" y="2.5" width="2" height="7.5" rx="0.6" />
                  <rect x="10.5" y="0.5" width="2" height="9.5" rx="0.6" />
                </svg>
                <svg width="16" height="8" viewBox="0 0 22 11" fill="none">
                  <rect
                    x="0.75"
                    y="1"
                    width="17.5"
                    height="9"
                    rx="2.6"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeOpacity="0.4"
                  />
                  <rect x="2.2" y="2.4" width="13.5" height="6.2" rx="1.4" fill="currentColor" />
                  <path
                    d="M19.5 3.8V7.2"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeOpacity="0.45"
                  />
                </svg>
              </div>
            </div>

            {/* Header + Realm Badge */}
            <div className="relative z-10 px-3 sm:px-3.5 pt-0.5 pb-1.5 shrink-0">
              <div className="flex items-center justify-between gap-1.5 mb-1">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--night)] px-2.5 py-0.5 text-[9.5px] sm:text-[10px] font-medium text-[var(--paper)]">
                  <span
                    className="w-1.5 h-1.5 rounded-[1.5px] bg-[var(--cinnabar)]"
                    aria-hidden="true"
                  />
                  <span>Origin Veil</span>
                </span>
                <span
                  className="font-mono uppercase text-[var(--ultramarine)] whitespace-nowrap"
                  style={{ fontSize: '9px', letterSpacing: '0.06em' }}
                >
                  SEASON 0
                </span>
              </div>
              <h4
                className="text-[17px] sm:text-[19px] font-semibold tracking-[-0.03em] leading-[1.08] text-[var(--ink)]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                While you were away
              </h4>
            </div>

            {/* 3 Journal Cards: 10px gap, min-height 72px, padding 12px, active 1 + indigo border, inactive 0.75 (all static at 1 on reduced motion) */}
            <div
              className="relative z-10 flex-1 px-2.5 sm:px-3 flex flex-col justify-center min-h-0"
              style={{ gap: '10px', paddingBottom: '8px' }}
            >
              {AWAY_EVENTS.map((ev, idx) => {
                const isFocused = idx === activeIndex;
                const cardOpacity = reducedMotion ? 1 : isFocused ? 1 : 0.75;

                return (
                  <div key={ev.id} className="relative shrink-0">
                    {/* Subtle breathing glow behind active card (paused off-screen or reduced motion) */}
                    {isFocused ? (
                      <motion.div
                        aria-hidden="true"
                        animate={
                          reducedMotion || !inView
                            ? { opacity: 0.28 }
                            : { opacity: [0.18, 0.42, 0.18], scale: [0.98, 1.02, 0.98] }
                        }
                        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                        className="absolute -inset-1 rounded-[18px] pointer-events-none blur-md"
                        style={{
                          background:
                            'radial-gradient(circle at 50% 50%, rgba(42,59,255,0.38), rgba(122,92,255,0.16), transparent 75%)',
                        }}
                      />
                    ) : null}

                    <motion.div
                      initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                      animate={{
                        opacity: cardOpacity,
                        y: 0,
                      }}
                      transition={{
                        opacity: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
                        y: {
                          duration: 0.4,
                          delay: reducedMotion ? 0 : idx * 0.12,
                          ease: [0.22, 1, 0.36, 1],
                        },
                      }}
                      style={{
                        minHeight: '72px',
                        padding: '12px',
                        borderRadius: '16px',
                      }}
                      className={`relative z-10 w-full flex flex-col justify-center border transition-colors duration-300 ${
                        isFocused
                          ? 'bg-[var(--paper)] border-[var(--ultramarine)] shadow-[0_6px_18px_-6px_rgba(42,59,255,0.28)]'
                          : 'bg-[var(--paper)]/96 border-[var(--mist)] shadow-[0_3px_10px_-6px_rgba(10,13,24,0.08)]'
                      }`}
                    >
                      <div
                        className="flex items-center justify-between gap-2 mb-1"
                        style={{ whiteSpace: 'nowrap' }}
                      >
                        <span
                          className="font-mono uppercase text-[var(--slate)] whitespace-nowrap"
                          style={{
                            fontSize: '9px',
                            letterSpacing: '0.06em',
                            lineHeight: '11px',
                          }}
                        >
                          {ev.time}
                        </span>
                        <span
                          className={`font-mono tabular-nums whitespace-nowrap ${
                            isFocused ? 'text-[var(--cinnabar)]' : 'text-[var(--ultramarine)]'
                          }`}
                          style={{
                            fontSize: '9px',
                            letterSpacing: '0.06em',
                            lineHeight: '11px',
                          }}
                        >
                          {ev.seal}
                        </span>
                      </div>
                      <p
                        className="m-0 text-[var(--ink)] font-medium"
                        style={{ fontSize: '12.5px', lineHeight: '17px' }}
                      >
                        {ev.text}
                      </p>
                    </motion.div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Tab Bar with 4 custom 1.5px SVG icons */}
            <div className="relative z-10 bg-[var(--paper)]/96 border-t border-[var(--mist)] px-2.5 pt-1.5 pb-1.5 shrink-0">
              <div className="grid grid-cols-4 gap-1 text-center">
                {[
                  { label: 'World', Icon: RidgelineIcon, active: false },
                  { label: 'Journal', Icon: LedgerSealIcon, active: true },
                  { label: 'Realms', Icon: CompassNodeIcon, active: false },
                  { label: 'View', Icon: PortalFrameIcon, active: false },
                ].map(({ label, Icon, active }) => (
                  <div
                    key={label}
                    className={`flex flex-col items-center gap-0.5 ${
                      active ? 'text-[var(--ultramarine)]' : 'text-[var(--slate)]'
                    }`}
                  >
                    <Icon size={14} />
                    <span className="text-[9px] font-medium leading-none">{label}</span>
                  </div>
                ))}
              </div>
              <div className="mt-1.5 flex justify-center">
                <span aria-hidden="true" className="w-[74px] sm:w-[86px] h-[3px] rounded-full bg-[var(--ink)]/22" />
              </div>
            </div>

            {/* Subtle screen glare */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-y-10 -left-1/3 w-[65%] rotate-[18deg] bg-gradient-to-r from-transparent via-white/22 to-transparent z-20"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
