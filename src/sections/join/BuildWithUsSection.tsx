import React from 'react';
import { Card, Chip, SectionHeader } from '../../components/primitives';
import { ArrowUpRightIcon } from '../../icons/ArkvoidIcons';
import { ARKVOID_BRAND } from '../../styles/tokens';

export interface BuildWithUsSectionProps {
  sectionIndex?: string;
}

interface RoleCardSpec {
  id: string;
  index: string;
  title: string;
  focus: string;
  spanClass: string;
}

const ROLE_CARDS: RoleCardSpec[] = [
  {
    id: 'graphics',
    index: '01',
    title: 'Real-time graphics engineer (WebGL / Unity)',
    focus: 'Browser-first misty worlds, light atmospheric rendering, and smooth 60fps scenes.',
    spanClass: 'md:col-span-7',
  },
  {
    id: 'ai-systems',
    index: '02',
    title: 'AI agent-systems engineer',
    focus: 'Rule-checked proposals, permanent event memory, and low-cost background routines.',
    spanClass: 'md:col-span-5',
  },
  {
    id: 'narrative',
    index: '03',
    title: 'Narrative and world designer',
    focus: 'Xianxia realm rules, sect politics, character voices, and consequential social loops.',
    spanClass: 'md:col-span-5',
  },
  {
    id: 'community',
    index: '04',
    title: 'Community and growth lead',
    focus: 'Early playtest cohorts, honest progress logs, and independent builder circles.',
    spanClass: 'md:col-span-7',
  },
];

export const BuildWithUsSection: React.FC<BuildWithUsSectionProps> = ({ sectionIndex = '15' }) => {
  return (
    <section id="build-with-us" aria-label="Build with us" className="ark-container py-14 md:py-24">
      <div className="mb-10 md:mb-14">
        <SectionHeader
          index={sectionIndex}
          category="Build with us"
          lead="Looking for"
          italicWord="co-builders."
          description="Solo-founded today. The right people can be co-founders."
        />
      </div>

      {/* 2x2 Asymmetric Role Bento Grid (7+5 / 5+7) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6 items-stretch">
        {ROLE_CARDS.map((role) => {
          const mailHref = `mailto:${ARKVOID_BRAND.email}?subject=${encodeURIComponent(
            `Arkvoid Co-builder — ${role.title}`,
          )}&body=${encodeURIComponent(
            `Hi Manish,\n\nI saw the ${role.title} note on arkvoid.com.\n\nLinks / past work:\n`,
          )}`;

          return (
            <div key={role.id} className={role.spanClass}>
              <a
                href={mailHref}
                className="group block h-full rounded-[28px] md:rounded-[36px] focus-visible:outline-2 focus-visible:outline-[var(--ultramarine)]"
              >
                <Card
                  radius="card"
                  className="h-full p-7 sm:p-8 border border-[var(--mist)] bg-[var(--paper)] flex flex-col justify-between gap-7 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 group-hover:border-[var(--ultramarine)]/40"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="type-mono-label text-[11px] text-[var(--slate)] tabular-nums">
                      ROLE {role.index}
                    </span>
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[var(--porcelain)] border border-[var(--mist)] text-[var(--ink)] group-hover:bg-[var(--ultramarine)] group-hover:border-[var(--ultramarine)] group-hover:text-white transition-colors">
                      <ArrowUpRightIcon size={16} />
                    </span>
                  </div>

                  <div>
                    <h3 className="type-h3 text-[var(--ink)] group-hover:text-[var(--ultramarine)] transition-colors">
                      {role.title}
                    </h3>
                    <p className="mt-2.5 text-[15.5px] leading-[1.55] text-[var(--slate)]">
                      {role.focus}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[var(--mist)] flex items-center justify-between gap-3">
                    <span className="type-mono-label text-[10.5px] text-[var(--ultramarine)]">
                      WRITE DIRECTLY
                    </span>
                    <Chip tone="neutral">CO-FOUNDER PATH OPEN</Chip>
                  </div>
                </Card>
              </a>
            </div>
          );
        })}
      </div>

      <p className="mt-6 text-[15px] font-medium text-[var(--slate)]">
        Solo-founded today. The right people can be co-founders.
      </p>
    </section>
  );
};
