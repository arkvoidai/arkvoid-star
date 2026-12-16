import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'motion/react';
import { SectionHeader } from '../../components/primitives';
import { ArrowRightIcon } from '../../icons/ArkvoidIcons';
import { useReducedMotion } from '../../lib/lenis';
import { REALMS_DATA, type RealmSpec } from './worldData';

gsap.registerPlugin(ScrollTrigger);

export interface RealmsSectionProps {
  sectionIndex?: string;
}

const TOTAL_PANELS = REALMS_DATA.length + 1; // 9 realms + 1 final "Beyond the ninth" panel

const RealmEmblem: React.FC<{ kind: RealmSpec['emblem']; index: string }> = ({ kind }) => {
  if (kind === 'sealed') {
    // Soft multi-stroke veiled geometry (zero CSS blur filter for 60fps Android scroll)
    return (
      <div className="relative w-32 h-32 md:w-36 md:h-36 flex items-center justify-center">
        <svg viewBox="0 0 140 140" className="w-full h-full" aria-hidden="true">
          <circle cx="70" cy="70" r="52" fill="none" stroke="#8A93A6" strokeOpacity="0.16" strokeWidth="7" />
          <circle cx="70" cy="70" r="36" fill="none" stroke="#8A93A6" strokeOpacity="0.14" strokeWidth="5" />
          <polygon
            points="70,22 114,70 70,118 26,70"
            fill="none"
            stroke="#8A93A6"
            strokeOpacity="0.16"
            strokeWidth="4"
          />
        </svg>
        {/* Cinnabar seal lock */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-12 h-12 rounded-[14px] bg-[#E5482F] shadow-[0_10px_24px_-6px_rgba(229,72,47,0.52)] flex items-center justify-center text-white">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="5" y="11" width="14" height="9" rx="3" />
              <path d="M8.5 11V7.5a3.5 3.5 0 0 1 7 0V11" />
              <circle cx="12" cy="15.5" r="1" fill="currentColor" stroke="none" />
            </svg>
          </div>
        </div>
      </div>
    );
  }

  const level =
    kind === 'ring'
      ? 1
      : kind === 'orbit'
        ? 2
        : kind === 'crucible'
          ? 3
          : kind === 'braid'
            ? 4
            : kind === 'lattice'
              ? 5
              : 6;

  return (
    <svg viewBox="0 0 160 160" className="w-32 h-32 md:w-36 md:h-36" aria-hidden="true">
      {/* Level 1+: Origin Ring */}
      <circle
        cx="80"
        cy="80"
        r="54"
        fill="none"
        stroke="#0A0D18"
        strokeOpacity="0.2"
        strokeWidth="1.4"
      />
      <circle cx="80" cy="80" r="4" fill="#2A3BFF" />

      {/* Level 2+: Added Orbit */}
      {level >= 2 ? (
        <g transform="rotate(-24 80 80)">
          <ellipse
            cx="80"
            cy="80"
            rx="66"
            ry="26"
            fill="none"
            stroke="#2A3BFF"
            strokeOpacity="0.58"
            strokeWidth="1.4"
          />
          <circle cx="144" cy="80" r="3.5" fill="#7A5CFF" />
        </g>
      ) : null}

      {/* Level 3+: Crucible Star */}
      {level >= 3 ? (
        <g>
          <path
            d="M80 24 L87 73 L136 80 L87 87 L80 136 L73 87 L24 80 L73 73 Z"
            fill="none"
            stroke="#2A3BFF"
            strokeOpacity="0.55"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <circle cx="80" cy="24" r="2.2" fill="#E5482F" />
          <circle cx="80" cy="136" r="2.2" fill="#E5482F" />
        </g>
      ) : null}

      {/* Level 4+: Soul Braid */}
      {level >= 4 ? (
        <g>
          <path
            d="M38 80 C 54 44, 106 116, 122 80 C 106 44, 54 116, 38 80 Z"
            fill="none"
            stroke="#7A5CFF"
            strokeOpacity="0.72"
            strokeWidth="1.5"
          />
          <path
            d="M80 38 C 116 54, 44 106, 80 122 C 116 106, 44 54, 80 38 Z"
            fill="none"
            stroke="#9CC4FF"
            strokeOpacity="0.9"
            strokeWidth="1.4"
          />
        </g>
      ) : null}

      {/* Level 5+: Law Lattice */}
      {level >= 5 ? (
        <g>
          <polygon
            points="80,14 127,33 146,80 127,127 80,146 33,127 14,80 33,33"
            fill="none"
            stroke="#0A0D18"
            strokeOpacity="0.48"
            strokeWidth="1.2"
          />
          <rect
            x="45"
            y="45"
            width="70"
            height="70"
            rx="10"
            fill="none"
            stroke="#2A3BFF"
            strokeOpacity="0.38"
            strokeWidth="1.1"
          />
        </g>
      ) : null}

      {/* Level 6: Void Aperture */}
      {level >= 6 ? (
        <g>
          <circle cx="80" cy="80" r="24" fill="#0B0F1E" />
          <circle
            cx="80"
            cy="80"
            r="28"
            fill="none"
            stroke="#E5482F"
            strokeOpacity="0.75"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <circle cx="80" cy="80" r="9" fill="none" stroke="#9CC4FF" strokeWidth="1.2" />
        </g>
      ) : null}
    </svg>
  );
};

const RealmCard: React.FC<{
  realm: RealmSpec;
  shakeCount: number;
  tooltipVisible: boolean;
  onSealedTap: () => void;
}> = ({ realm, shakeCount, tooltipVisible, onSealedTap }) => {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      key={shakeCount}
      animate={
        realm.sealed && shakeCount > 0 && !reducedMotion
          ? { x: [0, -7, 7, -5, 4, -2, 0] }
          : { x: 0 }
      }
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <div
        role={realm.sealed ? 'button' : undefined}
        tabIndex={realm.sealed ? 0 : undefined}
        onClick={realm.sealed ? onSealedTap : undefined}
        onKeyDown={
          realm.sealed
            ? (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSealedTap();
                }
              }
            : undefined
        }
        aria-label={realm.sealed ? `Realm ${realm.index} — Sealed. Not yet revealed.` : undefined}
        className={`relative h-full min-h-[460px] md:min-h-[510px] rounded-[28px] md:rounded-[36px] p-7 md:p-9 border flex flex-col justify-between transition-colors duration-200 ${
          realm.sealed
            ? 'bg-[var(--porcelain)] border-[var(--mist)] cursor-pointer hover:border-[var(--cinnabar)]/40 focus-visible:outline-2 focus-visible:outline-[var(--ultramarine)]'
            : 'bg-[var(--paper)] border-[var(--mist)] shadow-[0_1px_1px_rgba(10,13,24,0.04),0_18px_42px_-18px_rgba(10,13,24,0.12)]'
        }`}
      >
        {/* Huge Outlined Numeral + Status Label */}
        <div className="flex items-start justify-between gap-4">
          <span
            className="text-[76px] md:text-[96px] leading-[0.82] font-semibold tracking-[-0.05em] tabular-nums select-none"
            style={{
              fontFamily: 'var(--font-display)',
              color: 'transparent',
              WebkitTextStroke: realm.sealed
                ? '1.5px rgba(107, 115, 133, 0.35)'
                : '1.5px rgba(10, 13, 24, 0.22)',
            }}
          >
            {realm.index}
          </span>

          <span
            className={`type-mono-label text-[10px] pt-2 ${
              realm.sealed ? 'text-[var(--cinnabar)]' : 'text-[var(--ultramarine)]'
            }`}
          >
            {realm.sealed ? 'SEALED' : 'CHARTED'}
          </span>
        </div>

        {/* Center Bespoke Emblem + Sealed Tooltip */}
        <div className="relative my-4 flex items-center justify-center">
          <RealmEmblem kind={realm.emblem} index={realm.index} />

          <AnimatePresence>
            {realm.sealed && tooltipVisible ? (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.96 }}
                transition={{ duration: 0.18 }}
                role="status"
                className="absolute -top-2 px-3.5 py-1.5 rounded-full bg-[var(--ink)] text-[var(--paper)] type-mono-label text-[11px] shadow-[0_8px_20px_-6px_rgba(10,13,24,0.38)] pointer-events-none"
              >
                Sealed.
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        {/* Bottom Name & Description */}
        <div>
          <h3
            className={`type-h3 ${
              realm.sealed ? 'text-[var(--slate)]' : 'text-[var(--ink)]'
            }`}
          >
            {realm.name}
          </h3>
          <p className="mt-3 text-[15px] md:text-[16px] leading-[1.55] text-[var(--slate)]">
            {realm.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

const BeyondNinthCard: React.FC = () => {
  const reducedMotion = useReducedMotion();

  return (
    <div className="relative h-full min-h-[460px] md:min-h-[510px] rounded-[28px] md:rounded-[36px] p-7 md:p-9 ark-surface-night ark-grain border border-white/12 flex flex-col justify-between overflow-hidden">
      <style>{`
        @keyframes arkShimmerSweep {
          0%, 100% { opacity: 0.48; transform: translate3d(-6px, 0, 0); }
          50% { opacity: 1; transform: translate3d(6px, 0, 0); }
        }
      `}</style>

      <div className="flex items-start justify-between gap-4">
        <span
          className="text-[76px] md:text-[96px] leading-[0.82] font-semibold tracking-[-0.05em] tabular-nums select-none"
          style={{
            fontFamily: 'var(--font-display)',
            color: 'transparent',
            WebkitTextStroke: '1.5px rgba(156, 196, 255, 0.35)',
          }}
        >
          ∞
        </span>
        <span className="type-mono-label text-[10px] text-[var(--sky)] pt-2">
          UNCHARTED
        </span>
      </div>

      <div className="my-6 flex items-center justify-center">
        <svg viewBox="0 0 160 160" className="w-32 h-32 md:w-36 md:h-36" aria-hidden="true">
          <circle
            cx="80"
            cy="80"
            r="58"
            fill="none"
            stroke="#9CC4FF"
            strokeOpacity="0.22"
            strokeWidth="1.2"
            strokeDasharray="3 8"
          />
          <circle
            cx="80"
            cy="80"
            r="34"
            fill="none"
            stroke="#7A5CFF"
            strokeOpacity="0.4"
            strokeWidth="1.2"
          />
          <circle cx="80" cy="80" r="5" fill="#9CC4FF" />
        </svg>
      </div>

      <div>
        <h3
          className="type-h3 text-[var(--paper)]"
          style={{
            animation: reducedMotion ? undefined : 'arkShimmerSweep 4.8s ease-in-out infinite',
          }}
        >
          Beyond the ninth:{' '}
          <span className="text-[var(--sky)] tracking-[0.16em]">? ? ?</span>
        </h3>
        <p className="mt-3 text-[15px] md:text-[16px] leading-[1.55] text-[var(--slate-soft)]">
          Whatever waits past the ninth realm is not written on any chart we have opened yet.
        </p>
      </div>
    </div>
  );
};

export const RealmsSection: React.FC<RealmsSectionProps> = ({ sectionIndex = '05' }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const desktopStageRef = useRef<HTMLDivElement | null>(null);
  const desktopTrackRef = useRef<HTMLDivElement | null>(null);
  const ridgePathRef = useRef<SVGPathElement | null>(null);
  const ridgeMarkerRef = useRef<SVGCircleElement | null>(null);
  const mobileTrackRef = useRef<HTMLDivElement | null>(null);

  const reducedMotion = useReducedMotion();
  const [activeMobileIdx, setActiveMobileIdx] = useState(0);
  const [desktopActiveIdx, setDesktopActiveIdx] = useState(0);
  const [shakeMap, setShakeMap] = useState<Record<string, number>>({});
  const [tooltipRealm, setTooltipRealm] = useState<string | null>(null);
  const tooltipTimerRef = useRef<number | null>(null);

  const handleSealedTap = useCallback((realmIndex: string) => {
    setShakeMap((prev) => ({ ...prev, [realmIndex]: (prev[realmIndex] ?? 0) + 1 }));
    setTooltipRealm(realmIndex);
    if (tooltipTimerRef.current) window.clearTimeout(tooltipTimerRef.current);
    tooltipTimerRef.current = window.setTimeout(() => {
      setTooltipRealm(null);
    }, 2200);
  }, []);

  useEffect(() => {
    return () => {
      if (tooltipTimerRef.current) window.clearTimeout(tooltipTimerRef.current);
    };
  }, []);

  // Desktop pinned horizontal scroll (>= 1024px & !reducedMotion)
  useEffect(() => {
    const section = sectionRef.current;
    const stage = desktopStageRef.current;
    const track = desktopTrackRef.current;
    if (!section || !stage || !track || reducedMotion) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const getScrollDist = () => {
        const overflow = track.scrollWidth - stage.clientWidth;
        return Math.max(0, overflow);
      };

      const tween = gsap.to(track, {
        x: () => -getScrollDist(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top+=48',
          end: () => `+=${Math.max(900, getScrollDist())}`,
          pin: true,
          scrub: 0.55,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            const p = self.progress;
            const pathEl = ridgePathRef.current;
            if (pathEl) {
              const len = pathEl.getTotalLength();
              pathEl.style.strokeDasharray = `${len}`;
              pathEl.style.strokeDashoffset = `${len * (1 - p)}`;
              if (ridgeMarkerRef.current) {
                const pt = pathEl.getPointAtLength(len * p);
                ridgeMarkerRef.current.setAttribute('cx', pt.x.toFixed(1));
                ridgeMarkerRef.current.setAttribute('cy', pt.y.toFixed(1));
              }
            }
            const nextIdx = Math.min(
              TOTAL_PANELS - 1,
              Math.round(p * (TOTAL_PANELS - 1)),
            );
            setDesktopActiveIdx((prev) => (prev === nextIdx ? prev : nextIdx));
          },
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    const handleRefresh = () => ScrollTrigger.refresh();
    const rafId = requestAnimationFrame(handleRefresh);
    window.addEventListener('resize', handleRefresh);
    document.fonts?.ready.then(handleRefresh);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleRefresh);
      mm.revert();
    };
  }, [reducedMotion]);

  // Mobile snap pagination observer
  useEffect(() => {
    const track = mobileTrackRef.current;
    if (!track) return;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const children = Array.from(track.children) as HTMLElement[];
        if (!children.length) return;
        const left = track.scrollLeft;
        let best = 0;
        let bestDist = Infinity;
        children.forEach((c, idx) => {
          const d = Math.abs(c.offsetLeft - left);
          if (d < bestDist) {
            bestDist = d;
            best = idx;
          }
        });
        setActiveMobileIdx(best);
      });
    };
    track.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      track.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const scrollMobileTo = (index: number) => {
    const track = mobileTrackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(TOTAL_PANELS - 1, index));
    const target = track.children[clamped] as HTMLElement | undefined;
    if (!target) return;
    track.scrollTo({
      left: target.offsetLeft,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
    setActiveMobileIdx(clamped);
  };

  const pad2 = (n: number) => String(n).padStart(2, '0');

  return (
    <section
      id="world-realms"
      ref={sectionRef}
      aria-label="Nine realms. Six are charted."
      className="py-14 md:py-24 overflow-x-clip"
    >
      <div className="ark-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 md:mb-10">
          <SectionHeader
            index={sectionIndex}
            category="Realms"
            lead="Nine realms. Six are"
            italicWord="charted."
          />

          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <span className="type-mono-label tabular-nums text-[var(--ink)]">
              {pad2(desktopActiveIdx + 1)} / {pad2(TOTAL_PANELS)}
            </span>
          </div>
        </div>
      </div>

      {/* DESKTOP: Pinned Horizontal Track (>= 1024px, fallback horizontal scroll if reducedMotion) */}
      <div className="hidden lg:block">
        <div
          ref={desktopStageRef}
          className={`ark-container ${reducedMotion ? 'overflow-x-auto no-scrollbar pb-4' : 'overflow-hidden'}`}
        >
          <div
            ref={desktopTrackRef}
            className="flex items-stretch gap-6 w-max will-change-transform"
          >
            {REALMS_DATA.map((realm) => (
              <div key={realm.index} className="w-[340px] xl:w-[370px] shrink-0">
                <RealmCard
                  realm={realm}
                  shakeCount={shakeMap[realm.index] ?? 0}
                  tooltipVisible={tooltipRealm === realm.index}
                  onSealedTap={() => handleSealedTap(realm.index)}
                />
              </div>
            ))}
            <div className="w-[360px] xl:w-[400px] shrink-0">
              <BeyondNinthCard />
            </div>
          </div>
        </div>

        {/* Rising Ridgeline Progress Bar */}
        <div className="ark-container mt-8">
          <div className="flex items-center justify-between gap-6">
            <span className="type-mono-label text-[11px] text-[var(--slate)] shrink-0">
              01 ORIGIN VEIL
            </span>
            <div className="relative flex-1 h-10">
              <svg
                viewBox="0 0 800 48"
                preserveAspectRatio="none"
                className="w-full h-full overflow-visible"
                aria-hidden="true"
              >
                {/* Muted baseline rising ridgeline */}
                <path
                  d="M 0 42 L 95 36 L 175 38 L 265 28 L 350 31 L 445 20 L 535 23 L 635 12 L 725 14 L 800 4"
                  fill="none"
                  stroke="#E4E8F2"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Active rising ridgeline drawn with scroll progress */}
                <path
                  ref={ridgePathRef}
                  d="M 0 42 L 95 36 L 175 38 L 265 28 L 350 31 L 445 20 L 535 23 L 635 12 L 725 14 L 800 4"
                  fill="none"
                  stroke="#2A3BFF"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={
                    reducedMotion
                      ? undefined
                      : { strokeDasharray: 900, strokeDashoffset: 900 }
                  }
                />
                <circle
                  ref={ridgeMarkerRef}
                  cx={reducedMotion ? 800 : 0}
                  cy={reducedMotion ? 4 : 42}
                  r="4.5"
                  fill="#E5482F"
                />
              </svg>
            </div>
            <span className="type-mono-label text-[11px] text-[var(--slate)] shrink-0">
              BEYOND ? ? ?
            </span>
          </div>
        </div>
      </div>

      {/* MOBILE & TABLET (< 1024px): Swipeable Snap Cards + Pagination Pill */}
      <div className="lg:hidden">
        <div
          ref={mobileTrackRef}
          className="flex items-stretch gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory px-[var(--side-pad)] pb-3"
        >
          {REALMS_DATA.map((realm) => (
            <div key={realm.index} className="w-[82vw] sm:w-[360px] shrink-0 snap-start">
              <RealmCard
                realm={realm}
                shakeCount={shakeMap[realm.index] ?? 0}
                tooltipVisible={tooltipRealm === realm.index}
                onSealedTap={() => handleSealedTap(realm.index)}
              />
            </div>
          ))}
          <div className="w-[82vw] sm:w-[360px] shrink-0 snap-start">
            <BeyondNinthCard />
          </div>
        </div>

        <div className="ark-container mt-5 flex items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-[var(--paper)] border border-[var(--mist)] px-3.5 py-2">
            <span className="type-mono-label text-[11px] tabular-nums text-[var(--ink)] mr-1">
              {pad2(activeMobileIdx + 1)} / {pad2(TOTAL_PANELS)}
            </span>
            <div className="flex items-center gap-1" role="tablist" aria-label="Realm slides">
              {Array.from({ length: TOTAL_PANELS }).map((_, idx) => {
                const active = idx === activeMobileIdx;
                return (
                  <button
                    key={idx}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`Realm ${idx + 1}`}
                    onClick={() => scrollMobileTo(idx)}
                    className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                      active ? 'w-5 bg-[var(--ultramarine)]' : 'w-2 bg-[var(--mist)]'
                    }`}
                  />
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollMobileTo(activeMobileIdx - 1)}
              disabled={activeMobileIdx === 0}
              aria-label="Previous realm"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[var(--mist)] bg-[var(--paper)] text-[var(--ink)] disabled:opacity-35 cursor-pointer"
            >
              <span className="rotate-180 inline-flex">
                <ArrowRightIcon size={16} />
              </span>
            </button>
            <button
              type="button"
              onClick={() => scrollMobileTo(activeMobileIdx + 1)}
              disabled={activeMobileIdx === TOTAL_PANELS - 1}
              aria-label="Next realm"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[var(--mist)] bg-[var(--paper)] text-[var(--ink)] disabled:opacity-35 cursor-pointer"
            >
              <ArrowRightIcon size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
