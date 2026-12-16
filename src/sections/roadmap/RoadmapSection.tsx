import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Card, Chip, SectionHeader } from '../../components/primitives';
import { CheckSealIcon, CompassNodeIcon } from '../../icons/ArkvoidIcons';
import { useReducedMotion } from '../../lib/lenis';

export interface RoadmapSectionProps {
  sectionIndex?: string;
}

type MilestoneStatus = 'current' | 'target' | 'exploring';

interface RoadmapMilestone {
  id: string;
  step: string;
  windowLabel: string;
  title: string;
  status: MilestoneStatus;
  badgeLabel: string;
  gateRule: string;
}

const MILESTONES: RoadmapMilestone[] = [
  {
    id: 'm1',
    step: '01',
    windowLabel: 'Oct 2026 to Jan 2027',
    title: 'One sect, five characters, the Record and Rule Gate working.',
    status: 'current',
    badgeLabel: 'IN BUILD · Building now',
    gateRule: 'Gate: five autonomous days complete with zero unrecorded state mutations.',
  },
  {
    id: 'm2',
    step: '02',
    windowLabel: 'Jan to Apr 2027',
    title: 'Memory and cost tests against strong baselines.',
    status: 'target',
    badgeLabel: 'TARGET',
    gateRule: 'Gate: 95%+ factual recall and cost reduction verified on repeatable benchmarks.',
  },
  {
    id: 'm3',
    step: '03',
    windowLabel: 'Apr to Jul 2027',
    title: 'Private browser and phone alpha for the waitlist.',
    status: 'target',
    badgeLabel: 'TARGET',
    gateRule: 'Gate: multi-week player retention on browser and phone without manual resets.',
  },
  {
    id: 'm4',
    step: '04',
    windowLabel: 'Jul to Oct 2027',
    title: 'Engine write-up and first outside builder trial.',
    status: 'target',
    badgeLabel: 'TARGET',
    gateRule: 'Gate: external builders ship a rule-checked scene using only published docs.',
  },
  {
    id: 'm5',
    step: '05',
    windowLabel: 'Late 2027',
    title: 'One scene tested on an existing headset.',
    status: 'exploring',
    badgeLabel: 'EXPLORING',
    gateRule: 'Gate: determine if spatial rendering adds genuine depth over browser and phone.',
  },
];

// Desktop curved timeline coordinates inside viewBox="0 0 1100 180"
const DESKTOP_POINTS = [
  { x: 110, y: 112 },
  { x: 330, y: 66 },
  { x: 550, y: 116 },
  { x: 770, y: 68 },
  { x: 990, y: 102 },
];

const DESKTOP_PATH_D =
  'M 36 124 C 68 124, 84 112, 110 112 C 192 112, 248 66, 330 66 C 412 66, 468 116, 550 116 C 632 116, 688 68, 770 68 C 852 68, 908 102, 990 102 L 1064 102';

