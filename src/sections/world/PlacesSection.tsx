import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Art } from '../../art/Art';
import { SectionHeader } from '../../components/primitives';
import { ArrowRightIcon } from '../../icons/ArkvoidIcons';
import { useReducedMotion } from '../../lib/lenis';
import { PLACES_DATA, type PlaceSpec } from './worldData';

const ARK_CURVE = [0.22, 1, 0.36, 1] as const;

export interface PlacesSectionProps {
  sectionIndex?: string;
}

const PlaceModalViewer: React.FC<{
  place: PlaceSpec;
  onClose: () => void;
  onStep: (delta: -1 | 1) => void;
}> = ({ place, onClose, onStep }) => {
  const reducedMotion = useReducedMotion();
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onStep(1);
      if (e.key === 'ArrowLeft') onStep(-1);
    };
    window.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose, onStep]);

  // Mobile/tablet orientation tilt parallax
  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;
    const onOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma === null || e.beta === null) return;
      const nx = Math.max(-1, Math.min(1, e.gamma / 28));
      const ny = Math.max(-1, Math.min(1, (e.beta - 35) / 28));
      setParallax({ x: nx, y: ny });
    };
    window.addEventListener('deviceorientation', onOrientation, { passive: true });
    return () => window.removeEventListener('deviceorientation', onOrientation);
  }, [reducedMotion]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setParallax({ x: nx, y: ny });
  };

  return createPortal(
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${place.name} concept scene viewer`}
      initial={reducedMotion ? { opacity: 0 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22, ease: ARK_CURVE }}
      className="fixed inset-0 z-[120] bg-[var(--ink)]/78 backdrop-blur-md p-3 sm:p-5 md:p-8 flex items-center justify-center"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div
        initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 10 }}
        transition={{ duration: 0.34, ease: ARK_CURVE }}
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setParallax({ x: 0, y: 0 })}
        className="relative w-full h-full max-w-[1320px] max-h-[860px] rounded-[28px] md:rounded-[36px] overflow-hidden bg-[var(--night)] shadow-[0_32px_90px_-18px_rgba(10,13,24,0.65)] border border-white/15 flex flex-col justify-between"
      >
        {/* Full-bleed live procedural scene with depth parallax */}
        <div className="absolute inset-0">
          <Art
            id={place.id}
            alt={place.name}
            aspectRatio="none"
            parallax={reducedMotion ? undefined : parallax}
            className="w-full h-full"
          />
        </div>

        {/* Top bar inside rounded viewer */}
        <div className="relative z-20 p-4 sm:p-6 md:p-8 flex items-start justify-between gap-4 bg-gradient-to-b from-[#0A0D18]/55 via-[#0A0D18]/20 to-transparent">
          <div className="flex items-center gap-3 text-[var(--paper)]">
            <span
              className="w-2.5 h-2.5 rounded-[2px] bg-[var(--cinnabar)] shrink-0"
              aria-hidden="true"
            />
            <span className="type-mono-label tracking-[0.14em] tabular-nums">
              {place.index} / 07 · CONCEPT ART
            </span>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close scene viewer"
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] px-4 rounded-full bg-[var(--paper)]/92 text-[var(--ink)] hover:bg-[var(--paper)] transition-colors shadow-[0_6px_20px_-6px_rgba(10,13,24,0.4)] cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--ultramarine)]"
          >
            <span className="text-[13px] font-medium whitespace-nowrap">Close</span>
          </button>
        </div>

        {/* Bottom info + contrast scrim + required caption */}
        <div className="relative z-20 p-5 sm:p-7 md:p-10 bg-gradient-to-t from-[#0A0D18]/88 via-[#0A0D18]/52 to-transparent text-[var(--paper)]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-[58ch]">
              <h3 className="type-h2 text-[var(--paper)]">{place.name}</h3>
              <p className="mt-3 text-[16px] md:text-[18px] leading-[1.5] text-white/85">
                {place.line}
              </p>
              <p className="mt-4 type-mono-label text-[11px] text-white/65">
                Concept art. Not final in-game footage.
              </p>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => onStep(-1)}
                aria-label="Previous place"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/14 hover:bg-white/24 text-[var(--paper)] border border-white/20 transition-colors cursor-pointer"
              >
                <span className="rotate-180 inline-flex">
                  <ArrowRightIcon size={16} />
                </span>
              </button>
              <button
                type="button"
                onClick={() => onStep(1)}
                aria-label="Next place"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/14 hover:bg-white/24 text-[var(--paper)] border border-white/20 transition-colors cursor-pointer"
              >
                <ArrowRightIcon size={16} />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>,
    document.body,
  );
};

export const PlacesSection: React.FC<PlacesSectionProps> = ({ sectionIndex = '04' }) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);

  const cardCentersRef = useRef<number[]>([]);
  const scrollRafRef = useRef<number | null>(null);
  const momentumRafRef = useRef<number | null>(null);

  const dragState = useRef({
    down: false,
    startX: 0,
    scrollLeft: 0,
    lastX: 0,
    velocity: 0,
    lastTime: 0,
    moved: false,
  });

  // Cache card horizontal positions on resize to keep scroll handler zero-layout-thrash (60fps Android)
  const measureCardCenters = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const cards = Array.from(track.querySelectorAll('[data-place-card]')) as HTMLElement[];
    cardCentersRef.current = cards.map((card) => card.offsetLeft + card.offsetWidth / 2);
  }, []);

  useEffect(() => {
    measureCardCenters();
    const track = trackRef.current;
    if (!track || typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', measureCardCenters);
      return () => window.removeEventListener('resize', measureCardCenters);
    }
    const ro = new ResizeObserver(measureCardCenters);
    ro.observe(track);
    return () => ro.disconnect();
  }, [measureCardCenters]);

  const computeActiveCard = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const centers = cardCentersRef.current;
    if (!centers.length) return;
    const viewportCenter = track.scrollLeft + track.clientWidth * 0.36;
    let bestIdx = 0;
    let bestDist = Infinity;
    for (let i = 0; i < centers.length; i++) {
      const dist = Math.abs(centers[i] - viewportCenter);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = i;
      }
    }
    setActiveIndex((prev) => (prev === bestIdx ? prev : bestIdx));
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      if (scrollRafRef.current !== null) return;
      scrollRafRef.current = requestAnimationFrame(() => {
        scrollRafRef.current = null;
        computeActiveCard();
      });
    };
    track.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      track.removeEventListener('scroll', onScroll);
      if (scrollRafRef.current !== null) cancelAnimationFrame(scrollRafRef.current);
    };
  }, [computeActiveCard]);

  const scrollToCard = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track) return;
      const clamped = Math.max(0, Math.min(PLACES_DATA.length - 1, index));
      const cards = track.querySelectorAll('[data-place-card]');
      const target = cards[clamped] as HTMLElement | undefined;
      if (!target) return;
      const sidePad = parseFloat(getComputedStyle(track).paddingLeft || '0');
      track.scrollTo({
        left: Math.max(0, target.offsetLeft - sidePad),
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
      setActiveIndex(clamped);
    },
    [reducedMotion],
  );

  const stopMomentum = () => {
    if (momentumRafRef.current !== null) {
      cancelAnimationFrame(momentumRafRef.current);
      momentumRafRef.current = null;
    }
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const track = trackRef.current;
    if (!track) return;
    stopMomentum();
    dragState.current = {
      down: true,
      startX: e.clientX,
      scrollLeft: track.scrollLeft,
      lastX: e.clientX,
      velocity: 0,
      lastTime: performance.now(),
      moved: false,
    };
    setDragging(true);
    track.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.down || !trackRef.current) return;
    const dx = e.clientX - dragState.current.startX;
    if (Math.abs(dx) > 6) dragState.current.moved = true;

    const now = performance.now();
    const dt = Math.max(1, now - dragState.current.lastTime);
    dragState.current.velocity = (dragState.current.lastX - e.clientX) / dt;
    dragState.current.lastX = e.clientX;
    dragState.current.lastTime = now;

    trackRef.current.scrollLeft = dragState.current.scrollLeft - dx;
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.down || !trackRef.current) return;
    dragState.current.down = false;
    setDragging(false);
    if (trackRef.current.hasPointerCapture(e.pointerId)) {
      trackRef.current.releasePointerCapture(e.pointerId);
    }

    let vel = dragState.current.velocity * 18;
    if (Math.abs(vel) > 1.5 && !reducedMotion) {
      const glide = () => {
        if (!trackRef.current) return;
        trackRef.current.scrollLeft += vel;
        vel *= 0.92;
        if (Math.abs(vel) > 0.6) {
          momentumRafRef.current = requestAnimationFrame(glide);
        }
      };
      momentumRafRef.current = requestAnimationFrame(glide);
    }
  };

  const handleCardKey = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setViewerIndex(idx);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollToCard(idx + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollToCard(idx - 1);
    }
  };

  const pad2 = (n: number) => String(n).padStart(2, '0');

  return (
    <section id="world-places" aria-label="Seven places we are building toward" className="py-14 md:py-24">
      <div className="ark-container flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 md:mb-12">
        <SectionHeader
          index={sectionIndex}
          category="Places"
          lead="Seven places we are"
          italicWord="building"
          continuation="toward."
        />

        <div className="flex items-center gap-3 shrink-0">
          <span className="type-mono-label tabular-nums text-[var(--slate)]">
            {pad2(activeIndex + 1)} / 07
          </span>
          <button
            type="button"
            onClick={() => scrollToCard(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Previous place"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[var(--mist)] bg-[var(--paper)] text-[var(--ink)] hover:border-[var(--ink)]/30 disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
          >
            <span className="rotate-180 inline-flex">
              <ArrowRightIcon size={16} />
            </span>
          </button>
          <button
            type="button"
            onClick={() => scrollToCard(activeIndex + 1)}
            disabled={activeIndex === PLACES_DATA.length - 1}
            aria-label="Next place"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[var(--mist)] bg-[var(--paper)] text-[var(--ink)] hover:border-[var(--ink)]/30 disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
          >
            <ArrowRightIcon size={16} />
          </button>
        </div>
      </div>

      {/* Full-bleed draggable slider (no filters/blur on animating layers for 60fps Android) */}
      <div
        ref={trackRef}
        data-cursor="Drag"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className={`flex items-center gap-4 sm:gap-6 md:gap-7 overflow-x-auto no-scrollbar py-4 px-[var(--side-pad)] lg:px-[max(var(--side-pad),calc((100vw-var(--container-max))/2+var(--side-pad)))] ${
          dragging ? 'cursor-grabbing snap-none select-none' : 'cursor-grab snap-x snap-mandatory'
        }`}
      >
        {PLACES_DATA.map((place, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={place.id}
              type="button"
              data-place-card
              onClick={() => {
                if (dragState.current.moved) return;
                setViewerIndex(idx);
              }}
              onKeyDown={(e) => handleCardKey(e, idx)}
              aria-label={`${place.index} ${place.name} — open concept viewer`}
              className="group relative shrink-0 snap-center sm:snap-start w-[82vw] sm:w-[390px] md:w-[440px] lg:w-[470px] aspect-[4/5] md:aspect-[3/4] rounded-[28px] md:rounded-[36px] overflow-hidden text-left bg-[var(--paper)] border border-white/75 shadow-[0_24px_56px_-22px_rgba(10,13,24,0.22)] focus-visible:outline-2 focus-visible:outline-[var(--ultramarine)] cursor-pointer will-change-transform"
              style={{
                transform: isActive ? 'scale3d(1, 1, 1)' : 'scale3d(0.94, 0.94, 1)',
                opacity: isActive ? 1 : 0.62,
                transition: reducedMotion
                  ? 'opacity 150ms ease'
                  : 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1), opacity 320ms ease',
              }}
            >
              <Art
                id={place.id}
                alt={place.name}
                aspectRatio="none"
                className="w-full h-full"
              />

              {/* Top minimal index badge */}
              <div className="absolute top-5 left-5 right-5 z-10 flex items-center justify-between pointer-events-none">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#0A0D18]/72 text-[var(--paper)] px-3 py-1.5 type-mono-label text-[11px] tabular-nums">
                  <span
                    className="w-1.5 h-1.5 rounded-[1px] bg-[var(--cinnabar)]"
                    aria-hidden="true"
                  />
                  {place.index}
                </span>
                <span className="rounded-full bg-[var(--paper)]/90 text-[var(--ink)] px-3 py-1.5 type-mono-label text-[10px]">
                  Inspect
                </span>
              </div>

              {/* Bottom contrast scrim & place copy */}
              <div
                className="absolute inset-x-0 bottom-0 z-10 p-6 md:p-8 pt-20 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(to top, rgba(10, 13, 24, 0.88) 0%, rgba(10, 13, 24, 0.56) 54%, rgba(10, 13, 24, 0) 100%)',
                }}
              >
                <h3 className="type-h3 text-[var(--paper)]">{place.name}</h3>
                <p className="mt-2.5 text-[14.5px] md:text-[15.5px] leading-[1.45] text-white/85">
                  {place.line}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Full-screen rounded viewer */}
      <AnimatePresence>
        {viewerIndex !== null ? (
          <PlaceModalViewer
            place={PLACES_DATA[viewerIndex]}
            onClose={() => setViewerIndex(null)}
            onStep={(delta) =>
              setViewerIndex((curr) =>
                curr === null
                  ? 0
                  : (curr + delta + PLACES_DATA.length) % PLACES_DATA.length,
              )
            }
          />
        ) : null}
      </AnimatePresence>
    </section>
  );
};
