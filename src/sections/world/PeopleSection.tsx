import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Art } from '../../art/Art';
import { SectionHeader } from '../../components/primitives';
import { ArrowRightIcon } from '../../icons/ArkvoidIcons';
import { useReducedMotion } from '../../lib/lenis';
import { PEOPLE_DATA, type PersonSpec } from './worldData';

export interface PeopleSectionProps {
  sectionIndex?: string;
}

const PersonFlipCard: React.FC<{
  person: PersonSpec;
  flipped: boolean;
  onToggleFlip: () => void;
  wasDragged: () => boolean;
}> = ({ person, flipped, onToggleFlip, wasDragged }) => {
  const reducedMotion = useReducedMotion();

  return (
    <div
      className="w-full aspect-[3/4] min-h-[430px] sm:min-h-[470px]"
      style={reducedMotion ? undefined : { perspective: '1200px' }}
    >
      <button
        type="button"
        onClick={() => {
          if (wasDragged()) return;
          onToggleFlip();
        }}
        aria-pressed={flipped}
        aria-label={`${person.name}, ${person.role}. ${flipped ? 'Showing memory and goal. Tap to view portrait.' : 'Tap to flip and read memory and goal.'}`}
        className="relative w-full h-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--ultramarine)] rounded-[28px] md:rounded-[36px]"
        style={
          reducedMotion
            ? undefined
            : {
                transformStyle: 'preserve-3d',
                transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                transition: 'transform 600ms cubic-bezier(0.22, 1, 0.36, 1)',
              }
        }
      >
        {/* FRONT: Portrait, Name, Role */}
        <div
          className="absolute inset-0 rounded-[28px] md:rounded-[36px] overflow-hidden bg-[var(--paper)] border border-[var(--mist)] shadow-[0_1px_1px_rgba(10,13,24,0.04),0_20px_48px_-18px_rgba(10,13,24,0.14)] flex flex-col justify-between"
          style={
            reducedMotion
              ? { opacity: flipped ? 0 : 1, transition: 'opacity 220ms ease', pointerEvents: flipped ? 'none' : 'auto' }
              : { backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }
          }
        >
          <div className="relative flex-1 overflow-hidden">
            <Art
              id={person.id}
              alt={`${person.name} ink-wash portrait`}
              aspectRatio="none"
              className="w-full h-full"
            />
            <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
              <span className="type-mono-label text-[11px] text-[var(--ink)]/75 bg-[var(--paper)]/88 px-3 py-1.5 rounded-full">
                {person.index} / 04
              </span>
              <span className="type-mono-label text-[10px] text-[var(--ultramarine)] bg-[var(--paper)]/92 px-3 py-1.5 rounded-full">
                Tap to turn
              </span>
            </div>
          </div>

          <div className="p-6 md:p-7 bg-[var(--paper)] border-t border-[var(--mist)]/70">
            <h3 className="type-h3 text-[var(--ink)]">{person.name}</h3>
            <p className="mt-1.5 text-[15px] text-[var(--slate)]">{person.role}.</p>
          </div>
        </div>

        {/* BACK: Name, Role, Remembers, Wants */}
        <div
          className="absolute inset-0 rounded-[28px] md:rounded-[36px] overflow-hidden bg-[var(--paper)] border border-[var(--ultramarine)]/25 shadow-[0_1px_1px_rgba(10,13,24,0.04),0_24px_54px_-18px_rgba(42,59,255,0.16)] p-6 md:p-8 flex flex-col justify-between"
          style={
            reducedMotion
              ? { opacity: flipped ? 1 : 0, transition: 'opacity 220ms ease', pointerEvents: flipped ? 'auto' : 'none' }
              : {
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                }
          }
        >
          <div className="flex items-center justify-between gap-3">
            <span className="type-mono-label text-[10px] text-[var(--slate)]">
              {person.accentLabel}
            </span>
            <span
              aria-hidden="true"
              className="w-2.5 h-2.5 rounded-[2px] bg-[var(--cinnabar)] shrink-0"
            />
          </div>

          <div className="space-y-6 my-auto">
            <div>
              <h3 className="type-h3 text-[var(--ink)]">{person.name}</h3>
              <p className="mt-1 text-[14px] text-[var(--slate)]">{person.role}.</p>
            </div>

            <div className="pt-4 border-t border-[var(--mist)]">
              <span className="block type-mono-label text-[10px] text-[var(--ultramarine)] mb-2">
                Remembers
              </span>
              <p className="text-[16px] md:text-[17px] leading-[1.48] text-[var(--ink)]">
                &ldquo;{person.remembers}&rdquo;
              </p>
            </div>

            <div className="pt-4 border-t border-[var(--mist)]">
              <span className="block type-mono-label text-[10px] text-[var(--violet)] mb-2">
                Wants
              </span>
              <p className="text-[16px] md:text-[17px] leading-[1.48] text-[var(--ink)]">
                &ldquo;{person.wants}&rdquo;
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-[var(--mist)]/70">
            <span className="type-mono-label text-[10px] text-[var(--slate-soft)]">
              RECORD · DRAFT
            </span>
            <span className="type-mono-label text-[10px] text-[var(--ink)]">
              Tap to flip back
            </span>
          </div>
        </div>
      </button>
    </div>
  );
};

