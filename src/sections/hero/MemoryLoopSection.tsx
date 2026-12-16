import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'motion/react';
import { PillTabs, SectionHeader } from '../../components/primitives';
import { useReducedMotion } from '../../lib/lenis';

gsap.registerPlugin(ScrollTrigger);

interface ComparisonCardSpec {
  id: 'forget' | 'freeze' | 'fake';
  otherTitle: string;
  arkTitle: string;
  otherBody: string;
  arkBody: string;
}

const CARDS: ComparisonCardSpec[] = [
  {
    id: 'forget',
    otherTitle: 'Forget',
    arkTitle: 'Remember',
    otherBody:
      'Sessions wipe clean or drift out of memory. Promises you made yesterday dissolve before the next sunrise.',
    arkBody:
      'Characters lose track of what you did. Arkvoid writes every event into a permanent record, and characters speak from it.',
  },
  {
    id: 'freeze',
    otherTitle: 'Freeze',
    arkTitle: 'Continue',
    otherBody:
      'Sects, merchants, and rivals stand frozen in place whenever you close the tab, waiting for your clock.',
    arkBody:
      "The world pauses when you leave. In Arkvoid, people follow routines while you're away, cheaply, and change things.",
  },
  {
    id: 'fake',
    otherTitle: 'Fake',
    arkTitle: 'Enforce',
    otherBody:
      'AI characters can promise impossible relics or invent outcomes the game simulation never checked.',
    arkBody:
      'AI characters can say anything, including impossible things. In Arkvoid they propose and the world checks its rules before anything happens.',
  },
];

