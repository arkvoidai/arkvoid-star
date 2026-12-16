import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import {
  Accordion,
  Card,
  Chip,
  SectionHeader,
  type AccordionItem,
} from '../../components/primitives';
import { ArrowUpRightIcon, CheckSealIcon } from '../../icons/ArkvoidIcons';
import { useReducedMotion } from '../../lib/lenis';
import { ARKVOID_BRAND } from '../../styles/tokens';

export interface InvestSectionProps {
  sectionIndex?: string;
}

const PROOF_PILLARS = [
  {
    id: 'retention',
    index: '01',
    title: 'Retention',
    detail: 'Players come back on their own and remember specific things that happened.',
    spanClass: 'lg:col-span-5',
  },
  {
    id: 'efficiency',
    index: '02',
    title: 'Efficiency',
    detail: 'Our savings hold up against strong alternatives.',
    spanClass: 'lg:col-span-4',
  },
  {
    id: 'distribution',
    index: '03',
    title: 'Distribution',
    detail: 'Independent builders succeed without our hands-on help.',
    spanClass: 'lg:col-span-3',
  },
];

const ROUND_ALLOCATION = [
  { label: 'Engineering and AI research', pct: 38, highlight: true },
  { label: '3D and headset work', pct: 15, highlight: false },
  { label: 'Operations', pct: 13, highlight: false },
  { label: 'Reserve', pct: 10, highlight: false },
  { label: 'Cloud and model costs', pct: 8, highlight: false },
  { label: 'Design and user research', pct: 6, highlight: false },
  { label: 'Test devices', pct: 5, highlight: false },
  { label: 'Safety, security and legal', pct: 5, highlight: false },
];

const RISK_ITEMS: AccordionItem[] = [
  {
    id: 'risk-retention',
    meta: '01 / RETENTION',
    question: 'People may not return after the novelty fades',
    answer:
      'If players finish the opening week and do not come back on their own, nothing else matters. We test repeat unprompted return early in small cohorts before expanding scope.',
  },
  {
    id: 'risk-cost',
    meta: '02 / UNIT COST',
    question: 'Running the world may cost more as it grows',
    answer:
      'Persistent simulation could exceed our target routine-character budget when hundreds of actors share one timeline. We measure cost per active player-day against strong baselines.',
  },
  {
    id: 'risk-builders',
    meta: '03 / ADOPTION',
    question: 'Others may prefer to build their own',
    answer:
      'Studios and builders might choose bespoke stacks over our engine. That is why we run an early outside-builder trial before positioning Arkvoid as an ecosystem.',
  },
  {
    id: 'risk-rules',
    meta: '04 / REGULATION',
    question:
      'Rules around online games and digital items vary and change, so we take legal advice before any money-linked feature.',
    answer:
      'We keep money-linked items out of scope today and take qualified counsel across jurisdictions before introducing any commercial item mechanics.',
  },
];

const BRIEFING_MAILTO = `mailto:${ARKVOID_BRAND.email}?subject=${encodeURIComponent(
  'Arkvoid — Briefing request',
)}&body=${encodeURIComponent(
  'Hi Manish,\n\nI would like to request the Arkvoid briefing.\n\nFirm / Background:\nFocus:\n',
)}`;

