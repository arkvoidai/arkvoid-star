import React, { useCallback, useEffect, useRef, useState } from 'react';
import { RidgeScene } from '../../art/scene';
import { Card, Chip, SectionHeader } from '../../components/primitives';
import { ArrowRightIcon } from '../../icons/ArkvoidIcons';
import { useReducedMotion } from '../../lib/lenis';
import { GlassesConceptHero } from './GlassesConceptHero';

export interface PlatformSectionProps {
  sectionIndex?: string;
}

interface PlatformCardSpec {
  id: 'browser' | 'phone' | 'headset' | 'glasses';
  index: string;
  name: string;
  line: string;
  status: 'In build' | 'Exploring' | 'Concept';
}

const PLATFORM_CARDS: PlatformCardSpec[] = [
  {
    id: 'browser',
    index: '01',
    name: 'Browser',
    line: 'Open a tab and step in. No download.',
    status: 'In build',
  },
  {
    id: 'phone',
    index: '02',
    name: 'Phone',
    line: 'The same world in your pocket, built for touch.',
    status: 'In build',
  },
  {
    id: 'headset',
    index: '03',
    name: 'Headset',
    line: 'Try one scene on a headset that already exists, and see if it adds anything real.',
    status: 'Exploring',
  },
  {
    id: 'glasses',
    index: '04',
    name: 'Glasses',
    line: 'A lighter way to carry the world.',
    status: 'Concept',
  },
];