export const RoadmapSection: React.FC<RoadmapSectionProps> = ({ sectionIndex = '11' }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();
  const [inView, setInView] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrubOverride, setScrubOverride] = useState<number | null>(null);

  // Scroll-linked progress across the section for path drawing
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.8', 'end 0.55'],
  });

  const scrollPathLength = useTransform(scrollYProgress, [0, 1], [0.08, 1]);

  // Observe section visibility so off-screen pulse pauses cleanly
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setInView(entry.isIntersecting);
        }
      },
      { rootMargin: '120px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const activeMilestone = MILESTONES[activeIndex];
  const shouldPulse = inView && !reducedMotion;

  const handleSelectNode = (idx: number) => {
    setActiveIndex(idx);
    setScrubOverride((idx + 1) / MILESTONES.length);
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setActiveIndex(val);
    setScrubOverride((val + 1) / MILESTONES.length);
  };

  return (
    <section
      ref={sectionRef}
      id="roadmap"
      aria-label="Roadmap"
      className="ark-container py-14 md:py-24"
    >
      <div className="mb-10 md:mb-14">
        <SectionHeader
          index={sectionIndex}
          category="Roadmap"
          lead="Each step opens only when the last one is"
          italicWord="proven."
          description="These windows are plans, not promises. We move on evidence, not dates. Windows count from October 2026."
        />
      </div>

      {/* DESKTOP: Horizontal scrubbable timeline with scroll-drawn SVG curve */}
      <div className="hidden lg:block">
        <Card
          radius="panel"
          className="p-8 xl:p-10 border border-[var(--mist)] bg-[var(--paper)] space-y-6"
        >
          {/* Top bar: origin completed marker + interactive window scrubber */}
          <div className="flex items-center justify-between gap-6 pb-4 border-b border-[var(--mist)]">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[var(--ink)] text-white">
                <CheckSealIcon size={16} />
              </span>
              <div>
                <span className="block type-mono-label text-[10px] text-[var(--slate)]">
                  FOUNDATION COMPLETE
                </span>
                <span className="text-[14px] font-medium text-[var(--ink)]">
                  World, record &amp; rule gate architecture specified
                </span>
              </div>
            </div>

            <div className="flex items-center gap-4 min-w-[300px]">
              <label
                htmlFor="roadmap-scrub"
                className="type-mono-label text-[10px] text-[var(--slate)] shrink-0"
              >
                SCRUB WINDOWS
              </label>
              <input
                id="roadmap-scrub"
                type="range"
                min={0}
                max={MILESTONES.length - 1}
                step={1}
                value={activeIndex}
                onChange={handleSliderChange}
                aria-label="Scrub roadmap windows"
                className="w-full accent-[var(--ultramarine)] cursor-pointer h-6"
              />
              <span className="type-mono-label text-[11px] text-[var(--ultramarine)] tabular-nums shrink-0">
                0{activeIndex + 1}/0{MILESTONES.length}
              </span>
            </div>
          </div>

          {/* SVG horizontal scroll-drawn path + interactive nodes */}
          <div className="relative pt-2">
            <svg
              viewBox="0 0 1100 180"
              className="w-full h-[180px] overflow-visible block"
              aria-hidden="true"
            >
              {/* Baseline pale track */}
              <path
                d={DESKTOP_PATH_D}
                fill="none"
                stroke="#E4E8F2"
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* Scroll-drawn or scrubbed ultramarine path */}
              <motion.path
                d={DESKTOP_PATH_D}
                fill="none"
                stroke="#2A3BFF"
                strokeWidth="3.2"
                strokeLinecap="round"
                style={
                  reducedMotion
                    ? { pathLength: 1 }
                    : scrubOverride !== null
                      ? undefined
                      : { pathLength: scrollPathLength }
                }
                animate={
                  scrubOverride !== null && !reducedMotion
                    ? { pathLength: scrubOverride }
                    : undefined
                }
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              />

              {/* Completed Foundation Origin Anchor */}
              <g>
                <circle cx="36" cy="124" r="9" fill="#0A0D18" />
                <path
                  d="M 32.5 124 L 35 126.5 L 40 121.5"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>

              {/* 5 Milestone Nodes */}
              {MILESTONES.map((m, idx) => {
                const pt = DESKTOP_POINTS[idx];
                const isSelected = idx === activeIndex;
                const isPast = idx < activeIndex;
                const isCurrent = m.status === 'current';
                const isExploring = m.status === 'exploring';

                return (
                  <g key={m.id}>
                    {/* Softly pulsing outer ring for the current node */}
                    {isCurrent ? (
                      <motion.circle
                        cx={pt.x}
                        cy={pt.y}
                        r="22"
                        fill="none"
                        stroke="#2A3BFF"
                        strokeWidth="1.8"
                        style={{ transformOrigin: `${pt.x}px ${pt.y}px` }}
                        animate={
                          shouldPulse
                            ? { scale: [0.85, 1.32, 0.85], opacity: [0.65, 0, 0.65] }
                            : { scale: 1, opacity: 0.3 }
                        }
                        transition={
                          shouldPulse
                            ? { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }
                            : { duration: 0.1 }
                        }
                      />
                    ) : null}

                    {/* Active selection halo */}
                    {isSelected ? (
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r="20"
                        fill="none"
                        stroke="#2A3BFF"
                        strokeOpacity="0.24"
                        strokeWidth="2"
                      />
                    ) : null}

                    {/* Node circle: Distinct Current / Completed-Scrubbed / Target / Exploring */}
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r="13"
                      fill={
                        isCurrent
                          ? '#2A3BFF'
                          : isPast
                            ? '#0A0D18'
                            : '#FFFFFF'
                      }
                      stroke={
                        isCurrent
                          ? '#2A3BFF'
                          : isExploring
                            ? '#7A5CFF'
                            : '#0A0D18'
                      }
                      strokeWidth={isSelected ? '2.8' : '2'}
                      strokeDasharray={isExploring ? '4 3' : undefined}
                    />

                    {/* Inner glyph */}
                    {isCurrent ? (
                      <circle cx={pt.x} cy={pt.y} r="4.5" fill="#FFFFFF" />
                    ) : isPast ? (
                      <path
                        d={`M ${pt.x - 4} ${pt.y} L ${pt.x - 1} ${pt.y + 3} L ${pt.x + 4.5} ${pt.y - 3}`}
                        fill="none"
                        stroke="#FFFFFF"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    ) : (
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r="3.5"
                        fill={isExploring ? '#7A5CFF' : isSelected ? '#2A3BFF' : '#8A93A6'}
                      />
                    )}

                    {/* Step numeral label */}
                    <text
                      x={pt.x}
                      y={pt.y - 26}
                      textAnchor="middle"
                      fill={isSelected || isCurrent ? '#2A3BFF' : '#6B7385'}
                      fontSize="11"
                      fontFamily="var(--font-mono)"
                      letterSpacing="0.08em"
                    >
                      {m.step}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* 5 Columns of interactive Milestone cards beneath the SVG curve */}
            <div className="mt-4 grid grid-cols-5 gap-4">
              {MILESTONES.map((m, idx) => {
                const isSelected = idx === activeIndex;
                const isCurrent = m.status === 'current';
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => handleSelectNode(idx)}
                    aria-pressed={isSelected}
                    className={`text-left rounded-[24px] p-4 border transition-colors min-h-[168px] flex flex-col justify-between cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--ultramarine)] ${
                      isSelected
                        ? 'bg-[var(--porcelain)] border-[var(--ultramarine)]/50 shadow-[0_14px_30px_-18px_rgba(42,59,255,0.28)]'
                        : 'bg-[var(--paper)] border-[var(--mist)] hover:border-[var(--ink)]/25'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span className="type-mono-label text-[10px] text-[var(--slate)] tabular-nums">
                          {m.step}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 type-mono-label text-[9.5px] ${
                            isCurrent
                              ? 'bg-[var(--ultramarine)] text-white'
                              : m.status === 'exploring'
                                ? 'bg-[var(--violet)]/12 text-[var(--violet)]'
                                : 'bg-[var(--porcelain)] text-[var(--ink)]'
                          }`}
                        >
                          {isCurrent ? 'Building now' : m.badgeLabel}
                        </span>
                      </div>

                      <div className="type-mono-label text-[10.5px] text-[var(--ultramarine)]">
                        {m.windowLabel}
                      </div>
                      <p className="mt-2 text-[14.5px] leading-[1.45] font-medium text-[var(--ink)]">
                        {m.title}
                      </p>
                    </div>

                    <div className="pt-3 flex items-center justify-between text-[11px] text-[var(--slate)]">
                      <span>{isCurrent ? 'Active milestone' : 'Evidence gated'}</span>
                      <span className="type-mono-label text-[var(--ultramarine)]">
                        {isSelected ? 'OPEN' : 'VIEW'}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Window Evidence Gate Detail Strip */}
          <div className="rounded-[24px] bg-[var(--porcelain)] border border-[var(--mist)] px-6 py-4 flex items-center justify-between gap-6">
            <div className="flex items-center gap-3.5 min-w-0">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[var(--paper)] border border-[var(--mist)] text-[var(--ultramarine)] shrink-0">
                <CompassNodeIcon size={18} />
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-2.5">
                  <span className="type-mono-label text-[10.5px] text-[var(--ultramarine)]">
                    {activeMilestone.windowLabel}
                  </span>
                  <span className="type-mono-label text-[10px] text-[var(--slate)]">
                    · {activeMilestone.badgeLabel}
                  </span>
                </div>
                <p className="text-[14.5px] font-medium text-[var(--ink)] truncate">
                  {activeMilestone.gateRule}
                </p>
              </div>
            </div>

            <Chip tone={activeMilestone.status === 'current' ? 'cinnabar' : 'neutral'}>
              {activeMilestone.status === 'current' ? 'IN BUILD' : activeMilestone.badgeLabel}
            </Chip>
          </div>
        </Card>
      </div>

      {/* MOBILE / TABLET (< 1024px): Vertical spine drawn on scroll */}
      <div className="lg:hidden relative pl-10 sm:pl-12">
        {/* Vertical Spine SVG */}
        <svg
          viewBox="0 0 24 800"
          preserveAspectRatio="none"
          className="absolute left-2.5 sm:left-3.5 top-3 bottom-6 w-4 h-[calc(100%-36px)] pointer-events-none"
          aria-hidden="true"
        >
          <line
            x1="12"
            y1="0"
            x2="12"
            y2="800"
            stroke="#E4E8F2"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <motion.line
            x1="12"
            y1="0"
            x2="12"
            y2="800"
            stroke="#2A3BFF"
            strokeWidth="3.2"
            strokeLinecap="round"
            style={reducedMotion ? { pathLength: 1 } : { pathLength: scrollPathLength }}
          />
        </svg>

        <div className="space-y-4">
          {/* Completed origin pill */}
          <div className="relative">
            <span
              className="absolute -left-[33px] sm:-left-[37px] top-3.5 w-6 h-6 rounded-full bg-[var(--ink)] text-white flex items-center justify-center shadow-sm"
              aria-hidden="true"
            >
              <CheckSealIcon size={13} />
            </span>
            <div className="rounded-[20px] bg-[var(--paper)] border border-[var(--mist)] px-4 py-3 flex flex-wrap items-center justify-between gap-2">
              <span className="text-[13.5px] font-medium text-[var(--ink)]">
                Architecture &amp; rule spec complete
              </span>
              <Chip tone="neutral">DONE</Chip>
            </div>
          </div>

          {MILESTONES.map((m, idx) => {
            const isSelected = idx === activeIndex;
            const isCurrent = m.status === 'current';
            const isExploring = m.status === 'exploring';

            return (
              <div key={m.id} className="relative">
                {/* Node marker on vertical spine */}
                <span
                  className="absolute -left-[35px] sm:-left-[39px] top-6 w-7 h-7 flex items-center justify-center"
                  aria-hidden="true"
                >
                  {isCurrent && shouldPulse ? (
                    <motion.span
                      className="absolute inset-0 rounded-full border-2 border-[var(--ultramarine)]"
                      animate={{ scale: [0.85, 1.45, 0.85], opacity: [0.7, 0, 0.7] }}
                      transition={{ duration: 2.3, repeat: Infinity, ease: 'easeInOut' }}
                    />
                  ) : null}
                  <span
                    className={`relative w-5 h-5 rounded-full flex items-center justify-center border-2 ${
                      isCurrent
                        ? 'bg-[var(--ultramarine)] border-[var(--ultramarine)]'
                        : isExploring
                          ? 'bg-[var(--paper)] border-[var(--violet)] border-dashed'
                          : 'bg-[var(--paper)] border-[var(--ink)]'
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        isCurrent
                          ? 'bg-white'
                          : isExploring
                            ? 'bg-[var(--violet)]'
                            : 'bg-[var(--slate)]'
                      }`}
                    />
                  </span>
                </span>

                <button
                  type="button"
                  onClick={() => handleSelectNode(idx)}
                  aria-expanded={isSelected}
                  className={`w-full text-left rounded-[28px] p-5 border transition-colors cursor-pointer min-h-[44px] focus-visible:outline-2 focus-visible:outline-[var(--ultramarine)] ${
                    isSelected
                      ? 'bg-[var(--paper)] border-[var(--ultramarine)]/50 shadow-[0_12px_28px_-16px_rgba(42,59,255,0.22)]'
                      : 'bg-[var(--paper)] border-[var(--mist)]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="type-mono-label text-[10.5px] text-[var(--ultramarine)]">
                      {m.step} · {m.windowLabel}
                    </span>
                    <Chip
                      tone={isCurrent ? 'ultramarine' : 'neutral'}
                      className={
                        isExploring
                          ? '!text-[var(--violet)] !border-[var(--violet)]/30 !bg-[var(--violet)]/8'
                          : ''
                      }
                    >
                      {isCurrent ? 'Building now' : m.badgeLabel}
                    </Chip>
                  </div>

                  <h3 className="mt-2.5 text-[16px] leading-[1.45] font-medium text-[var(--ink)]">
                    {m.title}
                  </h3>

                  {isSelected ? (
                    <p className="mt-3 pt-3 border-t border-[var(--mist)] text-[13.5px] leading-[1.5] text-[var(--slate)]">
                      {m.gateRule}
                    </p>
                  ) : null}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
