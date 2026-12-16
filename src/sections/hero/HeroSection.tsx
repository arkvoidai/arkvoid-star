import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Button, Counter, Squircle } from '../../components/primitives';
import { IPhone16Pro } from '../../components/devices/IPhone16Pro';
import { useLenisScroll, useReducedMotion } from '../../lib/lenis';
import { useViewNavigate } from '../../lib/navigation';
import { AuroraShaderCanvas } from './AuroraShaderCanvas';
import { MountainRidges } from './MountainRidges';

const ARK_CURVE = [0.22, 1, 0.36, 1] as const;

const DESIGN_FACT_STATS = [
  {
    value: 9,
    label: 'Realms in the first world (6 charted)',
  },
  {
    value: 1,
    label: 'World record shared by every device',
  },
  {
    value: 3,
    label: 'Layers: World, Engine, Device',
  },
] as const;

export const HeroSection: React.FC = () => {
  const heroWrapRef = useRef<HTMLDivElement | null>(null);
  const statsTrackRef = useRef<HTMLDivElement | null>(null);
  const navigate = useViewNavigate();
  const { scrollTo } = useLenisScroll();
  const reducedMotion = useReducedMotion();

  const [inView, setInView] = useState(true);
  const [desktopFinePointer, setDesktopFinePointer] = useState(false);
  const [isDesktopWidth, setIsDesktopWidth] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : false,
  );
  const [draggingStats, setDraggingStats] = useState(false);

  const statsDrag = useRef({
    down: false,
    startX: 0,
    scrollLeft: 0,
    lastX: 0,
    velocity: 0,
    lastTime: 0,
    raf: 0,
  });

  // Desktop-only pointer-driven ±4deg tilt (disabled on touch and reduced-motion)
  const tiltRx = useMotionValue(0);
  const tiltRy = useMotionValue(0);
  const smoothRx = useSpring(tiltRx, { stiffness: 180, damping: 24 });
  const smoothRy = useSpring(tiltRy, { stiffness: 180, damping: 24 });

  // Subtle depth parallax for orbiting context cards on desktop
  const card1Px = useTransform(smoothRy, (v) => v * 1.6);
  const card1Py = useTransform(smoothRx, (v) => -v * 1.6);
  const card2Px = useTransform(smoothRy, (v) => v * 2.5);
  const card2Py = useTransform(smoothRx, (v) => -v * 2.5);
  const card3Px = useTransform(smoothRy, (v) => v * 3.1);
  const card3Py = useTransform(smoothRx, (v) => -v * 3.1);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const syncPointer = () => setDesktopFinePointer(mq.matches);
    const syncWidth = () => setIsDesktopWidth(window.innerWidth >= 1024);
    syncPointer();
    syncWidth();
    mq.addEventListener('change', syncPointer);
    window.addEventListener('resize', syncWidth);
    return () => {
      mq.removeEventListener('change', syncPointer);
      window.removeEventListener('resize', syncWidth);
    };
  }, []);

  useEffect(() => {
    const el = heroWrapRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.02 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const canTiltDesktop = isDesktopWidth && desktopFinePointer && !reducedMotion && inView;
  const shouldFloat = inView && !reducedMotion;

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!canTiltDesktop || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    tiltRx.set(-ny * 4);
    tiltRy.set(nx * 4);
  };

  const handleHeroPointerLeave = () => {
    tiltRx.set(0);
    tiltRy.set(0);
  };

  const onStatsPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const el = statsTrackRef.current;
    if (!el) return;
    cancelAnimationFrame(statsDrag.current.raf);
    statsDrag.current = {
      down: true,
      startX: e.clientX,
      scrollLeft: el.scrollLeft,
      lastX: e.clientX,
      velocity: 0,
      lastTime: performance.now(),
      raf: 0,
    };
    setDraggingStats(true);
    el.setPointerCapture(e.pointerId);
  };

  const onStatsPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!statsDrag.current.down || !statsTrackRef.current) return;
    const dx = e.clientX - statsDrag.current.startX;
    const now = performance.now();
    const dt = Math.max(1, now - statsDrag.current.lastTime);
    statsDrag.current.velocity = (statsDrag.current.lastX - e.clientX) / dt;
    statsDrag.current.lastX = e.clientX;
    statsDrag.current.lastTime = now;
    statsTrackRef.current.scrollLeft = statsDrag.current.scrollLeft - dx;
  };

  const onStatsPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!statsDrag.current.down || !statsTrackRef.current) return;
    statsDrag.current.down = false;
    setDraggingStats(false);
    if (statsTrackRef.current.hasPointerCapture(e.pointerId)) {
      statsTrackRef.current.releasePointerCapture(e.pointerId);
    }
    let vel = statsDrag.current.velocity * 18;
    if (Math.abs(vel) > 1.5 && !reducedMotion) {
      const glide = () => {
        if (!statsTrackRef.current) return;
        statsTrackRef.current.scrollLeft += vel;
        vel *= 0.91;
        if (Math.abs(vel) > 0.6) {
          statsDrag.current.raf = requestAnimationFrame(glide);
        }
      };
      statsDrag.current.raf = requestAnimationFrame(glide);
    }
  };

  return (
    <section
      ref={heroWrapRef}
      aria-label="Arkvoid introduction"
      onPointerMove={handleHeroPointerMove}
      onPointerLeave={handleHeroPointerLeave}
      className="-mt-24 md:-mt-28 px-2.5 sm:px-3 pt-2.5 sm:pt-3 pb-10 md:pb-16"
    >
      <div className="relative mx-auto max-w-[1440px]">
        <Squircle
          radius="panel"
          className="relative min-h-[calc(100svh-24px)] flex flex-col justify-between bg-[var(--porcelain)] shadow-[0_1px_1px_rgba(10,13,24,0.04),0_18px_44px_-12px_rgba(10,13,24,0.10),0_40px_90px_-28px_rgba(42,59,255,0.14)] border border-white/80 ark-grain"
        >
          {/* Background aurora shader, porcelain contrast gradient, and 5-layer ridgelines */}
          <div className="absolute inset-0 overflow-hidden squircle-panel pointer-events-none">
            <AuroraShaderCanvas />

            {/* Soft porcelain gradient keeping headline/body contrast > 4.5:1 */}
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(244,245,248,0.92) 0%, rgba(244,245,248,0.78) 50%, rgba(244,245,248,0.16) 85%, rgba(244,245,248,0) 100%)',
              }}
            />

            <MountainRidges />
          </div>

          {/* Main Hero Row: Left headline block (+ desktop stats), Right iPhone + orbiting context cards */}
          <div className="relative z-20 ark-container pt-[96px] sm:pt-[104px] md:pt-[116px] pb-0 lg:pb-10 flex-1 flex flex-col lg:flex-row lg:items-center lg:justify-between lg:gap-10">
            {/* LEFT COLUMN: Copy + CTA + Trust Chips + Desktop Stat Cards */}
            <div className="w-full lg:w-[56%] xl:w-[58%]">
              {/* Status pill */}
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reducedMotion ? 0.15 : 0.42,
                  delay: reducedMotion ? 0 : 0.08,
                  ease: ARK_CURVE,
                }}
                className="mb-4 md:mb-6"
              >
                <span className="inline-flex items-center gap-2 rounded-full bg-[var(--paper)]/94 backdrop-blur-md border border-white px-3.5 py-1.5 text-[12px] md:text-[13px] font-medium text-[var(--ink)] shadow-[0_2px_12px_-4px_rgba(10,13,24,0.08)]">
                  <span
                    aria-hidden="true"
                    className="w-2 h-2 rounded-[2px] bg-[var(--cinnabar)] shrink-0"
                  />
                  <span>In build · Season 0 · Founder-led</span>
                </span>
              </motion.div>

              {/* H1 */}
              <h1
                className="font-semibold tracking-[-0.04em] leading-[0.95] text-[var(--ink)]"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(34px, 5.6vw, 84px)',
                }}
              >
                <span className="block overflow-hidden pb-1">
                  <motion.span
                    className="block"
                    initial={reducedMotion ? false : { y: '108%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: reducedMotion ? 0.15 : 0.7,
                      delay: reducedMotion ? 0 : 0.14,
                      ease: ARK_CURVE,
                    }}
                  >
                    Enter a fantasy world
                  </motion.span>
                </span>

                <span className="block overflow-hidden pb-1.5">
                  <motion.span
                    className="inline-flex flex-wrap items-baseline gap-x-[0.22em] gap-y-1.5"
                    initial={reducedMotion ? false : { y: '108%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: reducedMotion ? 0.15 : 0.7,
                      delay: reducedMotion ? 0 : 0.23,
                      ease: ARK_CURVE,
                    }}
                  >
                    <span>that</span>
                    <span className="relative inline-flex items-center px-[0.26em] py-[0.04em] rounded-full overflow-hidden align-baseline">
                      <motion.span
                        aria-hidden="true"
                        initial={reducedMotion ? false : { scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{
                          duration: reducedMotion ? 0.1 : 0.52,
                          delay: reducedMotion ? 0 : 0.4,
                          ease: ARK_CURVE,
                        }}
                        style={{ transformOrigin: '0% 50%' }}
                        className="absolute inset-0 bg-[var(--night)] rounded-full"
                      />
                      <span className="relative z-10 text-[var(--paper)] whitespace-nowrap">
                        keeps{' '}
                        <em className="type-serif-accent not-italic font-normal text-[var(--sky)]">
                          living
                        </em>
                      </span>
                    </span>
                    <span>without you.</span>
                  </motion.span>
                </span>
              </h1>

              {/* Sub paragraph */}
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reducedMotion ? 0.15 : 0.55,
                  delay: reducedMotion ? 0 : 0.52,
                  ease: ARK_CURVE,
                }}
                className="mt-4 md:mt-6 max-w-[58ch] space-y-2"
              >
                <p className="text-[15.5px] sm:text-[17px] md:text-[18px] leading-[1.48] text-[var(--ink)]">
                  Arkvoid is a cultivation world you can walk into: sects, immortals and spirit
                  beasts, played by AI characters who remember what you did, live their own days
                  while you&apos;re offline, and have moved on by the time you return.
                </p>
                <p className="text-[13.5px] md:text-[15px] leading-[1.45] text-[var(--slate)]">
                  Think of a fantasy novel where the characters actually remember you, running 24
                  hours a day.
                </p>
              </motion.div>

              {/* Buttons */}
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reducedMotion ? 0.15 : 0.52,
                  delay: reducedMotion ? 0 : 0.6,
                  ease: ARK_CURVE,
                }}
                className="mt-5 md:mt-7 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3"
              >
                <Button
                  variant="primary"
                  size="lg"
                  className="w-full sm:w-auto justify-between sm:justify-center"
                  onClick={() => navigate('/waitlist')}
                  cursorLabel="Open"
                >
                  Join the waitlist
                </Button>

                <Button
                  variant="secondary"
                  size="lg"
                  arrow={false}
                  className="w-full sm:w-auto"
                  onClick={() => scrollTo('#memory-loop')}
                >
                  Watch a day pass
                </Button>
              </motion.div>

              {/* Animated mouse-wheel-free scroll cue under buttons (mobile/tablet) */}
              <div className="mt-6 lg:hidden flex items-center gap-3">
                <div
                  aria-hidden="true"
                  className="relative w-[1px] h-7 bg-[var(--ink)]/20 overflow-hidden"
                >
                  <motion.span
                    className="absolute left-[-2px] top-0 w-[5px] h-[5px] rounded-full bg-[var(--ultramarine)]"
                    animate={shouldFloat ? { y: [0, 22, 0] } : { y: 0 }}
                    transition={
                      shouldFloat
                        ? { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
                        : { duration: 0 }
                    }
                  />
                </div>
                <span className="type-mono-label text-[11px] text-[var(--slate)]">
                  Scroll to enter
                </span>
              </div>

              {/* Trust chips row */}
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reducedMotion ? 0.15 : 0.48,
                  delay: reducedMotion ? 0 : 0.68,
                  ease: ARK_CURVE,
                }}
                className="mt-8 sm:mt-10 lg:mt-6 overflow-x-auto no-scrollbar mask-fade-x pr-8"
              >
                <div className="flex flex-nowrap items-center gap-2 w-max text-[12.5px] sm:text-[13px] font-medium text-[var(--slate)]">
                  <span className="px-3 py-1 rounded-full bg-[var(--paper)]/94 border border-white text-[var(--ink)] whitespace-nowrap shrink-0">
                    Browser + phone first
                  </span>
                  <span aria-hidden="true" className="text-[var(--slate-soft)] shrink-0">
                    ·
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[var(--paper)]/94 border border-white text-[var(--ink)] whitespace-nowrap shrink-0">
                    Spatial devices next
                  </span>
                  <span aria-hidden="true" className="text-[var(--slate-soft)] shrink-0">
                    ·
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[var(--paper)]/94 border border-white text-[var(--ink)] whitespace-nowrap shrink-0">
                    Solo-founded, co-builders welcome
                  </span>
                </div>
              </motion.div>

              {/* Desktop connected --night stat cards */}
              <div className="hidden lg:flex items-stretch mt-8 max-w-[560px]">
                {DESIGN_FACT_STATS.map((stat, idx) => (
                  <React.Fragment key={stat.label}>
                    <motion.div
                      initial={reducedMotion ? false : { opacity: 0, scale: 0.94, y: 12 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{
                        duration: reducedMotion ? 0.15 : 0.42,
                        delay: reducedMotion ? 0 : 0.82 + idx * 0.04,
                        ease: ARK_CURVE,
                      }}
                      className="relative flex-1 rounded-[24px] bg-[var(--night)] text-[var(--paper)] px-4 py-4 border border-white/12 shadow-[0_18px_40px_-14px_rgba(10,13,24,0.38)] flex flex-col justify-between"
                    >
                      <div className="h-[62px] flex items-end overflow-hidden">
                        <span
                          className="text-[64px] leading-[0.88] font-semibold tracking-[-0.04em] text-[var(--paper)] tabular-nums select-none"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          <Counter value={stat.value} />
                        </span>
                      </div>
                      <p className="mt-2.5 text-[12px] leading-[1.35] text-[var(--slate-soft)]">
                        {stat.label}
                      </p>
                    </motion.div>

                    {idx < DESIGN_FACT_STATS.length - 1 ? (
                      <div
                        aria-hidden="true"
                        className="flex items-center justify-center px-1 shrink-0"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--ink)]/40" />
                        <span className="w-3 h-[1px] bg-[var(--ink)]/25" />
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--ink)]/40" />
                      </div>
                    ) : null}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* RIGHT COLUMN / MOBILE STAGE: Single iPhone (64vw max-280px mobile, 300px desktop) + 3 orbiting context cards */}
            {/* Mobile: 24px below chips row, overlaps panel bottom edge by 32px (<=40px) */}
            <div
              className="relative w-full lg:w-[40%] xl:w-[39%] mt-[24px] lg:mt-0 -mb-8 lg:mb-0 flex items-center justify-center"
              style={isDesktopWidth ? { perspective: '1200px' } : undefined}
            >
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={
                  reducedMotion
                    ? { duration: 0.16 }
                    : { type: 'spring', stiffness: 90, damping: 18, delay: 0.55 }
                }
                style={
                  canTiltDesktop
                    ? { rotateX: smoothRx, rotateY: smoothRy, transformStyle: 'preserve-3d' }
                    : undefined
                }
                className="relative w-full flex items-center justify-center"
              >
                {/* Centered Phone Container: 64vw (max 280px) mobile/tablet, 300px desktop */}
                <div className="relative w-[64vw] max-w-[280px] lg:w-[300px] lg:max-w-[300px]">
                  {/* Card 1: Top-left (partly behind the phone z-10), 7s float loop */}
                  <motion.div
                    aria-hidden="true"
                    style={
                      canTiltDesktop
                        ? { x: card1Px, y: card1Py }
                        : undefined
                    }
                    className="pointer-events-none absolute top-[26px] sm:top-[36px] lg:top-[44px] -left-[64px] sm:-left-[84px] lg:-left-[78px] z-10"
                  >
                    <motion.div
                      animate={shouldFloat ? { y: [-5, 5, -5] } : { y: 0 }}
                      transition={
                        shouldFloat
                          ? { duration: 7, repeat: Infinity, ease: 'easeInOut' }
                          : { duration: 0 }
                      }
                      className="w-[88px] sm:w-auto sm:max-w-[164px] rounded-[20px] bg-[var(--paper)]/96 px-2 py-2 sm:px-3.5 sm:py-2.5 border border-[var(--mist)] shadow-[0_14px_34px_-10px_rgba(10,13,24,0.16)] flex items-center gap-1.5 sm:gap-2"
                    >
                      <span className="w-2 h-2 rounded-full bg-[var(--cinnabar)] shrink-0" />
                      <span className="font-mono text-[8.5px] sm:text-[10px] uppercase tracking-[0.06em] leading-[1.2] text-[var(--ink)]">
                        Promise saved
                      </span>
                    </motion.div>
                  </motion.div>

                  {/* Phone: 6s float loop (±6px), sits above Card 1 (z-20) */}
                  <motion.div
                    animate={shouldFloat ? { y: [-6, 6, -6] } : { y: 0 }}
                    transition={
                      shouldFloat
                        ? { duration: 6, repeat: Infinity, ease: 'easeInOut' }
                        : { duration: 0 }
                    }
                    className="relative z-20"
                  >
                    <IPhone16Pro />
                  </motion.div>

                  {/* Card 2: Right side, mid-height, 8.2s out-of-phase float loop (<=120px wide, <=30% overlap) */}
                  <motion.div
                    aria-hidden="true"
                    style={
                      canTiltDesktop
                        ? { x: card2Px, y: card2Py }
                        : undefined
                    }
                    className="pointer-events-none absolute top-[45%] -right-[64px] sm:-right-[92px] lg:-right-[58px] z-30"
                  >
                    <motion.div
                      animate={shouldFloat ? { y: [6, -6, 6] } : { y: 0 }}
                      transition={
                        shouldFloat
                          ? { duration: 8.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }
                          : { duration: 0 }
                      }
                      className="w-[90px] sm:w-auto sm:max-w-[160px] rounded-[20px] bg-[var(--paper)]/96 px-2 py-2 sm:px-3.5 sm:py-2.5 border border-[var(--mist)] shadow-[0_14px_34px_-10px_rgba(10,13,24,0.18)]"
                    >
                      <p className="m-0 font-mono text-[8.5px] sm:text-[9.5px] uppercase tracking-[0.06em] leading-[1.25] text-[var(--ultramarine)] whitespace-nowrap">
                        Ledger E-004
                      </p>
                      <p className="m-0 mt-0.5 text-[10px] sm:text-[12px] font-medium leading-[1.25] text-[var(--ink)]">
                        · Gate repaired
                      </p>
                    </motion.div>
                  </motion.div>

                  {/* Card 3: Bottom-left, 9s out-of-phase float loop (hidden under 360px) */}
                  <motion.div
                    aria-hidden="true"
                    style={
                      canTiltDesktop
                        ? { x: card3Px, y: card3Py }
                        : undefined
                    }
                    className="pointer-events-none hidden min-[360px]:block absolute bottom-[26px] sm:bottom-[36px] lg:bottom-[48px] -left-[64px] sm:-left-[82px] lg:-left-[76px] z-30"
                  >
                    <motion.div
                      animate={shouldFloat ? { y: [-7, 5, -7] } : { y: 0 }}
                      transition={
                        shouldFloat
                          ? { duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 1.1 }
                          : { duration: 0 }
                      }
                      className="w-[88px] sm:w-auto sm:max-w-[160px] rounded-[20px] bg-[var(--paper)]/96 px-2 py-2 sm:px-3.5 sm:py-2.5 border border-[var(--mist)] shadow-[0_14px_34px_-10px_rgba(10,13,24,0.18)]"
                    >
                      <span className="block text-[10.5px] sm:text-[12px] font-medium leading-[1.2] text-[var(--ink)]">
                        Seren remembers
                      </span>
                    </motion.div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </Squircle>

        {/* Mobile / Tablet horizontal snap stat row: 24px gap below phone (-mb-8 inside panel + mt-[56px] = +24px) */}
        <div className="lg:hidden mt-[56px]">
          <div
            ref={statsTrackRef}
            onPointerDown={onStatsPointerDown}
            onPointerMove={onStatsPointerMove}
            onPointerUp={onStatsPointerUp}
            onPointerCancel={onStatsPointerUp}
            className={`flex items-stretch overflow-x-auto no-scrollbar snap-x snap-mandatory px-2 pb-2 ${
              draggingStats ? 'cursor-grabbing select-none' : 'cursor-grab'
            }`}
          >
            {DESIGN_FACT_STATS.map((stat, idx) => (
              <React.Fragment key={stat.label}>
                <div className="w-[62vw] sm:w-[44vw] shrink-0 snap-start rounded-[24px] bg-[var(--night)] text-[var(--paper)] p-5 border border-white/12 shadow-[0_14px_34px_-12px_rgba(10,13,24,0.32)] flex flex-col justify-between">
                  <div className="h-[68px] flex items-end overflow-hidden">
                    <span
                      className="text-[72px] leading-[0.88] font-semibold tracking-[-0.04em] text-[var(--paper)] tabular-nums select-none"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      <Counter value={stat.value} />
                    </span>
                  </div>
                  <p className="mt-3 text-[13px] leading-[1.35] text-[var(--slate-soft)]">
                    {stat.label}
                  </p>
                </div>

                {idx < DESIGN_FACT_STATS.length - 1 ? (
                  <div
                    aria-hidden="true"
                    className="flex items-center justify-center px-1.5 shrink-0"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--ink)]/35" />
                    <span className="w-4 h-[1px] bg-[var(--ink)]/25" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--ink)]/35" />
                  </div>
                ) : null}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