const PlatformMiniRender: React.FC<{ id: PlatformCardSpec['id'] }> = ({ id }) => {
  if (id === 'browser') {
    return (
      <div className="w-full h-full rounded-[20px] bg-[#0B0F1E] p-2.5 flex flex-col shadow-inner">
        <div className="flex items-center justify-between px-2.5 py-1.5 bg-[var(--paper)] rounded-t-[12px] border-b border-[var(--mist)]">
          <div className="flex items-center gap-1" aria-hidden="true">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--mist)]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--mist)]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--mist)]" />
          </div>
          <span className="type-mono-label text-[9px] text-[var(--slate)]">arkvoid.com</span>
          <span className="w-2 h-2 rounded-[1.5px] bg-[var(--cinnabar)]" aria-hidden="true" />
        </div>
        <div className="flex-1 rounded-b-[12px] overflow-hidden">
          <RidgeScene
            seed="platform-browser-mini"
            palette="mist-valleys"
            mist={0.6}
            sun="seal"
            clouds={0.5}
            ridges={5}
            motif="mist-valleys"
          />
        </div>
      </div>
    );
  }

  if (id === 'phone') {
    return (
      <div className="w-full h-full flex items-center justify-center bg-[var(--porcelain)] rounded-[20px] p-3">
        <div className="h-full aspect-[9/17.5] rounded-[26px] bg-[#0B0F1E] p-[5px] shadow-[0_14px_30px_-10px_rgba(10,13,24,0.3)]">
          <div className="w-full h-full rounded-[21px] overflow-hidden bg-[var(--paper)] flex flex-col">
            <div className="py-1.5 flex justify-center">
              <span className="w-10 h-2.5 rounded-full bg-[#0A0D18]" />
            </div>
            <div className="flex-1 overflow-hidden">
              <RidgeScene
                seed="platform-phone-mini"
                palette="sect-courtyard"
                mist={0.5}
                sun="sun"
                clouds={0.4}
                ridges={5}
                motif="sect-courtyard"
              />
            </div>
            <div className="py-1.5 flex justify-center bg-[var(--paper)]">
              <span className="w-10 h-1 rounded-full bg-[var(--ink)]/20" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (id === 'headset') {
    return (
      <svg
        viewBox="0 0 300 210"
        className="w-full h-full rounded-[20px] bg-[var(--porcelain)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="hs-visor" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1A2246" />
            <stop offset="50%" stopColor="#0B0F1E" />
            <stop offset="100%" stopColor="#2A3BFF" stopOpacity="0.85" />
          </linearGradient>
        </defs>
        {/* Spatial orbital arc */}
        <ellipse
          cx="150"
          cy="108"
          rx="116"
          ry="46"
          fill="none"
          stroke="#2A3BFF"
          strokeOpacity="0.22"
          strokeWidth="1.3"
          strokeDasharray="5 6"
        />
        {/* Head strap silhouette */}
        <path
          d="M 56 108 C 56 68, 244 68, 244 108"
          fill="none"
          stroke="#8A93A6"
          strokeOpacity="0.45"
          strokeWidth="10"
          strokeLinecap="round"
        />
        {/* Headset front visor shell */}
        <path
          d="M 74 96 Q 150 76 226 96 Q 238 122 224 148 Q 180 156 160 140 Q 150 132 140 140 Q 120 156 76 148 Q 62 122 74 96 Z"
          fill="url(#hs-visor)"
          stroke="#9CC4FF"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        {/* Twin subtle optical reflections */}
        <ellipse cx="116" cy="116" rx="22" ry="13" fill="#9CC4FF" fillOpacity="0.16" />
        <ellipse cx="184" cy="116" rx="22" ry="13" fill="#9CC4FF" fillOpacity="0.16" />
        <path
          d="M 92 98 Q 150 86 208 98"
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity="0.35"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // Glasses silhouette SVG
  return (
    <svg
      viewBox="0 0 300 210"
      className="w-full h-full rounded-[20px] bg-[var(--porcelain)]"
      aria-hidden="true"
    >
      <path
        d="M 52 94 L 116 80"
        stroke="#8A93A6"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <rect
        x="48"
        y="94"
        width="82"
        height="48"
        rx="16"
        fill="#2A3BFF"
        fillOpacity="0.08"
        stroke="#0A0D18"
        strokeOpacity="0.72"
        strokeWidth="3"
      />
      <rect
        x="164"
        y="92"
        width="82"
        height="48"
        rx="16"
        fill="#2A3BFF"
        fillOpacity="0.08"
        stroke="#0A0D18"
        strokeOpacity="0.72"
        strokeWidth="3"
      />
      <path
        d="M 130 104 Q 147 96 164 103"
        fill="none"
        stroke="#0A0D18"
        strokeOpacity="0.72"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M 246 98 L 272 90"
        stroke="#0A0D18"
        strokeOpacity="0.72"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {/* Quiet lens reticle */}
      <circle cx="205" cy="116" r="10" fill="#9CC4FF" fillOpacity="0.32" />
      <circle cx="205" cy="116" r="3" fill="#2A3BFF" />
    </svg>
  );
};

export const PlatformSection: React.FC<PlatformSectionProps> = ({ sectionIndex = '09' }) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragging, setDragging] = useState(false);

  const dragState = useRef({
    down: false,
    startX: 0,
    scrollLeft: 0,
    lastX: 0,
    velocity: 0,
    lastTime: 0,
  });
  const momentumRaf = useRef<number | null>(null);
  const offsetsRef = useRef<number[]>([]);

  const measureOffsets = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const cards = Array.from(track.querySelectorAll('[data-platform-card]')) as HTMLElement[];
    offsetsRef.current = cards.map((c) => c.offsetLeft);
  }, []);

  useEffect(() => {
    measureOffsets();
    const track = trackRef.current;
    if (!track || typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', measureOffsets);
      return () => window.removeEventListener('resize', measureOffsets);
    }
    const ro = new ResizeObserver(measureOffsets);
    ro.observe(track);
    return () => ro.disconnect();
  }, [measureOffsets]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const left = track.scrollLeft;
        let best = 0;
        let bestDist = Infinity;
        offsetsRef.current.forEach((off, idx) => {
          const d = Math.abs(off - left);
          if (d < bestDist) {
            bestDist = d;
            best = idx;
          }
        });
        setActiveIndex(best);
      });
    };
    track.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      track.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const scrollToIndex = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(PLATFORM_CARDS.length - 1, index));
    const target = track.querySelectorAll('[data-platform-card]')[clamped] as HTMLElement | undefined;
    if (!target) return;
    track.scrollTo({
      left: target.offsetLeft,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
    setActiveIndex(clamped);
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const track = trackRef.current;
    if (!track) return;
    if (momentumRaf.current) cancelAnimationFrame(momentumRaf.current);
    dragState.current = {
      down: true,
      startX: e.clientX,
      scrollLeft: track.scrollLeft,
      lastX: e.clientX,
      velocity: 0,
      lastTime: performance.now(),
    };
    setDragging(true);
    track.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.down || !trackRef.current) return;
    const dx = e.clientX - dragState.current.startX;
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
          momentumRaf.current = requestAnimationFrame(glide);
        }
      };
      momentumRaf.current = requestAnimationFrame(glide);
    }
  };

  return (
    <section id="platform" aria-label="Platform" className="ark-container py-14 md:py-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
        <SectionHeader
          index={sectionIndex}
          category="Platform"
          lead="Software first. Hardware when it"
          italicWord="earns"
          continuation="its place."
          description="Arkvoid starts in a browser and on your phone. We will test headsets and glasses on devices that already exist. Our own glasses are a design concept, not a product."
        />

        <div className="flex items-center gap-3 shrink-0">
          <span className="type-mono-label tabular-nums text-[var(--slate)]">
            0{activeIndex + 1} / 04
          </span>
          <button
            type="button"
            onClick={() => scrollToIndex(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Previous surface"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[var(--mist)] bg-[var(--paper)] text-[var(--ink)] disabled:opacity-35 cursor-pointer"
          >
            <span className="rotate-180 inline-flex">
              <ArrowRightIcon size={16} />
            </span>
          </button>
          <button
            type="button"
            onClick={() => scrollToIndex(activeIndex + 1)}
            disabled={activeIndex === PLATFORM_CARDS.length - 1}
            aria-label="Next surface"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[var(--mist)] bg-[var(--paper)] text-[var(--ink)] disabled:opacity-35 cursor-pointer"
          >
            <ArrowRightIcon size={16} />
          </button>
        </div>
      </div>

      {/* Four tall cards in a draggable slider */}
      <div
        ref={trackRef}
        data-cursor="Drag"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className={`flex items-stretch gap-5 md:gap-6 overflow-x-auto no-scrollbar pb-3 ${
          dragging ? 'cursor-grabbing snap-none select-none' : 'cursor-grab snap-x snap-mandatory'
        }`}
      >
        {PLATFORM_CARDS.map((card) => (
          <div
            key={card.id}
            data-platform-card
            className="w-[82vw] sm:w-[340px] md:w-[360px] lg:w-[310px] xl:w-[325px] shrink-0 snap-start"
          >
            <Card
              radius="card"
              className="h-full min-h-[430px] p-6 border border-[var(--mist)] bg-[var(--paper)] flex flex-col justify-between gap-6"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="type-mono-label text-[11px] text-[var(--slate)] tabular-nums">
                  {card.index}
                </span>
                <Chip
                  tone={card.status === 'In build' ? 'ultramarine' : card.status === 'Concept' ? 'cinnabar' : 'neutral'}
                  sealMark={card.status === 'Concept'}
                >
                  {card.status}
                </Chip>
              </div>

              <div className="w-full aspect-[4/3]">
                <PlatformMiniRender id={card.id} />
              </div>

              <div>
                <h3 className="type-h3 text-[var(--ink)]">{card.name}</h3>
                <p className="mt-2.5 text-[15px] leading-[1.5] text-[var(--slate)]">
                  {card.line}
                </p>
              </div>
            </Card>
          </div>
        ))}
      </div>

      <GlassesConceptHero />
    </section>
  );
};
