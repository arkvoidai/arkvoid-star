import React from 'react';
import { Card, Counter, SectionHeader } from '../../components/primitives';
import { ArrowUpRightIcon } from '../../icons/ArkvoidIcons';

export interface WhyNowSectionProps {
  sectionIndex?: string;
}

interface StatSource {
  label: string;
  href: string;
}

interface WhyNowStat {
  id: string;
  index: string;
  eyebrow: string;
  value: number;
  decimals: number;
  prefix?: string;
  suffix?: string;
  description: string;
  sources: StatSource[];
  spanClass: string;
  cardTone: 'paper' | 'porcelain';
}

const WHY_NOW_STATS: WhyNowStat[] = [
  {
    id: 'games-revenue',
    index: '01',
    eyebrow: 'AUDIENCE SCALE',
    value: 201.6,
    decimals: 1,
    prefix: '$',
    suffix: 'B',
    description: 'Global games revenue in 2025.',
    sources: [
      {
        label: 'Newzoo',
        href: 'https://newzoo.com/resources/blog/global-games-market-revenue-2025',
      },
    ],
    spanClass: 'lg:col-span-5',
    cardTone: 'paper',
  },
  {
    id: 'device-shipments',
    index: '02',
    eyebrow: 'NEW SURFACES',
    value: 35.3,
    decimals: 1,
    suffix: '%',
    description: 'Year-over-year growth in combined headset and smart-glasses shipments, Q2 2026.',
    sources: [
      {
        label: 'IDC',
        href: 'https://www.idc.com/promo/arvr',
      },
    ],
    spanClass: 'lg:col-span-3',
    cardTone: 'porcelain',
  },
  {
    id: 'ai-3d-worlds',
    index: '03',
    eyebrow: 'EMBODIED AGENTS',
    value: 3,
    decimals: 0,
    suffix: 'D',
    description:
      'AI agents can follow instructions and act in virtual 3D worlds, and new models can generate them.',
    sources: [
      {
        label: 'Google DeepMind SIMA 2',
        href: 'https://deepmind.google/discover/blog/sima-a-generalist-ai-agent-for-3d-virtual-environments/',
      },
      {
        label: 'Genie 3',
        href: 'https://deepmind.google/models/genie/',
      },
      {
        label: 'World Labs Marble',
        href: 'https://www.worldlabs.ai/',
      },
    ],
    spanClass: 'lg:col-span-4',
    cardTone: 'paper',
  },
];

export const WhyNowSection: React.FC<WhyNowSectionProps> = ({ sectionIndex = '12' }) => {
  return (
    <section id="why-now" aria-label="Why now" className="ark-container py-14 md:py-24">
      <div className="mb-10 md:mb-14">
        <SectionHeader
          index={sectionIndex}
          category="Why now"
          lead="The pieces are"
          italicWord="arriving."
          description="Games are huge, new devices are growing, and AI can now act inside 3D worlds. What is still missing is a world that stays true over days and weeks. That is the part we are building."
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-6 items-stretch">
        {WHY_NOW_STATS.map((stat) => (
          <div key={stat.id} className={stat.spanClass}>
            <Card
              radius="panel"
              surface={stat.cardTone}
              className={`h-full p-7 sm:p-8 border border-[var(--mist)] flex flex-col justify-between gap-8 ${
                stat.cardTone === 'porcelain' ? 'bg-[var(--porcelain)]' : 'bg-[var(--paper)]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="type-mono-label text-[11px] text-[var(--slate)] tabular-nums">
                    {stat.index} · {stat.eyebrow}
                  </span>
                  <span className="type-mono-label text-[10px] text-[var(--slate-soft)]">
                    CONTEXT
                  </span>
                </div>

                <div
                  className="mt-5 text-[48px] sm:text-[56px] xl:text-[62px] font-semibold leading-none tracking-[-0.045em] text-[var(--ink)]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  <Counter
                    value={stat.value}
                    decimals={stat.decimals}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                  />
                </div>

                <p className="mt-4 text-[16px] leading-[1.55] text-[var(--slate)]">
                  {stat.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[var(--mist)] flex flex-wrap items-center gap-2">
                {stat.sources.map((src) => (
                  <a
                    key={src.label}
                    href={src.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-full bg-[var(--porcelain)] border border-[var(--mist)] text-[12px] font-medium text-[var(--ink)] hover:border-[var(--ultramarine)]/40 hover:text-[var(--ultramarine)] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--ultramarine)]"
                  >
                    <span>{src.label}</span>
                    <ArrowUpRightIcon size={13} />
                  </a>
                ))}
              </div>
            </Card>
          </div>
        ))}
      </div>

      <p className="mt-6 text-[13.5px] text-[var(--slate)]">
        These figures are context, not the size of our own market.
      </p>
    </section>
  );
};
