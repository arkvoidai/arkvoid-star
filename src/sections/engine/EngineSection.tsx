import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Card, SectionHeader } from '../../components/primitives';
import { useReducedMotion } from '../../lib/lenis';

export interface EngineSectionProps {
  sectionIndex?: string;
}

interface PillarSpec {
  index: string;
  title: string;
  body: string;
  kind: 'record' | 'referee' | 'budget';
}

const PILLARS: PillarSpec[] = [
  {
    index: '01',
    title: 'The Record',
    body: 'Everything that happens is written to a permanent log: who owns what, where people are, what was promised. If it is not in the record, it did not happen.',
    kind: 'record',
  },
  {
    index: '02',
    title: 'The Referee',
    body: 'Characters suggest. The world decides. Every action is checked against the rules before it happens, so stories surprise without breaking.',
    kind: 'referee',
  },
  {
    index: '03',
    title: 'The Budget',
    body: 'People far from you follow simple routines. The ones you are talking to get full attention. That is how a whole world stays affordable.',
    kind: 'budget',
  },
];

const FLOW_NODES = [
  'Character proposes',
  'Rule Gate checks',
  'Record writes',
  'World updates',
  'Journal tells you',
];

const EngineDiagram: React.FC<{ kind: PillarSpec['kind'] }> = ({ kind }) => {
  if (kind === 'record') {
    return (
      <svg viewBox="0 0 320 220" className="w-full h-full block" aria-hidden="true">
        <rect width="320" height="220" rx="22" fill="#F4F5F8" />
        {/* Immutable vertical spine */}
        <line x1="68" y1="26" x2="68" y2="194" stroke="#2A3BFF" strokeOpacity="0.35" strokeWidth="2" />

        {[
          { y: 46, id: 'E-001', w: 174, sealed: true },
          { y: 102, id: 'E-002', w: 146, sealed: false },
          { y: 158, id: 'E-003', w: 162, sealed: false },
        ].map((row) => (
          <g key={row.id}>
            <circle
              cx="68"
              cy={row.y + 12}
              r="6"
              fill={row.sealed ? '#E5482F' : '#2A3BFF'}
            />
            <rect
              x="92"
              y={row.y - 8}
              width="196"
              height="40"
              rx="12"
              fill="#FFFFFF"
              stroke={row.sealed ? '#E5482F' : '#E4E8F2'}
              strokeOpacity={row.sealed ? 0.45 : 1}
              strokeWidth="1.4"
            />
            <line
              x1="112"
              y1={row.y + 7}
              x2={112 + row.w * 0.45}
              y2={row.y + 7}
              stroke="#0A0D18"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <line
              x1="112"
              y1={row.y + 19}
              x2={112 + row.w * 0.78}
              y2={row.y + 19}
              stroke="#8A93A6"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </g>
        ))}
      </svg>
    );
  }

  if (kind === 'referee') {
    return (
      <svg viewBox="0 0 320 220" className="w-full h-full block" aria-hidden="true">
        <rect width="320" height="220" rx="22" fill="#F4F5F8" />

        {/* Central Rule Gate */}
        <rect x="152" y="28" width="16" height="164" rx="8" fill="#0A0D18" />

        {/* Top valid proposal passes cleanly through */}
        <path
          d="M 28 74 C 76 74, 102 74, 150 74"
          fill="none"
          stroke="#2A3BFF"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M 170 74 H 286"
          fill="none"
          stroke="#2A3BFF"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="286" cy="74" r="6" fill="#2A3BFF" />
        <rect x="148" y="62" width="24" height="24" rx="7" fill="#2A3BFF" />
        <path
          d="M 155 74 L 159 78 L 166 70"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Bottom impossible proposal deflected by Rule Gate */}
        <path
          d="M 28 148 H 146"
          fill="none"
          stroke="#E5482F"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M 182 148 H 284"
          fill="none"
          stroke="#8A93A6"
          strokeOpacity="0.4"
          strokeWidth="2.2"
          strokeDasharray="4 6"
          strokeLinecap="round"
        />
        <rect x="148" y="136" width="24" height="24" rx="7" fill="#E5482F" />
        <path
          d="M 155 143 L 165 153 M 165 143 L 155 153"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // Budget: concentric attention zones
  return (
    <svg viewBox="0 0 320 220" className="w-full h-full block" aria-hidden="true">
      <rect width="320" height="220" rx="22" fill="#F4F5F8" />
      <circle
        cx="160"
        cy="110"
        r="86"
        fill="none"
        stroke="#8A93A6"
        strokeOpacity="0.35"
        strokeWidth="1.4"
        strokeDasharray="4 6"
      />
      <circle
        cx="160"
        cy="110"
        r="50"
        fill="#9CC4FF"
        fillOpacity="0.22"
        stroke="#2A3BFF"
        strokeOpacity="0.48"
        strokeWidth="1.5"
      />
      {/* Far routine nodes */}
      {[
        [62, 54],
        [258, 58],
        [48, 138],
        [266, 152],
        [104, 186],
        [222, 184],
        [156, 28],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="3.2" fill="#8A93A6" fillOpacity="0.65" />
      ))}
      {/* Inner full-attention nodes */}
      {[
        [136, 92],
        [184, 96],
        [146, 134],
        [178, 128],
      ].map(([cx, cy], i) => (
        <g key={i}>
          <line x1="160" y1="110" x2={cx} y2={cy} stroke="#2A3BFF" strokeOpacity="0.35" strokeWidth="1.2" />
          <circle cx={cx} cy={cy} r="5" fill="#2A3BFF" />
        </g>
      ))}
      {/* Center You */}
      <circle cx="160" cy="110" r="9" fill="#FFFFFF" stroke="#0A0D18" strokeWidth="2" />
      <circle cx="160" cy="110" r="3.5" fill="#E5482F" />
    </svg>
  );
};

