import React, { useEffect, useId, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Card, Chip, PillTabs } from '../../components/primitives';
import { useReducedMotion } from '../../lib/lenis';

export const GlassesConceptHero: React.FC = () => {
  const uid = useId().replace(/:/g, '');
  const stageRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  const [view, setView] = useState<'front' | 'three-quarter'>('three-quarter');
  const [inView, setInView] = useState(true);
  const [desktopPointer, setDesktopPointer] = useState(false);

  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const smoothRx = useSpring(rx, { stiffness: 150, damping: 22 });
  const smoothRy = useSpring(ry, { stiffness: 150, damping: 22 });
  const glintX = useTransform(smoothRy, [-8, 8], [-18, 18]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setDesktopPointer(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!desktopPointer || reducedMotion || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    rx.set(-ny * 6);
    ry.set(nx * 8);
  };

  const handlePointerLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  const frameGradId = `ti-frame-${uid}`;
  const frameDarkId = `ti-dark-${uid}`;
  const lensTintId = `lens-tint-${uid}`;
  const reflectionId = `lens-refl-${uid}`;
  const prismGlowId = `prism-glow-${uid}`;

  const shouldAutoSway = !desktopPointer && inView && !reducedMotion;
  const shouldAnimateReflection = inView && !reducedMotion;

  return (
    <div className="mt-10 md:mt-14">
      <Card
        radius="panel"
        grain
        className="p-6 sm:p-8 md:p-12 border border-[var(--mist)] bg-[var(--paper)]"
      >
        {/* Top bar: Concept badge + Front / Three-quarter view switcher */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 md:mb-8">
          <div className="flex items-center gap-2.5">
            <Chip tone="cinnabar" sealMark>
              CONCEPT
            </Chip>
            <span className="type-mono-label text-[11px] text-[var(--slate)]">
              ARKVOID OPTICAL CONCEPT
            </span>
          </div>

          <PillTabs
            ariaLabel="Glasses concept view"
            value={view}
            onChange={(v) => setView(v === 'front' ? 'front' : 'three-quarter')}
            options={[
              { id: 'three-quarter', label: 'Three-quarter' },
              { id: 'front', label: 'Front' },
            ]}
          />
        </div>

        {/* Interactive SVG Glasses Stage */}
        <div
          ref={stageRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="relative rounded-[28px] bg-[var(--porcelain)] border border-[var(--mist)] px-4 py-10 sm:py-14 md:py-16 overflow-hidden flex items-center justify-center"
          style={{ perspective: '1100px' }}
        >
          {/* Subtle radial halo behind hardware concept */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(62% 58% at 50% 48%, rgba(156,196,255,0.28), rgba(42,59,255,0.06) 58%, transparent 100%)',
            }}
          />

          <motion.div
            animate={
              shouldAutoSway
                ? { rotateY: [-4, 4, -4], y: [-3, 3, -3] }
                : { rotateY: 0, y: 0 }
            }
            transition={
              shouldAutoSway
                ? { duration: 7.5, repeat: Infinity, ease: 'easeInOut' }
                : { duration: 0.25 }
            }
            style={
              desktopPointer && !reducedMotion
                ? {
                    rotateX: smoothRx,
                    rotateY: smoothRy,
                    transformStyle: 'preserve-3d',
                  }
                : undefined
            }
            className="relative z-10 w-full max-w-[780px]"
          >
            <svg
              viewBox="0 0 800 320"
              className="w-full h-auto block overflow-visible"
              role="img"
              aria-label={`Arkvoid conceptual smart glasses — ${view} view`}
            >
              <defs>
                <linearGradient id={frameGradId} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#F2F4F8" />
                  <stop offset="28%" stopColor="#A9B2C3" />
                  <stop offset="62%" stopColor="#5E677A" />
                  <stop offset="100%" stopColor="#D3D9E5" />
                </linearGradient>
                <linearGradient id={frameDarkId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3B4254" />
                  <stop offset="100%" stopColor="#141826" />
                </linearGradient>
                <linearGradient id={lensTintId} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#2A3BFF" stopOpacity="0.09" />
                  <stop offset="55%" stopColor="#9CC4FF" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#0B0F1E" stopOpacity="0.14" />
                </linearGradient>
                <linearGradient id={reflectionId} x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
                  <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.48" />
                  <stop offset="55%" stopColor="#9CC4FF" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                </linearGradient>
                <radialGradient id={prismGlowId} cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#9CC4FF" stopOpacity="0.85" />
                  <stop offset="45%" stopColor="#2A3BFF" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#2A3BFF" stopOpacity="0" />
                </radialGradient>

                <clipPath id={`clip-left-${uid}`}>
                  {view === 'front' ? (
                    <rect x="132" y="88" width="224" height="142" rx="46" />
                  ) : (
                    <path d="M 106 106 Q 210 94 316 104 Q 324 176 296 226 Q 204 238 118 220 Q 94 166 106 106 Z" />
                  )}
                </clipPath>
                <clipPath id={`clip-right-${uid}`}>
                  {view === 'front' ? (
                    <rect x="444" y="88" width="224" height="142" rx="46" />
                  ) : (
                    <path d="M 384 102 Q 492 92 590 100 Q 596 172 562 224 Q 470 236 392 220 Q 374 164 384 102 Z" />
                  )}
                </clipPath>
              </defs>

              {view === 'front' ? (
                <g>
                  {/* Subtle titanium nose pads */}
                  <path
                    d="M 366 146 Q 376 176 364 196"
                    fill="none"
                    stroke={`url(#${frameGradId})`}
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 434 146 Q 424 176 436 196"
                    fill="none"
                    stroke={`url(#${frameGradId})`}
                    strokeWidth="4"
                    strokeLinecap="round"
                  />

                  {/* Subtle temple ends behind hinges */}
                  <rect x="98" y="120" width="28" height="14" rx="7" fill={`url(#${frameDarkId})`} />
                  <rect x="674" y="120" width="28" height="14" rx="7" fill={`url(#${frameDarkId})`} />

                  {/* Lenses */}
                  <rect x="132" y="88" width="224" height="142" rx="46" fill={`url(#${lensTintId})`} />
                  <rect x="444" y="88" width="224" height="142" rx="46" fill={`url(#${lensTintId})`} />

                  {/* Moving reflection across lenses */}
                  <g clipPath={`url(#clip-left-${uid})`}>
                    <motion.rect
                      x="110"
                      y="60"
                      width="110"
                      height="210"
                      transform="rotate(20 200 150)"
                      fill={`url(#${reflectionId})`}
                      style={desktopPointer ? { x: glintX } : undefined}
                      animate={
                        shouldAnimateReflection && !desktopPointer
                          ? { x: [-40, 140, -40] }
                          : undefined
                      }
                      transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
                    />
                  </g>
                  <g clipPath={`url(#clip-right-${uid})`}>
                    <motion.rect
                      x="420"
                      y="60"
                      width="110"
                      height="210"
                      transform="rotate(20 520 150)"
                      fill={`url(#${reflectionId})`}
                      style={desktopPointer ? { x: glintX } : undefined}
                      animate={
                        shouldAnimateReflection && !desktopPointer
                          ? { x: [-40, 140, -40] }
                          : undefined
                      }
                      transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
                    />
                    {/* Quiet optical display glint inside right lens */}
                    <circle cx="534" cy="148" r="24" fill={`url(#${prismGlowId})`} />
                    <path
                      d="M 526 148 H 542 M 534 140 V 156"
                      stroke="#FFFFFF"
                      strokeOpacity="0.82"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                    />
                    <circle
                      cx="534"
                      cy="148"
                      r="9"
                      fill="none"
                      stroke="#2A3BFF"
                      strokeOpacity="0.55"
                      strokeWidth="1.2"
                    />
                  </g>

                  {/* Slim titanium rim & bridge */}
                  <rect
                    x="128"
                    y="84"
                    width="232"
                    height="150"
                    rx="49"
                    fill="none"
                    stroke={`url(#${frameGradId})`}
                    strokeWidth="7.5"
                  />
                  <rect
                    x="440"
                    y="84"
                    width="232"
                    height="150"
                    rx="49"
                    fill="none"
                    stroke={`url(#${frameGradId})`}
                    strokeWidth="7.5"
                  />
                  {/* Sculpted bridge */}
                  <path
                    d="M 358 118 Q 400 104 442 118"
                    fill="none"
                    stroke={`url(#${frameGradId})`}
                    strokeWidth="8"
                    strokeLinecap="round"
                  />

                  {/* Precision hinge details */}
                  <rect x="112" y="116" width="18" height="16" rx="4" fill={`url(#${frameGradId})`} />
                  <circle cx="121" cy="124" r="2.2" fill="#0A0D18" />
                  <rect x="670" y="116" width="18" height="16" rx="4" fill={`url(#${frameGradId})`} />
                  <circle cx="679" cy="124" r="2.2" fill="#0A0D18" />

                  {/* Engraved Arkvoid arch mark near right temple lug */}
                  <g transform="translate(651 119)">
                    <path
                      d="M 0 10 L 5 2 L 10 10"
                      fill="none"
                      stroke="#2A3BFF"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                </g>
              ) : (
                <g>
                  {/* Far temple arm receding behind left lens */}
                  <path
                    d="M 102 122 L 266 86 Q 292 82 304 92"
                    fill="none"
                    stroke={`url(#${frameDarkId})`}
                    strokeWidth="8"
                    strokeLinecap="round"
                  />

                  {/* Left (far) lens & titanium rim */}
                  <path
                    d="M 106 106 Q 210 94 316 104 Q 324 176 296 226 Q 204 238 118 220 Q 94 166 106 106 Z"
                    fill={`url(#${lensTintId})`}
                  />
                  <g clipPath={`url(#clip-left-${uid})`}>
                    <motion.rect
                      x="96"
                      y="70"
                      width="95"
                      height="190"
                      transform="rotate(18 180 150)"
                      fill={`url(#${reflectionId})`}
                      style={desktopPointer ? { x: glintX } : undefined}
                      animate={
                        shouldAnimateReflection && !desktopPointer
                          ? { x: [-30, 120, -30] }
                          : undefined
                      }
                      transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
                    />
                  </g>
                  <path
                    d="M 106 106 Q 210 94 316 104 Q 324 176 296 226 Q 204 238 118 220 Q 94 166 106 106 Z"
                    fill="none"
                    stroke={`url(#${frameGradId})`}
                    strokeWidth="7"
                  />

                  {/* Right (near) lens & titanium rim */}
                  <path
                    d="M 384 102 Q 492 92 590 100 Q 596 172 562 224 Q 470 236 392 220 Q 374 164 384 102 Z"
                    fill={`url(#${lensTintId})`}
                  />
                  <g clipPath={`url(#clip-right-${uid})`}>
                    <motion.rect
                      x="380"
                      y="70"
                      width="105"
                      height="195"
                      transform="rotate(18 470 150)"
                      fill={`url(#${reflectionId})`}
                      style={desktopPointer ? { x: glintX } : undefined}
                      animate={
                        shouldAnimateReflection && !desktopPointer
                          ? { x: [-30, 130, -30] }
                          : undefined
                      }
                      transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
                    />
                    {/* Quiet waveguide display glint */}
                    <circle cx="486" cy="154" r="24" fill={`url(#${prismGlowId})`} />
                    <path
                      d="M 478 154 H 494 M 486 146 V 162"
                      stroke="#FFFFFF"
                      strokeOpacity="0.82"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                    />
                    <circle
                      cx="486"
                      cy="154"
                      r="9.5"
                      fill="none"
                      stroke="#2A3BFF"
                      strokeOpacity="0.58"
                      strokeWidth="1.2"
                    />
                  </g>
                  <path
                    d="M 384 102 Q 492 92 590 100 Q 596 172 562 224 Q 470 236 392 220 Q 374 164 384 102 Z"
                    fill="none"
                    stroke={`url(#${frameGradId})`}
                    strokeWidth="7.5"
                  />

                  {/* Sculpted bridge connecting lenses */}
                  <path
                    d="M 316 118 Q 350 103 384 115"
                    fill="none"
                    stroke={`url(#${frameGradId})`}
                    strokeWidth="8"
                    strokeLinecap="round"
                  />

                  {/* Near titanium temple arm sweeping back in 3/4 depth */}
                  <path
                    d="M 592 110 L 724 86 Q 748 83 752 104 L 746 138"
                    fill="none"
                    stroke={`url(#${frameGradId})`}
                    strokeWidth="11"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {/* Inner dark temple inlay */}
                  <path
                    d="M 604 110 L 720 88"
                    fill="none"
                    stroke={`url(#${frameDarkId})`}
                    strokeWidth="4"
                    strokeLinecap="round"
                  />

                  {/* Precision hinge barrel & screws */}
                  <rect x="582" y="103" width="22" height="15" rx="4" fill={`url(#${frameGradId})`} />
                  <circle cx="590" cy="110.5" r="2.2" fill="#0A0D18" />
                  <circle cx="598" cy="110.5" r="1.6" fill="#2A3BFF" />

                  {/* Arch mark engraved on the temple */}
                  <g transform="translate(626 95) rotate(-10)">
                    <path
                      d="M 0 12 L 7 1 L 14 12"
                      fill="none"
                      stroke="#2A3BFF"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M 4 8.5 H 10"
                      fill="none"
                      stroke="#E5482F"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                    />
                  </g>
                </g>
              )}
            </svg>
          </motion.div>
        </div>

        {/* Design-goal chips + mandatory concept disclaimer */}
        <div className="mt-7 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <Chip tone="neutral">Titanium frame (design goal)</Chip>
              <Chip tone="neutral">Adaptive fit (design goal)</Chip>
              <Chip tone="ultramarine">Quiet display (design goal)</Chip>
            </div>

            <p className="text-[16px] md:text-[17px] leading-[1.55] text-[var(--ink)] max-w-[60ch]">
              We will only build hardware if existing devices leave a clear gap. Until then, we
              build the world.
            </p>
          </div>

          <p className="type-mono-label text-[11px] text-[var(--slate)] max-w-[42ch] lg:text-right">
            Design concept. Not a product. No price, specs or release date.
          </p>
        </div>
      </Card>
    </div>
  );
};