const MemoryCardIllustration: React.FC<{
  id: ComparisonCardSpec['id'];
  isArkvoid: boolean;
  reduced: boolean;
}> = ({ id, isArkvoid, reduced }) => {
  if (id === 'forget') {
    if (!isArkvoid) {
      // Forget: ink strokes that fade out as they are drawn
      return (
        <svg viewBox="0 0 320 180" className="w-full h-[180px]" aria-hidden="true">
          <rect x="12" y="12" width="296" height="156" rx="20" fill="#F4F5F8" />
          <motion.path
            d="M36 62 C 88 26, 134 94, 186 52 C 216 28, 250 66, 282 48"
            fill="none"
            stroke="#6B7385"
            strokeWidth="3"
            strokeLinecap="round"
            initial={reduced ? { pathLength: 1, opacity: 0.45 } : { pathLength: 0, opacity: 0.9 }}
            animate={
              reduced
                ? { pathLength: 1, opacity: 0.45 }
                : { pathLength: [0, 1, 1], opacity: [0.95, 0.7, 0.08] }
            }
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.path
            d="M44 102 C 102 84, 152 126, 212 96 C 242 80, 266 106, 284 96"
            fill="none"
            stroke="#8A93A6"
            strokeWidth="2.4"
            strokeLinecap="round"
            initial={reduced ? { pathLength: 1, opacity: 0.35 } : { pathLength: 0, opacity: 0.85 }}
            animate={
              reduced
                ? { pathLength: 1, opacity: 0.35 }
                : { pathLength: [0, 1, 1], opacity: [0.85, 0.55, 0.06] }
            }
            transition={{ duration: 2.8, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.path
            d="M54 136 L 176 132"
            fill="none"
            stroke="#8A93A6"
            strokeWidth="2"
            strokeLinecap="round"
            animate={reduced ? { opacity: 0.25 } : { opacity: [0.6, 0.1] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }}
          />
        </svg>
      );
    }

    // Remember: sealed ledger whose lines write themselves in and stay
    return (
      <svg viewBox="0 0 320 180" className="w-full h-[180px]" aria-hidden="true">
        <rect
          x="24"
          y="16"
          width="272"
          height="148"
          rx="20"
          fill="#F4F5F8"
          stroke="#2A3BFF"
          strokeOpacity="0.28"
          strokeWidth="1.5"
        />
        <line x1="68" y1="16" x2="68" y2="164" stroke="#E4E8F2" strokeWidth="1.5" />
        <motion.path
          d="M86 48 H236"
          stroke="#0A0D18"
          strokeWidth="2.8"
          strokeLinecap="round"
          initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.45, delay: 0.05 }}
        />
        <motion.path
          d="M86 76 H216"
          stroke="#2A3BFF"
          strokeWidth="2.6"
          strokeLinecap="round"
          initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.45, delay: 0.2 }}
        />
        <motion.path
          d="M86 104 H228"
          stroke="#0A0D18"
          strokeWidth="2.4"
          strokeLinecap="round"
          initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.45, delay: 0.35 }}
        />
        <motion.path
          d="M86 132 H182"
          stroke="#6B7385"
          strokeWidth="2.2"
          strokeLinecap="round"
          initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.45, delay: 0.48 }}
        />
        <motion.g
          initial={reduced ? { scale: 1, opacity: 1 } : { scale: 1.3, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.32, delay: 0.52 }}
          style={{ transformOrigin: '254px 124px' }}
        >
          <rect x="238" y="108" width="32" height="32" rx="8" fill="#E5482F" />
          <path
            d="M246 128 L252 119 L257 125 L263 116"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </motion.g>
      </svg>
    );
  }

  if (id === 'freeze') {
    if (!isArkvoid) {
      // Freeze: clock with stopped hands and a frost-like tick
      return (
        <svg viewBox="0 0 320 180" className="w-full h-[180px]" aria-hidden="true">
          <rect x="12" y="12" width="296" height="156" rx="20" fill="#F4F5F8" />
          <circle
            cx="160"
            cy="90"
            r="58"
            fill="#FFFFFF"
            stroke="#8A93A6"
            strokeOpacity="0.55"
            strokeWidth="1.8"
          />
          {/* Frost ticks around bezel */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <g key={deg} transform={`rotate(${deg} 160 90)`}>
              <line
                x1="160"
                y1="36"
                x2="160"
                y2="46"
                stroke="#9CC4FF"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <line
                x1="156"
                y1="40"
                x2="164"
                y2="40"
                stroke="#9CC4FF"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </g>
          ))}
          {/* Stopped hour hand + frozen micro-twitch second hand */}
          <line
            x1="160"
            y1="90"
            x2="188"
            y2="90"
            stroke="#6B7385"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <motion.line
            x1="160"
            y1="90"
            x2="160"
            y2="46"
            stroke="#6B7385"
            strokeWidth="2.2"
            strokeLinecap="round"
            style={{ transformOrigin: '160px 90px' }}
            animate={reduced ? undefined : { rotate: [0, 3, 0, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <circle cx="160" cy="90" r="5" fill="#6B7385" />
        </svg>
      );
    }

    // Continue: same clock with sweeping second hand and day/night shading
    return (
      <svg viewBox="0 0 320 180" className="w-full h-[180px]" aria-hidden="true">
        <defs>
          <clipPath id="ark-clock-face">
            <circle cx="160" cy="90" r="58" />
          </clipPath>
        </defs>
        <rect x="12" y="12" width="296" height="156" rx="20" fill="#F4F5F8" />
        <g clipPath="url(#ark-clock-face)">
          {/* Day half (sky tint) & Night half (deep night) */}
          <rect x="102" y="32" width="116" height="58" fill="#E8F0FF" />
          <rect x="102" y="90" width="116" height="58" fill="#0B0F1E" />
        </g>
        <circle
          cx="160"
          cy="90"
          r="58"
          fill="none"
          stroke="#2A3BFF"
          strokeOpacity="0.45"
          strokeWidth="2"
        />
        <motion.line
          x1="160"
          y1="90"
          x2="188"
          y2="78"
          stroke="#7A5CFF"
          strokeWidth="3"
          strokeLinecap="round"
          style={{ transformOrigin: '160px 90px' }}
          animate={reduced ? undefined : { rotate: 360 }}
          transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
        />
        <motion.line
          x1="160"
          y1="96"
          x2="160"
          y2="42"
          stroke="#2A3BFF"
          strokeWidth="2.2"
          strokeLinecap="round"
          style={{ transformOrigin: '160px 90px' }}
          animate={reduced ? undefined : { rotate: 360 }}
          transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
        />
        <circle cx="160" cy="90" r="5" fill="#E5482F" />
      </svg>
    );
  }

  // Fake -> Enforce
  if (!isArkvoid) {
    // Fake: wavy line passing straight through a broken gate
    return (
      <svg viewBox="0 0 320 180" className="w-full h-[180px]" aria-hidden="true">
        <rect x="12" y="12" width="296" height="156" rx="20" fill="#F4F5F8" />
        {/* Broken gate posts */}
        <line x1="164" y1="28" x2="164" y2="64" stroke="#8A93A6" strokeWidth="5" strokeLinecap="round" />
        <line x1="164" y1="116" x2="164" y2="152" stroke="#8A93A6" strokeWidth="5" strokeLinecap="round" />
        <motion.path
          d="M32 90 C 66 56, 98 124, 134 90 C 164 62, 198 122, 234 84 C 254 62, 274 96, 292 86"
          fill="none"
          stroke="#E5482F"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="8 6"
          animate={reduced ? undefined : { strokeDashoffset: [0, -28] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
        />
      </svg>
    );
  }

  // Enforce: wavy line stopping cleanly at a solid gate with cinnabar seal stamp
  return (
    <svg viewBox="0 0 320 180" className="w-full h-[180px]" aria-hidden="true">
      <rect x="12" y="12" width="296" height="156" rx="20" fill="#F4F5F8" />
      <motion.path
        d="M32 90 C 62 62, 92 118, 124 90 C 138 78, 148 90, 158 90"
        fill="none"
        stroke="#2A3BFF"
        strokeWidth="3"
        strokeLinecap="round"
        initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.45 }}
      />
      {/* Solid gate */}
      <rect x="162" y="28" width="12" height="124" rx="6" fill="#0A0D18" />
      {/* Blocked tail stays quiet */}
      <line
        x1="194"
        y1="90"
        x2="284"
        y2="90"
        stroke="#8A93A6"
        strokeOpacity="0.35"
        strokeWidth="2"
        strokeDasharray="4 6"
        strokeLinecap="round"
      />
      {/* Cinnabar seal stamp on the gate */}
      <motion.g
        initial={reduced ? { scale: 1 } : { scale: 0.75 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: '168px 90px' }}
      >
        <rect x="152" y="74" width="32" height="32" rx="9" fill="#E5482F" />
        <path
          d="M161 90 L166 95 L176 84"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </motion.g>
    </svg>
  );
};

