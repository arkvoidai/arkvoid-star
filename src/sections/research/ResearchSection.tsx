import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'motion/react';
import { Card, Chip, SectionHeader } from '../../components/primitives';
import { PlusMinusIcon } from '../../icons/ArkvoidIcons';
import { useReducedMotion } from '../../lib/lenis';

export interface ResearchSectionProps {
  sectionIndex?: string;
}

interface ResearchCardSpec {
  id: 'memory' | 'repeat' | 'quiet' | 'sync';
  index: string;
  title: string;
  targetClaim: string;
  howWeTest: string;
  spanClass: string;
}

const RESEARCH_CARDS: ResearchCardSpec[] = [
  {
    id: 'memory',
    index: '01',
    title: 'Memory that holds',
    targetClaim: '95%+ of remembered facts correct in controlled tests, and no invented events.',
    howWeTest: 'Fixed question sets, restarts, deliberately conflicting memories.',
    spanClass: 'lg:col-span-5',
  },
  {
    id: 'repeat',
    index: '02',
    title: 'Faster, cheaper repeat work',
    targetClaim:
      '40% lower response time in the slowest cases, 50% fewer model calls on repeat tasks.',
    howWeTest:
      'Same tasks, same world, against a strong standard setup, with no increase in safety failures.',
    spanClass: 'lg:col-span-7',
  },
  {
    id: 'quiet',
    index: '03',
    title: 'A quiet world is a cheap world',
    targetClaim:
      '70% lower cost for background characters, with no extra contradictions players notice.',
    howWeTest: '50 to 200 characters over 7 simulated days, watched by real players.',
    spanClass: 'lg:col-span-7',
  },
  {
    id: 'sync',
    index: '04',
    title: 'One world, any screen',
    targetClaim: 'One record of truth across every device we support.',
    howWeTest: 'The same action from different devices produces the same result.',
    spanClass: 'lg:col-span-5',
  },
];

const WORKING_SIGNALS = [
  'People come back on their own.',
  'The savings hold up against strong alternatives.',
  'Independent builders succeed without our hands-on help.',
];

const ARK_CURVE = [0.22, 1, 0.36, 1] as const;