export const PeopleSection: React.FC<PeopleSectionProps> = ({ sectionIndex = '06' }) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});

  const centersRef = useRef<number[]>([]);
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

  const measureCenters = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const items = Array.from(track.querySelectorAll('[data-person-card]')) as HTMLElement[];
    centersRef.current = items.map((el) => el.offsetLeft);
  }, []);

  useEffect(() => {
    measureCenters();
    const track = trackRef.current;
    if (!track || typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', measureCenters);
      return () => window.removeEventListener('resize', measureCenters);
    }
    const ro = new ResizeObserver(measureCenters);
    ro.observe(track);
    return () => ro.disconnect();
  }, [measureCenters]);

  const syncActiveIndex = useCallback(() => {
    const track = trackRef.current;
    if (!track || !centersRef.current.length) return;
    const left = track.scrollLeft;
    let best = 0;
    let bestDist = Infinity;
    centersRef.current.forEach((pos, idx) => {
      const d = Math.abs(pos - left);
      if (d < bestDist) {
        bestDist = d;
        best = idx;
      }
    });
    setActiveIndex((prev) => (prev === best ? prev : best));
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      if (scrollRafRef.current !== null) return;
      scrollRafRef.current = requestAnimationFrame(() => {
        scrollRafRef.current = null;
        syncActiveIndex();
      });
    };
    track.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      track.removeEventListener('scroll', onScroll);
      if (scrollRafRef.current !== null) cancelAnimationFrame(scrollRafRef.current);
    };
  }, [syncActiveIndex]);

  const scrollToPerson = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(PEOPLE_DATA.length - 1, index));
    const cards = track.querySelectorAll('[data-person-card]');
    const target = cards[clamped] as HTMLElement | undefined;
    if (!target) return;
    track.scrollTo({
      left: target.offsetLeft,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
    setActiveIndex(clamped);
  };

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

  const toggleFlip = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const pad2 = (n: number) => String(n).padStart(2, '0');

  return (
    <section id="world-people" aria-label="People, not props" className="py-14 md:py-24">
      <div className="ark-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
          <SectionHeader
            index={sectionIndex}
            category="Living Characters"
            lead="People, not"
            italicWord="props."
            description="Each person has a personality, goals, relationships and a daily routine. Five to ten like these will live in our first world."
          />

          <div className="flex items-center gap-3 shrink-0">
            <span className="type-mono-label tabular-nums text-[var(--ink)]">
              {pad2(activeIndex + 1)} / 04
            </span>
            <button
              type="button"
              onClick={() => scrollToPerson(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous person"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[var(--mist)] bg-[var(--paper)] text-[var(--ink)] hover:border-[var(--ink)]/30 disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
            >
              <span className="rotate-180 inline-flex">
                <ArrowRightIcon size={16} />
              </span>
            </button>
            <button
              type="button"
              onClick={() => scrollToPerson(activeIndex + 1)}
              disabled={activeIndex === PEOPLE_DATA.length - 1}
              aria-label="Next person"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[var(--mist)] bg-[var(--paper)] text-[var(--ink)] hover:border-[var(--ink)]/30 disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
            >
              <ArrowRightIcon size={16} />
            </button>
          </div>
        </div>

        {/* Swipeable drag + snap track */}
        <div
          ref={trackRef}
          data-cursor="Drag"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          className={`flex items-stretch gap-5 md:gap-7 overflow-x-auto no-scrollbar pb-4 ${
            dragging ? 'cursor-grabbing snap-none select-none' : 'cursor-grab snap-x snap-mandatory'
          }`}
        >
          {PEOPLE_DATA.map((person) => (
            <div
              key={person.id}
              data-person-card
              className="w-[82vw] sm:w-[340px] md:w-[360px] lg:w-[310px] xl:w-[325px] shrink-0 snap-start"
            >
              <PersonFlipCard
                person={person}
                flipped={Boolean(flippedIds[person.id])}
                onToggleFlip={() => toggleFlip(person.id)}
                wasDragged={() => dragState.current.moved}
              />
            </div>
          ))}
        </div>

        <p className="mt-6 text-[13px] text-[var(--slate-soft)]">
          Concept portraits. Names and details are working drafts.
        </p>
      </div>
    </section>
  );
};