export const MemoryLoopSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();
  const [mode, setMode] = useState<'other' | 'arkvoid'>('other');
  const manualOverrideRef = useRef(false);
  const autoSwitchedRef = useRef(false);

  // Auto-switch to Arkvoid once when 60% in view
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (
          entry.isIntersecting &&
          entry.intersectionRatio >= 0.6 &&
          !autoSwitchedRef.current &&
          !manualOverrideRef.current
        ) {
          autoSwitchedRef.current = true;
          setMode('arkvoid');
        }
      },
      { threshold: [0.6] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Pin ONLY on desktop >= 1024px; never pin under 1024px; refresh after fonts load & resize
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const trigger = ScrollTrigger.create({
        trigger: el,
        start: 'top top+=56',
        end: '+=520',
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          if (manualOverrideRef.current) return;
          if (self.progress >= 0.38) {
            autoSwitchedRef.current = true;
            setMode('arkvoid');
          } else if (self.progress < 0.25 && self.direction < 0) {
            setMode('other');
          }
        },
      });

      return () => {
        trigger.kill();
      };
    });

    const handleRefresh = () => ScrollTrigger.refresh();
    window.addEventListener('resize', handleRefresh);
    document.fonts?.ready.then(handleRefresh);

    return () => {
      window.removeEventListener('resize', handleRefresh);
      mm.revert();
    };
  }, [reducedMotion]);

  const handleToggle = (next: string) => {
    manualOverrideRef.current = true;
    setMode(next === 'arkvoid' ? 'arkvoid' : 'other');
  };

  const isArkvoid = mode === 'arkvoid';

  return (
    <section
      id="memory-loop"
      ref={sectionRef}
      aria-label="Why worlds feel empty"
      className="ark-container py-14 md:py-24"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 md:mb-12">
        <SectionHeader
          index="02"
          category="Why Worlds Feel Empty"
          lead="Most game worlds break"
          italicWord="the same"
          continuation="three ways."
        />

        <div className="shrink-0">
          <PillTabs
            ariaLabel="Compare other worlds with Arkvoid"
            value={mode}
            onChange={handleToggle}
            options={[
              { id: 'other', label: 'Other worlds' },
              { id: 'arkvoid', label: 'Arkvoid' },
            ]}
          />
        </div>
      </div>

      {/* Equal height cards, 16px gaps on mobile, zero vh-based heights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6 items-stretch">
        {CARDS.map((card, idx) => (
          <button
            key={card.id}
            type="button"
            onClick={() => handleToggle(isArkvoid ? 'other' : 'arkvoid')}
            aria-pressed={isArkvoid}
            data-cursor="View"
            className="group w-full h-full text-left rounded-[28px] bg-[var(--paper)] p-6 md:p-7 border border-[var(--mist)] shadow-[0_1px_1px_rgba(10,13,24,0.04),0_12px_32px_-8px_rgba(10,13,24,0.09),inset_0_0_0_1px_rgba(255,255,255,0.9)] flex flex-col justify-between cursor-pointer transition-colors duration-300 hover:border-[var(--ultramarine)]/30 focus-visible:outline-2 focus-visible:outline-[var(--ultramarine)]"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`${card.id}-${mode}`}
                initial={reducedMotion ? { opacity: 0 } : { opacity: 0, rotateX: -8 }}
                animate={{ opacity: 1, rotateX: 0 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, rotateX: 8 }}
                transition={{ duration: reducedMotion ? 0.16 : 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col justify-between h-full gap-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`type-mono-label ${
                      isArkvoid ? 'text-[var(--ultramarine)]' : 'text-[var(--slate-soft)]'
                    }`}
                  >
                    0{idx + 1} · {isArkvoid ? 'ARKVOID' : 'OTHER WORLDS'}
                  </span>
                  <span className="inline-flex items-center gap-1.5 type-mono-label text-[var(--ink)]">
                    {isArkvoid ? (
                      <span
                        className="w-2 h-2 rounded-[2px] bg-[var(--cinnabar)]"
                        aria-hidden="true"
                      />
                    ) : null}
                    <span>
                      {card.otherTitle} → {card.arkTitle}
                    </span>
                  </span>
                </div>

                <div className="w-full">
                  <MemoryCardIllustration
                    id={card.id}
                    isArkvoid={isArkvoid}
                    reduced={reducedMotion}
                  />
                </div>

                <div>
                  <h3 className="type-h3 text-[var(--ink)]">
                    {isArkvoid ? (
                      <>
                        {card.otherTitle}{' '}
                        <span className="text-[var(--slate-soft)]">→</span>{' '}
                        <em className="type-serif-accent not-italic font-normal text-[var(--ultramarine)]">
                          {card.arkTitle}
                        </em>
                      </>
                    ) : (
                      <span className="text-[var(--slate)]">{card.otherTitle}</span>
                    )}
                  </h3>
                  <p
                    className={`mt-2.5 text-[15px] md:text-[16px] leading-[1.55] ${
                      isArkvoid ? 'text-[var(--ink)]/90' : 'text-[var(--slate)]'
                    }`}
                  >
                    {isArkvoid ? card.arkBody : card.otherBody}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </button>
        ))}
      </div>
    </section>
  );
};
