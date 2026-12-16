import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpIcon, SealStampIcon } from '../../icons/ArkvoidIcons';
import { useLenisScroll, useReducedMotion } from '../../lib/lenis';
import { FOOTER_COLUMNS, useViewNavigate } from '../../lib/navigation';
import { ARKVOID_BRAND } from '../../styles/tokens';
import { Squircle } from '../primitives/Squircle';

export const Footer: React.FC = () => {
  const navigate = useViewNavigate();
  const { scrollTo } = useLenisScroll();
  const reducedMotion = useReducedMotion();

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, to: string) => {
    e.preventDefault();
    navigate(to);
  };

  return (
    <footer className="ark-container pt-12 pb-8">
      <Squircle
        radius="panel"
        className="ark-surface-paper ark-grain relative overflow-hidden px-5 pt-9 pb-6 sm:px-8 md:px-12 md:pt-14 md:pb-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Left column: Brand summary + Back to top */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-8">
            <div>
              <a
                href="/"
                onClick={(e) => handleLink(e, '/')}
                className="inline-flex items-center gap-2.5 text-[18px] font-semibold tracking-[-0.03em] text-[var(--ink)]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                <span className="text-[var(--cinnabar)] inline-flex" aria-hidden="true">
                  <SealStampIcon size={19} />
                </span>
                <span>{ARKVOID_BRAND.name}</span>
              </a>
              <p className="mt-4 max-w-[34ch] text-[15px] leading-[1.55] text-[var(--slate)]">
                A persistent AI cultivation world, permanent event record engine, and cross-device
                platform — currently in build.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => scrollTo(0)}
                aria-label="Back to top"
                className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-[var(--mist)] bg-[var(--porcelain)] text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--paper)] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--ultramarine)]"
              >
                <ArrowUpIcon size={18} />
              </button>
              <span className="type-mono-label text-[var(--slate-soft)]">Back to top</span>
            </div>
          </div>

          {/* Right columns: Explore, Company, Connect (col-span-2 on mobile so email never wraps mid-word), Legal */}
          <div className="lg:col-span-8 grid grid-cols-2 lg:grid-cols-[1fr_1fr_1.55fr_0.9fr] gap-x-6 gap-y-8">
            <div>
              <h2 className="type-mono-label text-[var(--slate-soft)] mb-4">Explore</h2>
              <ul className="space-y-2.5 text-[15px]">
                {FOOTER_COLUMNS.explore.map((item) => (
                  <li key={item.to}>
                    <a
                      href={item.to}
                      onClick={(e) => handleLink(e, item.to)}
                      className="inline-flex min-h-[36px] items-center text-[var(--ink)] hover:text-[var(--ultramarine)] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="type-mono-label text-[var(--slate-soft)] mb-4">Company</h2>
              <ul className="space-y-2.5 text-[15px]">
                {FOOTER_COLUMNS.company.map((item) => (
                  <li key={item.to}>
                    <a
                      href={item.to}
                      onClick={(e) => handleLink(e, item.to)}
                      className="inline-flex min-h-[36px] items-center text-[var(--ink)] hover:text-[var(--ultramarine)] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h2 className="type-mono-label text-[var(--slate-soft)] mb-4">Connect</h2>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a
                    href={ARKVOID_BRAND.xUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex min-h-[36px] items-center text-[var(--ink)] hover:text-[var(--ultramarine)] transition-colors whitespace-nowrap"
                  >
                    X ({ARKVOID_BRAND.xHandle})
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${ARKVOID_BRAND.email}`}
                    className="inline-flex min-h-[36px] items-center text-sm text-[var(--ink)] hover:text-[var(--ultramarine)] transition-colors whitespace-nowrap"
                  >
                    {ARKVOID_BRAND.email}
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h2 className="type-mono-label text-[var(--slate-soft)] mb-4">Legal</h2>
              <ul className="space-y-2.5 text-[15px]">
                {FOOTER_COLUMNS.legal.map((item) => (
                  <li key={item.to}>
                    <a
                      href={item.to}
                      onClick={(e) => handleLink(e, item.to)}
                      className="inline-flex min-h-[36px] items-center text-[var(--ink)] hover:text-[var(--ultramarine)] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Legal & honesty disclaimer */}
        <div className="mt-12 pt-6 border-t border-[var(--mist)] flex flex-col md:flex-row md:items-center justify-between gap-4 text-[13px] text-[var(--slate)]">
          <p className="max-w-[78ch]">{ARKVOID_BRAND.disclaimer}</p>
          <p className="shrink-0 whitespace-nowrap">
            © {new Date().getFullYear()} {ARKVOID_BRAND.legalEntity}
          </p>
        </div>

        {/* Giant ARKVOID wordmark fitted via SVG textLength across full container width with clip-path rise */}
        <div className="mt-8 overflow-hidden select-none" aria-hidden="true">
          <motion.div
            initial={
              reducedMotion
                ? false
                : { clipPath: 'inset(100% 0% 0% 0%)', y: 18 }
            }
            whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: reducedMotion ? 0.15 : 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="w-full"
          >
            <svg
              viewBox="0 0 1000 175"
              className="w-full h-auto block text-[var(--ink)]"
              role="presentation"
            >
              <text
                x="0"
                y="152"
                textLength="1000"
                lengthAdjust="spacingAndGlyphs"
                fill="currentColor"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 600,
                  fontSize: '188px',
                  letterSpacing: '-0.05em',
                }}
              >
                ARKVOID
              </text>
            </svg>
          </motion.div>
        </div>
      </Squircle>
    </footer>
  );
};
