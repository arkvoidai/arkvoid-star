import React from 'react';
import { Art } from '../../art/Art';
import { Card, Chip, SectionHeader } from '../../components/primitives';
import { ArrowUpRightIcon, SealStampIcon } from '../../icons/ArkvoidIcons';
import { ARKVOID_BRAND } from '../../styles/tokens';

export interface FounderSectionProps {
  sectionIndex?: string;
}

export const FounderSection: React.FC<FounderSectionProps> = ({ sectionIndex = '14' }) => {
  return (
    <section id="founder" aria-label="Founder" className="ark-container py-14 md:py-24">
      <div className="mb-10 md:mb-14">
        <SectionHeader
          index={sectionIndex}
          category="Founder"
          lead="Built by one person, open to"
          italicWord="more."
        />
      </div>

      <Card
        radius="panel"
        className="p-6 sm:p-9 lg:p-12 border border-[var(--mist)] bg-[var(--paper)]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Portrait slot with tasteful aurora wash + MT monogram */}
          <div className="lg:col-span-5">
            <div
              className="relative rounded-[28px] md:rounded-[34px] overflow-hidden border border-[var(--mist)] bg-[var(--porcelain)]"
              style={{
                background:
                  'radial-gradient(88% 72% at 24% 18%, rgba(156,196,255,0.48) 0%, rgba(122,92,255,0.18) 46%, rgba(42,59,255,0.08) 76%, #F4F5F8 100%)',
              }}
            >
              <Art id="founder" className="w-full" />

              {/* Tasteful MT monogram seal badge overlaid cleanly */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-4 left-4 flex items-center gap-2.5 rounded-full bg-[var(--paper)]/92 border border-[var(--mist)] px-3.5 py-2 shadow-sm"
              >
                <span
                  className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--ink)] text-white text-[12px] font-semibold tracking-[-0.02em]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  MT
                </span>
                <span className="type-mono-label text-[10px] text-[var(--slate)]">
                  ARKVOID INC.
                </span>
              </div>
            </div>
          </div>

          {/* Quote and identity */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <Chip tone="ultramarine" sealMark>
                  SOLO-FOUNDED
                </Chip>
                <span className="type-mono-label text-[11px] text-[var(--slate)]">
                  SAN FRANCISCO · IN BUILD
                </span>
              </div>

              <blockquote
                className="text-[22px] sm:text-[26px] lg:text-[29px] leading-[1.35] tracking-[-0.025em] text-[var(--ink)] font-normal"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                &ldquo;I grew up inside stories about people climbing toward something bigger than
                themselves. I wanted to walk into those worlds and be remembered by them. Arkvoid
                is how I am trying to build one, slowly, in the open, with proof at each
                step.&rdquo;
              </blockquote>
            </div>

            <div className="pt-6 border-t border-[var(--mist)] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[var(--porcelain)] border border-[var(--mist)] text-[var(--cinnabar)]">
                  <SealStampIcon size={18} />
                </span>
                <div>
                  <div className="text-[17px] font-semibold tracking-[-0.01em] text-[var(--ink)]">
                    {ARKVOID_BRAND.founder}
                  </div>
                  <div className="text-[14px] text-[var(--slate)]">
                    Founder, {ARKVOID_BRAND.legalEntity}
                  </div>
                </div>
              </div>

              <a
                href={`mailto:${ARKVOID_BRAND.email}?subject=${encodeURIComponent('Hello Manish — Arkvoid')}`}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[var(--porcelain)] border border-[var(--mist)] text-[14px] font-medium text-[var(--ink)] hover:border-[var(--ultramarine)]/45 hover:text-[var(--ultramarine)] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--ultramarine)]"
              >
                <span>{ARKVOID_BRAND.email}</span>
                <ArrowUpRightIcon size={15} />
              </a>
            </div>
          </div>
        </div>
      </Card>
    </section>
  );
};