export const EngineSection: React.FC<EngineSectionProps> = ({ sectionIndex = '08' }) => {
  const flowRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const [inView, setInView] = useState(true);
  const [activeNode, setActiveNode] = useState(0);

  useEffect(() => {
    const el = flowRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || reducedMotion) return;
    const id = window.setInterval(() => {
      setActiveNode((prev) => (prev + 1) % FLOW_NODES.length);
    }, 1050);
    return () => window.clearInterval(id);
  }, [inView, reducedMotion]);

  return (
    <section id="engine" aria-label="The Engine" className="ark-container py-14 md:py-24">
      <div className="mb-10 md:mb-14">
        <SectionHeader
          index={sectionIndex}
          category="The Engine"
          lead="A world with a record, a"
          italicWord="referee"
          continuation="and a budget."
        />
      </div>

      {/* Three tall asymmetric architectural cards (staggered heights & alignments, not a cloned flat 3-grid) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {PILLARS.map((pillar, idx) => {
          const staggerClass =
            idx === 0
              ? 'lg:col-span-4 lg:min-h-[520px]'
              : idx === 1
                ? 'lg:col-span-4 lg:mt-8 lg:min-h-[520px]'
                : 'lg:col-span-4 lg:-mt-2 lg:min-h-[520px]';

          return (
            <Card
              key={pillar.index}
              radius="panel"
              surface={idx === 1 ? 'paper' : 'paper'}
              className={`p-6 sm:p-8 border ${
                idx === 1 ? 'border-[var(--ultramarine)]/30' : 'border-[var(--mist)]'
              } flex flex-col justify-between gap-7 ${staggerClass}`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="type-mono-label text-[var(--ultramarine)] tabular-nums">
                  {pillar.index}
                </span>
                <span
                  aria-hidden="true"
                  className={`w-2 h-2 rounded-[2px] ${
                    idx === 1 ? 'bg-[var(--cinnabar)]' : 'bg-[var(--ink)]/25'
                  }`}
                />
              </div>

              <div className="w-full aspect-[16/11] rounded-[22px] overflow-hidden border border-[var(--mist)]/70">
                <EngineDiagram kind={pillar.kind} />
              </div>

              <div>
                <h3 className="type-h3 text-[var(--ink)]">{pillar.title}</h3>
                <p className="mt-3 text-[15.5px] md:text-[16px] leading-[1.55] text-[var(--slate)]">
                  {pillar.body}
                </p>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Horizontal flow diagram with traveling animated dot */}
      <div
        ref={flowRef}
        className="mt-12 md:mt-16 rounded-[28px] md:rounded-[36px] bg-[var(--paper)] border border-[var(--mist)] p-6 sm:p-8 md:p-10 shadow-[0_14px_40px_-20px_rgba(10,13,24,0.1)]"
      >
        <div className="flex items-center justify-between gap-4 mb-6">
          <span className="type-mono-label text-[11px] text-[var(--slate)]">
            TURN EXECUTION PIPELINE
          </span>
          <span className="type-mono-label text-[11px] text-[var(--ultramarine)] tabular-nums">
            STEP 0{activeNode + 1} / 05
          </span>
        </div>

        {/* Desktop horizontal flow rail */}
        <div className="hidden md:block relative pt-3 pb-2">
          <div className="relative flex items-center justify-between gap-3">
            {/* Background connecting track aligned to 5 flex-1 centers (10% to 90%) */}
            <div
              aria-hidden="true"
              className="absolute left-[10%] right-[10%] top-5 h-[2px] bg-[var(--mist)]"
            >
              {/* Animated traveling dot using GPU transform-only translateX */}
              <motion.div
                className="relative w-full h-full"
                animate={{
                  x: `${(reducedMotion ? 2 : activeNode) * 25}%`,
                }}
                transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="absolute -left-2 -top-[7px] w-4 h-4 rounded-full bg-[var(--cinnabar)] shadow-[0_0_0_5px_rgba(229,72,47,0.18)]" />
              </motion.div>
            </div>

            {FLOW_NODES.map((label, idx) => {
              const isCurrent = idx === activeNode;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => setActiveNode(idx)}
                  className="relative z-20 flex-1 flex flex-col items-center text-center group cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--ultramarine)] rounded-[16px] py-1"
                >
                  <span
                    className={`w-10 h-10 rounded-full border flex items-center justify-center type-mono-label text-[11px] transition-colors ${
                      isCurrent
                        ? 'bg-[var(--ink)] text-[var(--paper)] border-[var(--ink)]'
                        : 'bg-[var(--paper)] text-[var(--slate)] border-[var(--mist)] group-hover:border-[var(--ultramarine)]'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span
                    className={`mt-3 text-[14px] font-medium transition-colors ${
                      isCurrent ? 'text-[var(--ink)]' : 'text-[var(--slate)]'
                    }`}
                  >
                    {label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile stepped pipeline (zero horizontal overflow at 360px/390px) */}
        <ol className="md:hidden space-y-2.5">
          {FLOW_NODES.map((label, idx) => {
            const isCurrent = idx === activeNode;
            return (
              <li key={label}>
                <button
                  type="button"
                  onClick={() => setActiveNode(idx)}
                  className={`w-full min-h-[44px] px-4 py-2.5 rounded-[16px] border flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                    isCurrent
                      ? 'bg-[var(--ink)] text-[var(--paper)] border-[var(--ink)]'
                      : 'bg-[var(--porcelain)] text-[var(--ink)] border-[var(--mist)]'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`type-mono-label text-[10px] tabular-nums ${
                        isCurrent ? 'text-[var(--sky)]' : 'text-[var(--ultramarine)]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span className="text-[14px] font-medium">{label}</span>
                  </span>
                  {isCurrent ? (
                    <span
                      aria-hidden="true"
                      className="w-2.5 h-2.5 rounded-full bg-[var(--cinnabar)]"
                    />
                  ) : null}
                </button>
              </li>
            );
          })}
        </ol>

        <p className="mt-8 pt-6 border-t border-[var(--mist)] text-[16px] md:text-[18px] font-medium text-[var(--ink)]">
          If other builders can use this, it becomes a platform. First we prove it with one world.
        </p>
      </div>
    </section>
  );
};
