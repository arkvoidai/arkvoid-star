import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { SealStampIcon, ArrowUpRightIcon } from '../../icons/ArkvoidIcons';
import { useLenisScroll, useReducedMotion } from '../../lib/lenis';
import { PRIMARY_NAV_LINKS, useViewNavigate } from '../../lib/navigation';

export const Navbar: React.FC = () => {
  const location = useLocation();
  const navigate = useViewNavigate();
  const { condensed, hidden, lockScroll, unlockScroll } = useLenisScroll();
  const reducedMotion = useReducedMotion();

  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);
  const sheetRef = useRef<HTMLDivElement | null>(null);

  // Close mobile sheet on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // Body scroll lock & focus trap when mobile sheet is open
  useEffect(() => {
    if (!mobileOpen) {
      unlockScroll();
      return;
    }

    lockScroll();
    const sheet = sheetRef.current;
    const focusables = sheet?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    const first = focusables?.[0];
    const last = focusables?.[focusables.length - 1];
    window.setTimeout(() => first?.focus(), 60);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
        return;
      }
      if (e.key === 'Tab' && focusables && focusables.length > 0) {
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      unlockScroll();
    };
  }, [mobileOpen, lockScroll, unlockScroll]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, to: string) => {
    e.preventDefault();
    setMobileOpen(false);
    navigate(to);
  };

  return (
    <>
      <header
        className="fixed top-3 left-0 right-0 z-50 px-4 md:px-6 pointer-events-none"
        aria-label="Primary"
      >
        {/* DESKTOP FLOATING PILL NAV */}
        <div
          className={`hidden lg:flex pointer-events-auto mx-auto w-fit items-center rounded-full border border-white/80 shadow-[0_8px_30px_-8px_rgba(10,13,24,0.12),0_1px_1px_rgba(10,13,24,0.04)] transition-all duration-300 ${
            condensed ? 'gap-4 px-3 py-1.5' : 'gap-6 px-4 py-2'
          }`}
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.72)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            transform: hidden ? 'translate3d(0, -135%, 0)' : 'translate3d(0, 0, 0)',
            transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {/* Left: ARKVOID wordmark + small cinnabar seal glyph */}
          <a
            href="/"
            onClick={(e) => handleNavClick(e, '/')}
            className="inline-flex items-center gap-2.5 pl-2 pr-1 py-1.5 rounded-full text-[15px] font-semibold tracking-[-0.03em] text-[var(--ink)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[var(--ultramarine)]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <span className="text-[var(--cinnabar)] inline-flex" aria-hidden="true">
              <SealStampIcon size={17} />
            </span>
            <span>ARKVOID</span>
          </a>

          {/* Center links with sliding active pill indicator */}
          <nav aria-label="Main navigation" className="flex items-center gap-0.5">
            {PRIMARY_NAV_LINKS.map((item) => {
              const active = location.pathname === item.to;
              return (
                <a
                  key={item.to}
                  href={item.to}
                  onClick={(e) => handleNavClick(e, item.to)}
                  aria-current={active ? 'page' : undefined}
                  className={`relative px-3.5 py-2 rounded-full text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[var(--ultramarine)] ${
                    active ? 'text-[var(--paper)]' : 'text-[var(--ink)]/80 hover:text-[var(--ink)]'
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="ark-nav-active-pill"
                      transition={
                        reducedMotion
                          ? { duration: 0.1 }
                          : { type: 'spring', stiffness: 400, damping: 34 }
                      }
                      className="absolute inset-0 rounded-full bg-[var(--ink)]"
                      aria-hidden="true"
                    />
                  ) : null}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right: Join the waitlist pill */}
          <a
            href="/waitlist"
            onClick={(e) => handleNavClick(e, '/waitlist')}
            className="inline-flex items-center gap-2 min-h-[40px] pl-4 pr-2.5 py-1.5 rounded-full bg-[var(--ultramarine)] text-[var(--paper)] text-[14px] font-medium whitespace-nowrap shrink-0 hover:bg-[var(--ink)] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[var(--ultramarine)]"
          >
            <span>Join the waitlist</span>
            <span
              aria-hidden="true"
              className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/18"
            >
              <ArrowUpRightIcon size={14} />
            </span>
          </a>
        </div>

        {/* MOBILE TOP BAR (< 1024px) */}
        <div
          className="flex lg:hidden pointer-events-auto items-center justify-between gap-3 rounded-full border border-white/80 px-3 py-1.5 shadow-[0_8px_28px_-8px_rgba(10,13,24,0.12)] transition-transform duration-300"
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.78)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            transform:
              hidden && !mobileOpen ? 'translate3d(0, -135%, 0)' : 'translate3d(0, 0, 0)',
          }}
        >
          <a
            href="/"
            onClick={(e) => handleNavClick(e, '/')}
            className="inline-flex items-center gap-2 pl-2 py-2 text-[15px] font-semibold tracking-[-0.03em] text-[var(--ink)] whitespace-nowrap shrink-0"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <span className="text-[var(--cinnabar)] inline-flex" aria-hidden="true">
              <SealStampIcon size={17} />
            </span>
            <span>ARKVOID</span>
          </a>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="/waitlist"
              onClick={(e) => handleNavClick(e, '/waitlist')}
              className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-full bg-[var(--ink)] text-[var(--paper)] text-[14px] font-medium whitespace-nowrap shrink-0 hover:bg-[var(--ultramarine)] transition-colors"
            >
              Join
            </a>

            {/* Circular 44px THREE-DOT button morphing to X */}
            <button
              ref={toggleBtnRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-sheet"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="relative inline-flex items-center justify-center w-11 h-11 rounded-full bg-[var(--porcelain)] border border-[var(--mist)] text-[var(--ink)] cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--ultramarine)]"
            >
              <span className="sr-only">{mobileOpen ? 'Close menu' : 'Open menu'}</span>
              {/* Three horizontal dots morphing into X */}
              <span className="relative w-5 h-5 flex items-center justify-center" aria-hidden="true">
                <span
                  className="absolute w-1 h-1 rounded-full bg-current transition-all duration-200"
                  style={{
                    transform: mobileOpen
                      ? 'translateX(0) rotate(45deg) scaleX(4.2)'
                      : 'translateX(-6px)',
                    borderRadius: mobileOpen ? '2px' : '999px',
                  }}
                />
                <span
                  className="absolute w-1 h-1 rounded-full bg-current transition-all duration-150"
                  style={{
                    opacity: mobileOpen ? 0 : 1,
                    transform: mobileOpen ? 'scale(0)' : 'translateX(0)',
                  }}
                />
                <span
                  className="absolute w-1 h-1 rounded-full bg-current transition-all duration-200"
                  style={{
                    transform: mobileOpen
                      ? 'translateX(0) rotate(-45deg) scaleX(4.2)'
                      : 'translateX(6px)',
                    borderRadius: mobileOpen ? '2px' : '999px',
                  }}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE FULL-SCREEN SHEET */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-nav-sheet"
            ref={sheetRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={reducedMotion ? { opacity: 0 } : { y: '-100%', opacity: 0.96 }}
            animate={reducedMotion ? { opacity: 1 } : { y: '0%', opacity: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { y: '-100%', opacity: 0.96 }}
            transition={{ duration: reducedMotion ? 0.16 : 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-0 bottom-0 z-40 lg:hidden flex flex-col justify-between bg-[var(--paper)] rounded-b-[36px] shadow-[0_30px_90px_-16px_rgba(10,13,24,0.28)] pt-24 pb-8 px-6 overflow-y-auto"
          >
            <nav aria-label="Mobile sections" className="flex flex-col gap-1.5 mt-2">
              {PRIMARY_NAV_LINKS.map((item, idx) => {
                const active = location.pathname === item.to;
                return (
                  <motion.a
                    key={item.to}
                    href={item.to}
                    onClick={(e) => handleNavClick(e, item.to)}
                    initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: reducedMotion ? 0.12 : 0.38,
                      delay: reducedMotion ? 0 : 0.06 * idx,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`flex items-baseline justify-between min-h-[52px] py-2 border-b border-[var(--mist)]/70 ${
                      active ? 'text-[var(--ultramarine)]' : 'text-[var(--ink)]'
                    }`}
                  >
                    <span
                      className="text-[34px] sm:text-[40px] font-semibold tracking-[-0.04em] leading-none"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {item.label}
                    </span>
                    <span className="type-mono-label text-[var(--slate-soft)]">{item.index}</span>
                  </motion.a>
                );
              })}
            </nav>

            <motion.div
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.35,
                delay: reducedMotion ? 0 : 0.44,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-8 flex flex-col gap-4"
            >
              <a
                href="/waitlist"
                onClick={(e) => handleNavClick(e, '/waitlist')}
                className="inline-flex items-center justify-between min-h-[54px] px-6 rounded-full bg-[var(--ultramarine)] text-[var(--paper)] text-[16px] font-medium"
              >
                <span>Join the waitlist</span>
                <ArrowUpRightIcon size={18} />
              </a>

              <div className="flex items-center justify-between text-[13px] text-[var(--slate)] px-1">
                <span>Arkvoid Inc. · In build</span>
                <a
                  href="mailto:heyarkvoid@gmail.com"
                  className="hover:text-[var(--ink)] transition-colors"
                >
                  heyarkvoid@gmail.com
                </a>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
};
