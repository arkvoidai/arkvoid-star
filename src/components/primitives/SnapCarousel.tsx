import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRightIcon } from '../../icons/ArkvoidIcons';
import { useReducedMotion } from '../../lib/lenis';

export interface SnapCarouselProps {
  items: React.ReactNode[];
  ariaLabel?: string;
  itemClassName?: string;
  className?: string;
}

export const SnapCarousel: React.FC<SnapCarouselProps> = ({
  items,
  ariaLabel = 'Slide showcase',
  itemClassName = 'w-[84vw] sm:w-[420px] md:w-[480px]',
  className = '',
}) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragging, setDragging] = useState(false);

  const dragState = useRef({
    isDown: false,
    startX: 0,
    scrollLeft: 0,
    lastX: 0,
    velocity: 0,
    lastTime: 0,
    moved: false,
  });

  const momentumRaf = useRef<number | null>(null);

  const updateActiveFromScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const children = Array.from(track.children) as HTMLElement[];
    if (children.length === 0) return;

    const scrollLeft = track.scrollLeft;
    let closest = 0;
    let bestDist = Infinity;

    children.forEach((child, idx) => {
      const dist = Math.abs(child.offsetLeft - scrollLeft);
      if (dist < bestDist) {
        bestDist = dist;
        closest = idx;
      }
    });

    setActiveIndex(closest);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    track.addEventListener('scroll', updateActiveFromScroll, { passive: true });
    return () => track.removeEventListener('scroll', updateActiveFromScroll);
  }, [updateActiveFromScroll]);

  const scrollToIndex = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track) return;
      const clamped = Math.max(0, Math.min(items.length - 1, index));
      const target = track.children[clamped] as HTMLElement | undefined;
      if (!target) return;
      track.scrollTo({
        left: target.offsetLeft,
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
      setActiveIndex(clamped);
    },
    [items.length, reducedMotion],
  );

  const stopMomentum = () => {
    if (momentumRaf.current !== null) {
      cancelAnimationFrame(momentumRaf.current);
      momentumRaf.current = null;
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const track = trackRef.current;
    if (!track) return;
    stopMomentum();
    dragState.current = {
      isDown: true,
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

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.isDown) return;
    const track = trackRef.current;
    if (!track) return;
    const dx = e.clientX - dragState.current.startX;
    if (Math.abs(dx) > 4) dragState.current.moved = true;

    const now = performance.now();
    const dt = Math.max(1, now - dragState.current.lastTime);
    dragState.current.velocity = (dragState.current.lastX - e.clientX) / dt;
    dragState.current.lastX = e.clientX;
    dragState.current.lastTime = now;

    track.scrollLeft = dragState.current.scrollLeft - dx;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.isDown) return;
    dragState.current.isDown = false;
    setDragging(false);
    const track = trackRef.current;
    if (!track) return;
    if (track.hasPointerCapture(e.pointerId)) {
      track.releasePointerCapture(e.pointerId);
    }

    let vel = dragState.current.velocity * 18;
    if (Math.abs(vel) > 1.5 && !reducedMotion) {
      const glide = () => {
        if (!trackRef.current) return;
        trackRef.current.scrollLeft += vel;
        vel *= 0.92;
        if (Math.abs(vel) > 0.6) {
          momentumRaf.current = requestAnimationFrame(glide);
        } else {
          updateActiveFromScroll();
        }
      };
      momentumRaf.current = requestAnimationFrame(glide);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollToIndex(activeIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollToIndex(activeIndex - 1);
    }
  };

  const pad2 = (n: number) => String(n).padStart(2, '0');

  return (
    <section aria-label={ariaLabel} className={`w-full ${className}`.trim()}>
      <div
        ref={trackRef}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        data-cursor="Drag"
        className={`flex gap-5 md:gap-7 overflow-x-auto no-scrollbar pb-4 focus-visible:outline-2 focus-visible:outline-[var(--ultramarine)] rounded-[36px] ${
          dragging ? 'cursor-grabbing snap-none select-none' : 'cursor-grab snap-x snap-mandatory'
        }`}
      >
        {items.map((node, i) => (
          <div
            key={i}
            className={`shrink-0 snap-start ${itemClassName}`}
            onClickCapture={(e) => {
              if (dragState.current.moved) {
                e.stopPropagation();
                e.preventDefault();
              }
            }}
          >
            {node}
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <span className="type-mono-label tabular-nums text-[var(--ink)]">
            {pad2(activeIndex + 1)} / {pad2(items.length)}
          </span>

          <div
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--paper)] border border-[var(--mist)] px-3 py-2"
            role="tablist"
            aria-label="Carousel pages"
          >
            {items.map((_, i) => {
              const current = i === activeIndex;
              return (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  aria-selected={current}
                  aria-label={`Slide ${i + 1}`}
                  onClick={() => scrollToIndex(i)}
                  className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--ultramarine)] ${
                    current
                      ? 'w-7 bg-[var(--ultramarine)]'
                      : 'w-2.5 bg-[var(--mist)] hover:bg-[var(--slate-soft)]'
                  }`}
                />
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollToIndex(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Previous slide"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[var(--mist)] bg-[var(--paper)] text-[var(--ink)] hover:border-[var(--ink)]/30 disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
          >
            <span className="rotate-180 inline-flex">
              <ArrowRightIcon size={16} />
            </span>
          </button>
          <button
            type="button"
            onClick={() => scrollToIndex(activeIndex + 1)}
            disabled={activeIndex === items.length - 1}
            aria-label="Next slide"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[var(--mist)] bg-[var(--paper)] text-[var(--ink)] hover:border-[var(--ink)]/30 disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
          >
            <ArrowRightIcon size={16} />
          </button>
        </div>
      </div>
    </section>
  );
};
