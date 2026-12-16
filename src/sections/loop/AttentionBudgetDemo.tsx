import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Card } from '../../components/primitives';
import { useReducedMotion } from '../../lib/lenis';
import { setBudgetYou, useLoopState } from './loopStore';

interface CharacterDot {
  hx: number;
  hy: number;
  phase: number;
  speed: number;
  amp: number;
}

const TOTAL_DOTS = 200;
const ATTENTION_RADIUS = 0.165;

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildDots(): CharacterDot[] {
  const rng = mulberry32(90421);
  const dots: CharacterDot[] = [];

  // Exactly 6 characters naturally positioned inside ATTENTION_RADIUS at default (0.5, 0.5)
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2 + rng() * 0.45;
    const dist = 0.055 + rng() * 0.085;
    dots.push({
      hx: 0.5 + Math.cos(angle) * dist,
      hy: 0.5 + Math.sin(angle) * dist,
      phase: rng() * Math.PI * 2,
      speed: 0.5 + rng() * 0.6,
      amp: 0.004,
    });
  }

  // Remaining 194 characters distributed organically across the region outside center radius
  while (dots.length < TOTAL_DOTS) {
    const x = 0.05 + rng() * 0.9;
    const y = 0.08 + rng() * 0.84;
    const dx = x - 0.5;
    const dy = y - 0.5;
    if (Math.hypot(dx, dy) < ATTENTION_RADIUS + 0.03) continue;
    dots.push({
      hx: x,
      hy: y,
      phase: rng() * Math.PI * 2,
      speed: 0.4 + rng() * 0.7,
      amp: 0.005,
    });
  }

  return dots;
}