export const InvestSection: React.FC<InvestSectionProps> = ({ sectionIndex = '13' }) => {
  const allocationRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const inView = useInView(allocationRef, { once: true, amount: 0.2 });

  return (
    <section id="invest" aria-label="Invest" className="ark-container py-14 md:py-24">
      <div className="mb-10 md:mb-14">
        <SectionHeader
          index={sectionIndex}
          category="Invest"
          lead="We are building the"
          italicWord="proof"
          continuation="first."
          description="We are preparing a small first round to build the world and test it with real people. We want to hear from investors who prefer evidence before scale."
        />
      </div>

      {/* Three proof cards (asymmetric 5 / 4 / 3 grid) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-6 items-stretch">
        {PROOF_PILLARS.map((pillar) => (
          <div key={pillar.id} className={pillar.spanClass}>
            <Card
              radius="card"
              className="h-full p-6 sm:p-7 border border-[var(--mist)] bg-[var(--paper)] flex flex-col justify-between gap-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="type-mono-label text-[11px] text-[var(--ultramarine)] tabular-nums">
                  {pillar.index}
                </span>
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[var(--porcelain)] text-[var(--ink)]">
                  <CheckSealIcon size={15} />
                </span>
              </div>

              <div>
                <h3 className="type-h3 text-[var(--ink)]">{pillar.title}</h3>
                <p className="mt-2.5 text-[15.5px] leading-[1.55] text-[var(--slate)]">
                  {pillar.detail}
                </p>
              </div>
            </Card>
          </div>
        ))}
      </div>

      {/* What the round pays for + Risks & Briefing CTA in asymmetric 12-col band */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Animated horizontal pill bars */}
        <div ref={allocationRef} className="lg:col-span-7">
          <Card
            radius="panel"
            className="h-full p-7 sm:p-9 border border-[var(--mist)] bg-[var(--paper)] flex flex-col justify-between gap-7"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div>
                  <span className="type-mono-label text-[11px] text-[var(--ultramarine)]">
                    USE OF FUNDS · PLAN
                  </span>
                  <h3 className="mt-1.5 type-h3 text-[var(--ink)]">What the round pays for</h3>
                </div>
                <Chip tone="neutral">PLANNED ALLOCATION</Chip>
              </div>

              <div className="space-y-4">
                {ROUND_ALLOCATION.map((row, idx) => (
                  <div key={row.label} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-3 text-[14px]">
                      <span className="font-medium text-[var(--ink)]">{row.label}</span>
                      <span
                        className={`type-mono-label text-[12px] tabular-nums shrink-0 ${
                          row.highlight ? 'text-[var(--ultramarine)]' : 'text-[var(--ink)]'
                        }`}
                      >
                        {row.pct}%
                      </span>
                    </div>

                    <div className="h-3.5 w-full rounded-full bg-[var(--porcelain)] border border-[var(--mist)] p-0.5 overflow-hidden">
                      <motion.div
                        className={`h-full rounded-full ${
                          row.highlight ? 'bg-[var(--ultramarine)]' : 'bg-[var(--ink)]'
                        }`}
                        style={{
                          width: `${Math.max(12, Math.round((row.pct / 38) * 100))}%`,
                          transformOrigin: '0% 50%',
                        }}
                        initial={{ scaleX: reducedMotion ? 1 : 0 }}
                        animate={{ scaleX: inView || reducedMotion ? 1 : 0 }}
                        transition={{
                          duration: reducedMotion ? 0.1 : 0.72,
                          delay: reducedMotion ? 0 : idx * 0.055,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <p className="pt-5 border-t border-[var(--mist)] text-[14.5px] leading-[1.55] text-[var(--slate)]">
              A small team, a small world, and clear tests. No custom hardware. No new foundation
              model. No global rendering network.
            </p>
          </Card>
        </div>

        {/* Right: Risks accordion + Request the briefing */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <Card
            radius="panel"
            className="p-7 sm:p-8 border border-[var(--mist)] bg-[var(--paper)] flex-1 flex flex-col justify-between gap-6"
          >
            <div>
              <span className="type-mono-label text-[11px] text-[var(--cinnabar)]">
                HONEST RISKS
              </span>
              <h3 className="mt-1.5 mb-5 type-h3 text-[var(--ink)]">
                What could go wrong, in plain words
              </h3>

              <Accordion items={RISK_ITEMS} defaultOpenId="risk-retention" />
            </div>

            <p className="text-[14.5px] font-medium text-[var(--slate)]">
              We will measure each, and say so if one fails.
            </p>
          </Card>

          <Card
            radius="panel"
            surface="night"
            className="p-7 sm:p-8 text-white flex flex-col justify-between gap-5"
          >
            <div>
              <span className="type-mono-label text-[10.5px] text-[var(--sky)]">
                DIRECT CONVERSATION
              </span>
              <h3 className="mt-2 type-h3 text-white">Request the briefing</h3>
              <p className="mt-2 text-[14.5px] leading-[1.5] text-white/75">
                Round size and terms are shared in conversation.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <a
                href={BRIEFING_MAILTO}
                className="group inline-flex items-center justify-center gap-3.5 rounded-full min-h-[54px] px-7 py-3 bg-[var(--paper)] text-[var(--ink)] text-[16px] font-medium hover:bg-[var(--sky)] transition-colors focus-visible:outline-2 focus-visible:outline-white"
              >
                <span>Request the briefing</span>
                <span
                  aria-hidden="true"
                  className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--porcelain)] text-[var(--ink)]"
                >
                  <ArrowUpRightIcon size={15} />
                </span>
              </a>
              <span className="type-mono-label text-[10.5px] text-white/60">
                {ARKVOID_BRAND.email}
              </span>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};