const ResearchVisual: React.FC<{ id: ResearchCardSpec['id']; active: boolean; reduced: boolean }> = ({
  id,
  active,
  reduced,
}) => {
  if (id === 'memory') {
    const r = 56;
    const circ = 2 * Math.PI * r;
    const targetOffset = circ * (1 - 0.95);
    return (
      <div className="rounded-[22px] bg-[var(--porcelain)] border border-[var(--mist)] p-5 flex items-center justify-between gap-4">
        <div className="relative w-[132px] h-[132px] shrink-0 flex items-center justify-center">
          <svg viewBox="0 0 140 140" className="w-full h-full -rotate-90" aria-hidden="true">
            <circle
              cx="70"
              cy="70"
              r={r}
              fill="none"
              stroke="#E4E8F2"
              strokeWidth="12"
            />
            <motion.circle
              cx="70"
              cy="70"
              r={r}
              fill="none"
              stroke="#2A3BFF"
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={circ}
              initial={{ strokeDashoffset: reduced ? targetOffset : circ }}
              animate={{ strokeDashoffset: active || reduced ? targetOffset : circ }}
              transition={{ duration: reduced ? 0.1 : 1.05, ease: ARK_CURVE }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span
              className="text-[28px] font-semibold tracking-[-0.04em] text-[var(--ink)] tabular-nums leading-none"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              95%+
            </span>
            <span className="mt-1 type-mono-label text-[9px] text-[var(--slate)]">TARGET</span>
          </div>
        </div>

        <div className="space-y-2.5 flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[var(--ultramarine)] shrink-0" />
            <span className="text-[13px] font-medium text-[var(--ink)]">Fact accuracy</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#0A0D18] shrink-0" />
            <span className="text-[13px] font-medium text-[var(--slate)]">0 invented events</span>
          </div>
        </div>
      </div>
    );
  }

  if (id === 'repeat') {
    const pairs = [
      { label: 'Slowest response time', delta: '-40%', targetPct: 60 },
      { label: 'Model calls on repeat tasks', delta: '-50%', targetPct: 50 },
    ];
    return (
      <div className="rounded-[22px] bg-[var(--porcelain)] border border-[var(--mist)] p-5 space-y-5">
        {pairs.map((pair, idx) => (
          <div key={pair.label} className="space-y-2">
            <div className="flex items-center justify-between gap-2 text-[12.5px]">
              <span className="font-medium text-[var(--ink)]">{pair.label}</span>
              <span className="type-mono-label text-[11px] text-[var(--ultramarine)] tabular-nums">
                {pair.delta} TARGET
              </span>
            </div>
            {/* Baseline pill bar */}
            <div className="h-3 w-full rounded-full bg-[var(--paper)] border border-[var(--mist)] p-0.5">
              <div className="h-full w-full rounded-full bg-[#0A0D18]/80" />
            </div>
            {/* Shortening target pill bar */}
            <div className="h-3 w-full rounded-full bg-[var(--paper)] border border-[var(--mist)] p-0.5 overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-[#2A3BFF]"
                style={{ transformOrigin: '0% 50%' }}
                initial={{ scaleX: reduced ? pair.targetPct / 100 : 1 }}
                animate={{
                  scaleX: active || reduced ? pair.targetPct / 100 : 1,
                }}
                transition={{
                  duration: reduced ? 0.1 : 0.85,
                  delay: reduced ? 0 : idx * 0.15,
                  ease: ARK_CURVE,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (id === 'quiet') {
    const cols = 10;
    const rows = 5;
    const total = cols * rows;
    // Keep 15 dots active (30%), dim 35 dots (70%) once on view
    const activeSet = new Set([12, 13, 14, 15, 22, 23, 24, 25, 26, 32, 33, 34, 35, 16, 36]);

    return (
      <div className="rounded-[22px] bg-[var(--porcelain)] border border-[var(--mist)] p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="type-mono-label text-[10px] text-[var(--slate)]">
            SIMULATED REGION · 7 DAYS
          </span>
          <span className="type-mono-label text-[11px] text-[var(--ultramarine)] tabular-nums">
            -70% COST TARGET
          </span>
        </div>

        <svg viewBox="0 0 320 116" className="w-full h-auto block" aria-hidden="true">
          {Array.from({ length: total }).map((_, i) => {
            const c = i % cols;
            const r = Math.floor(i / cols);
            const x = 16 + c * 32;
            const y = 14 + r * 22;
            const staysActive = activeSet.has(i);

            return (
              <motion.rect
                key={i}
                x={x - 7}
                y={y - 4.5}
                width="14"
                height="9"
                rx="4.5"
                fill={staysActive ? '#2A3BFF' : '#0A0D18'}
                initial={{ opacity: reduced ? (staysActive ? 1 : 0.16) : 0.85 }}
                animate={{
                  opacity: active || reduced ? (staysActive ? 1 : 0.16) : 0.85,
                }}
                transition={{
                  duration: reduced ? 0.1 : 0.65,
                  delay: reduced ? 0 : (i % cols) * 0.035,
                  ease: ARK_CURVE,
                }}
              />
            );
          })}
        </svg>
      </div>
    );
  }

  // 04 One world, any screen: 4 device icons feeding 1 central record
  return (
    <div className="rounded-[22px] bg-[var(--porcelain)] border border-[var(--mist)] p-5">
      <svg viewBox="0 0 320 140" className="w-full h-auto block" aria-hidden="true">
        {/* Four rounded device nodes on left */}
        {[
          { y: 20, label: 'WEB' },
          { y: 52, label: 'IOS' },
          { y: 84, label: 'AND' },
          { y: 116, label: 'XR' },
        ].map((dev, idx) => (
          <g key={dev.label}>
            <rect
              x="14"
              y={dev.y - 10}
              width="48"
              height="20"
              rx="10"
              fill="#FFFFFF"
              stroke="#0A0D18"
              strokeOpacity="0.22"
              strokeWidth="1.4"
            />
            <circle cx="28" cy={dev.y} r="3" fill="#0A0D18" />
            <line
              x1="36"
              y1={dev.y}
              x2="52"
              y2={dev.y}
              stroke="#8A93A6"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Baseline path */}
            <path
              d={`M 66 ${dev.y} C 128 ${dev.y}, 152 70, 212 70`}
              fill="none"
              stroke="#E4E8F2"
              strokeWidth="2.4"
              strokeLinecap="round"
            />

            {/* Animated feeding stroke once on view */}
            <motion.path
              d={`M 66 ${dev.y} C 128 ${dev.y}, 152 70, 212 70`}
              fill="none"
              stroke="#2A3BFF"
              strokeWidth="2.6"
              strokeLinecap="round"
              initial={{ pathLength: reduced ? 1 : 0 }}
              animate={{ pathLength: active || reduced ? 1 : 0 }}
              transition={{
                duration: reduced ? 0.1 : 0.75,
                delay: reduced ? 0 : idx * 0.1,
                ease: ARK_CURVE,
              }}
            />
          </g>
        ))}

        {/* Single Record Node on right */}
        <rect
          x="216"
          y="38"
          width="88"
          height="64"
          rx="20"
          fill="#0A0D18"
        />
        <circle cx="238" cy="70" r="6" fill="#2A3BFF" />
        <line x1="252" y1="62" x2="286" y2="62" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="252" y1="74" x2="278" y2="74" stroke="#9CC4FF" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    </div>
  );
};

const ResearchBentoCard: React.FC<{ card: ResearchCardSpec }> = ({ card }) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const inView = useInView(cardRef, { once: true, amount: 0.25 });
  const [expanded, setExpanded] = useState(false);

  return (
    <div ref={cardRef} className={card.spanClass}>
      <Card
        radius="panel"
        className="h-full p-6 sm:p-8 border border-[var(--mist)] bg-[var(--paper)] flex flex-col justify-between gap-6"
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <span className="type-mono-label text-[11px] text-[var(--slate)] tabular-nums">
              {card.index}
            </span>
            <Chip tone="ultramarine">TARGET</Chip>
          </div>

          <div>
            <h3 className="type-h3 text-[var(--ink)]">{card.title}</h3>
            <p className="mt-2.5 text-[15.5px] md:text-[16.5px] leading-[1.5] text-[var(--ink)]/90">
              {card.targetClaim}
            </p>
          </div>

          <ResearchVisual id={card.id} active={inView} reduced={reducedMotion} />
        </div>

        {/* Expandable "How we test it" accordion */}
        <div className="pt-3 border-t border-[var(--mist)]">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className="w-full min-h-[44px] flex items-center justify-between gap-3 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--ultramarine)] rounded-[12px] px-1"
          >
            <span className="type-mono-label text-[11px] text-[var(--ultramarine)]">
              How we test it
            </span>
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[var(--porcelain)] text-[var(--ink)]">
              <PlusMinusIcon size={16} open={expanded} />
            </span>
          </button>

          <AnimatePresence initial={false}>
            {expanded ? (
              <motion.div
                initial={reducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                animate={reducedMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                transition={{ duration: 0.25, ease: ARK_CURVE }}
                className="overflow-hidden"
              >
                <p className="pt-2.5 pb-1 px-1 text-[14.5px] leading-[1.55] text-[var(--slate)]">
                  {card.howWeTest}
                </p>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </Card>
    </div>
  );
};

export const ResearchSection: React.FC<ResearchSectionProps> = ({ sectionIndex = '10' }) => {
  return (
    <section id="research" aria-label="Research targets" className="ark-container py-14 md:py-24">
      <div className="mb-10 md:mb-14">
        <SectionHeader
          index={sectionIndex}
          category="Research"
          lead="What we are setting out"
          italicWord="to"
          continuation="prove."
          description="These are targets. We measure each against strong baselines before we claim anything. They are not results yet."
        />
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {RESEARCH_CARDS.map((card) => (
          <ResearchBentoCard key={card.id} card={card} />
        ))}
      </div>

      {/* "We will know it is working when:" + 3 pill cards + closing line */}
      <div className="mt-10 md:mt-14 space-y-5">
        <span className="block type-mono-label text-[11px] text-[var(--slate)]">
          We will know it is working when:
        </span>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {WORKING_SIGNALS.map((signal, idx) => (
            <div
              key={signal}
              className="rounded-full bg-[var(--paper)] border border-[var(--mist)] px-6 py-4 shadow-[0_8px_24px_-14px_rgba(10,13,24,0.08)] flex items-center gap-3"
            >
              <span className="type-mono-label text-[11px] text-[var(--ultramarine)] tabular-nums shrink-0">
                0{idx + 1}
              </span>
              <span className="text-[15px] font-medium text-[var(--ink)]">{signal}</span>
            </div>
          ))}
        </div>

        <p className="pt-2 text-[16px] md:text-[17px] font-medium text-[var(--slate)]">
          We would rather show a small result that is true than a big claim that is not.
        </p>
      </div>
    </section>
  );
};