export const AttentionBudgetDemo: React.FC = () => {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = useReducedMotion();
  const { budgetYou } = useLoopState();

  const [inView, setInView] = useState(true);
  const [dragging, setDragging] = useState(false);
  const [counts, setCounts] = useState({ full: 6, routine: 194 });

  const youRef = useRef(budgetYou);
  youRef.current = budgetYou;

  const dots = useMemo(() => buildDots(), []);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const drawStaticRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = wrap.clientWidth;
    let height = wrap.clientHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      if (!wrap || !canvas) return;
      width = wrap.clientWidth;
      height = wrap.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
    };
    resize();

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    ro?.observe(wrap);

    let raf = 0;
    const startTime = performance.now();

    const drawFrame = (now: number) => {
      const elapsed = reducedMotion ? 0 : (now - startTime) / 1000;
      const you = youRef.current;
      const minDim = Math.min(width, height);
      const radiusPx = ATTENTION_RADIUS * Math.max(width, height * 1.15);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // Subtle architectural grid lines
      ctx.strokeStyle = 'rgba(228, 232, 242, 0.9)';
      ctx.lineWidth = 1;
      const step = Math.max(36, Math.round(width / 12));
      for (let gx = step; gx < width; gx += step) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
        ctx.stroke();
      }
      for (let gy = step; gy < height; gy += step) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
        ctx.stroke();
      }

      const yx = you.x * width;
      const yy = you.y * height;

      // Attention field halo around "You"
      const fieldGrad = ctx.createRadialGradient(yx, yy, 6, yx, yy, radiusPx * 1.25);
      fieldGrad.addColorStop(0, 'rgba(42, 59, 255, 0.14)');
      fieldGrad.addColorStop(0.65, 'rgba(156, 196, 255, 0.10)');
      fieldGrad.addColorStop(1, 'rgba(244, 245, 248, 0)');
      ctx.fillStyle = fieldGrad;
      ctx.beginPath();
      ctx.arc(yx, yy, radiusPx * 1.25, 0, Math.PI * 2);
      ctx.fill();

      // Attention boundary ring
      ctx.strokeStyle = 'rgba(42, 59, 255, 0.28)';
      ctx.setLineDash([5, 6]);
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(yx, yy, radiusPx, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      let nearCount = 0;

      // 200 character dots
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const ox = d.hx + Math.cos(elapsed * d.speed + d.phase) * d.amp;
        const oy = d.hy + Math.sin(elapsed * d.speed * 0.9 + d.phase) * d.amp;
        const px = ox * width;
        const py = oy * height;
        const dist = Math.hypot(px - yx, py - yy);
        const isNear = dist <= radiusPx;

        if (isNear) {
          nearCount++;
          // Hairline tether to "You"
          ctx.strokeStyle = 'rgba(42, 59, 255, 0.25)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(yx, yy);
          ctx.lineTo(px, py);
          ctx.stroke();

          // Sky glow ring
          ctx.fillStyle = 'rgba(156, 196, 255, 0.55)';
          ctx.beginPath();
          ctx.arc(px, py, 8.5, 0, Math.PI * 2);
          ctx.fill();

          // Ultramarine full-attention dot
          ctx.fillStyle = '#2A3BFF';
          ctx.beginPath();
          ctx.arc(px, py, 4.4, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Far routine dot (dim)
          ctx.fillStyle = 'rgba(138, 147, 166, 0.45)';
          ctx.beginPath();
          ctx.arc(px, py, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Draggable "You" marker
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#0A0D18';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(yx, yy, Math.max(12, minDim * 0.036), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#E5482F';
      ctx.beginPath();
      ctx.arc(yx, yy, 4.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#0A0D18';
      ctx.font = '600 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('YOU', yx, yy - 18);

      setCounts((prev) =>
        prev.full === nearCount ? prev : { full: nearCount, routine: TOTAL_DOTS - nearCount },
      );
    };

    drawStaticRef.current = () => drawFrame(performance.now());

    const loop = (now: number) => {
      drawFrame(now);
      if (inView && !reducedMotion) {
        raf = requestAnimationFrame(loop);
      }
    };

    drawFrame(startTime);
    if (inView && !reducedMotion) {
      raf = requestAnimationFrame(loop);
    }

    return () => {
      drawStaticRef.current = null;
      cancelAnimationFrame(raf);
      ro?.disconnect();
    };
  }, [dots, inView, reducedMotion]);

  useEffect(() => {
    if (reducedMotion || !inView) {
      drawStaticRef.current?.();
    }
  }, [budgetYou, reducedMotion, inView]);

  const updatePointerPos = (clientX: number, clientY: number) => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const rect = wrap.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    setBudgetYou((clientX - rect.left) / rect.width, (clientY - rect.top) / rect.height);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = 0.04;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setBudgetYou(budgetYou.x + step, budgetYou.y);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setBudgetYou(budgetYou.x - step, budgetYou.y);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setBudgetYou(budgetYou.x, budgetYou.y - step);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setBudgetYou(budgetYou.x, budgetYou.y + step);
    }
  };

  return (
    <Card
      radius="panel"
      className="p-6 sm:p-8 md:p-10 border border-[var(--mist)] bg-[var(--paper)]"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-6">
        <div className="space-y-2 max-w-[58ch]">
          <div className="flex items-center gap-2.5">
            <span
              className="w-2 h-2 rounded-[2px] bg-[var(--ultramarine)] shrink-0"
              aria-hidden="true"
            />
            <span className="type-mono-label text-[var(--slate)]">
              Attention Budget · Drag &ldquo;You&rdquo; across 200 characters
            </span>
          </div>
          <h3 className="type-h3 text-[var(--ink)]">
            Full thinking stays local. The rest of the world runs on routine.
          </h3>
        </div>

        {/* Live Cost Meter */}
        <div
          aria-live="polite"
          className="rounded-[20px] bg-[var(--porcelain)] border border-[var(--mist)] px-4 py-3 flex flex-wrap items-center gap-3 shrink-0"
        >
          <span className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[var(--ink)] tabular-nums">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--ultramarine)]" aria-hidden="true" />
            Full thinking: {counts.full} characters
          </span>
          <span aria-hidden="true" className="text-[var(--slate-soft)]">
            ·
          </span>
          <span className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[var(--slate)] tabular-nums">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--slate-soft)]/50" aria-hidden="true" />
            Routine: {counts.routine} characters
          </span>
        </div>
      </div>

      {/* 200-dot Canvas Stage */}
      <div
        ref={wrapRef}
        role="application"
        tabIndex={0}
        aria-label={`Attention budget field with 200 character dots. Currently ${counts.full} in full thinking and ${counts.routine} on routine. Drag or use arrow keys to move You.`}
        data-cursor="Drag"
        onKeyDown={handleKeyDown}
        onPointerDown={(e) => {
          setDragging(true);
          e.currentTarget.setPointerCapture(e.pointerId);
          updatePointerPos(e.clientX, e.clientY);
        }}
        onPointerMove={(e) => {
          if (!dragging) return;
          updatePointerPos(e.clientX, e.clientY);
        }}
        onPointerUp={(e) => {
          setDragging(false);
          if (e.currentTarget.hasPointerCapture(e.pointerId)) {
            e.currentTarget.releasePointerCapture(e.pointerId);
          }
        }}
        onPointerCancel={() => setDragging(false)}
        className={`relative w-full h-[290px] sm:h-[340px] rounded-[24px] bg-[var(--porcelain)] border border-[var(--mist)] overflow-hidden touch-none focus-visible:outline-2 focus-visible:outline-[var(--ultramarine)] ${
          dragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <span className="type-mono-label text-[11px] text-[var(--slate)]">
          Illustrative. Real numbers come from our tests.
        </span>
        <button
          type="button"
          onClick={() => setBudgetYou(0.5, 0.5)}
          className="min-h-[36px] px-3 rounded-full border border-[var(--mist)] text-[12px] font-medium text-[var(--ink)] hover:border-[var(--ink)]/30 cursor-pointer"
        >
          Center marker
        </button>
      </div>
    </Card>
  );
};
