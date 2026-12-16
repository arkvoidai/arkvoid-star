import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'motion/react';
import { RidgeScene } from '../../art/scene';
import {
  Button,
  Card,
  Chip,
  IPhone16ProFrame,
  MacBookProFrame,
  PillTabs,
  SectionHeader,
} from '../../components/primitives';
import { LedgerSealIcon } from '../../icons/ArkvoidIcons';
import { useReducedMotion } from '../../lib/lenis';
import {
  CHOICE_META,
  advanceLoopScrubber,
  getLoopState,
  getVisibleLedgerEntries,
  resetLoop,
  selectLoopChoice,
  setActiveCitation,
  setDeviceSurface,
  setLoopPhase,
  setLoopScrubber,
  toggleAutoPlay,
  useLoopState,
  type LoopChoiceId,
  type LoopPhase,
} from './loopStore';

gsap.registerPlugin(ScrollTrigger);

const ARK_CURVE = [0.22, 1, 0.36, 1] as const;

export interface WatchADayPassSectionProps {
  sectionIndex?: string;
}

const PHASE_LABELS: Array<{ id: string; label: string; phase: LoopPhase }> = [
  { id: '1', label: 'Day 1', phase: 1 },
  { id: '2', label: 'Away', phase: 2 },
  { id: '3', label: 'Return', phase: 3 },
];

export const WatchADayPassSection: React.FC<WatchADayPassSectionProps> = ({
  sectionIndex = '07',
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const chipRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const rowRefs = useRef<Record<string, HTMLLIElement | null>>({});
  const scrubberTrackRef = useRef<HTMLDivElement | null>(null);
  const draggingScrubber = useRef(false);

  const reducedMotion = useReducedMotion();
  const state = useLoopState();
  const entries = getVisibleLedgerEntries(state);

  const [inView, setInView] = useState(true);
  const [lineCoords, setLineCoords] = useState<{
    x1: number;
    y1: number;
    x2: number;
    y2: number;
    color: string;
  } | null>(null);

  // Track visibility for pausing auto-play off-screen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Auto-play Phase 2 scrubber smoothly when active
  useEffect(() => {
    if (!state.autoPlaying || !inView || reducedMotion) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      advanceLoopScrubber(dt * 26); // ~3.8s across 2 days
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [state.autoPlaying, inView, reducedMotion]);

  // Desktop GSAP pinned two-column stage driven by scroll progress (unless manualOverride)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const trigger = ScrollTrigger.create({
        trigger: el,
        start: 'top top+=48',
        end: '+=960',
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          const current = getLoopState();
          if (current.manualOverride) return;
          const p = self.progress;
          if (p < 0.25) {
            setLoopPhase(1, true);
          } else if (p < 0.74) {
            setLoopPhase(2, true);
            const mapped = ((p - 0.25) / 0.49) * 95;
            setLoopScrubber(Math.max(20, mapped), false);
          } else {
            setLoopPhase(3, true);
          }
        },
      });

      return () => {
        trigger.kill();
      };
    });

    const refresh = () => ScrollTrigger.refresh();
    const raf = requestAnimationFrame(refresh);
    window.addEventListener('resize', refresh);
    document.fonts?.ready.then(refresh);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', refresh);
      mm.revert();
    };
  }, [reducedMotion]);

  // Compute connecting SVG curve between active source chip and matching ledger row
  const updateConnectingLine = useCallback(() => {
    const id = state.activeCitation;
    const stage = stageRef.current;
    if (!id || !stage) {
      setLineCoords(null);
      return;
    }
    const chip = chipRefs.current[id];
    const row = rowRefs.current[id];
    if (!chip || !row) {
      setLineCoords(null);
      return;
    }
    const stageRect = stage.getBoundingClientRect();
    const chipRect = chip.getBoundingClientRect();
    const rowRect = row.getBoundingClientRect();

    if (chipRect.width === 0 || rowRect.width === 0) {
      setLineCoords(null);
      return;
    }

    const isHorizontal = rowRect.left > chipRect.right - 24;
    const x1 = (isHorizontal ? chipRect.right : chipRect.left + chipRect.width / 2) - stageRect.left;
    const y1 = (isHorizontal ? chipRect.top + chipRect.height / 2 : chipRect.bottom) - stageRect.top;
    const x2 = (isHorizontal ? rowRect.left + 8 : rowRect.left + rowRect.width * 0.25) - stageRect.left;
    const y2 = (isHorizontal ? rowRect.top + rowRect.height / 2 : rowRect.top + 8) - stageRect.top;

    setLineCoords({
      x1,
      y1,
      x2,
      y2,
      color: id === 'E-001' ? '#E5482F' : '#2A3BFF',
    });
  }, [state.activeCitation]);

  useLayoutEffect(() => {
    const raf = requestAnimationFrame(updateConnectingLine);
    window.addEventListener('resize', updateConnectingLine);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', updateConnectingLine);
    };
  }, [updateConnectingLine, state.phase, state.deviceSurface, entries.length]);

  const updateScrubberFromClientX = (clientX: number) => {
    const track = scrubberTrackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    if (!rect.width) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setLoopScrubber(pct, true);
  };

  const handleScrubberKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      setLoopScrubber(state.scrubber + 15, true);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      setLoopScrubber(state.scrubber - 15, true);
    }
  };

  const activeChoiceMeta = state.choice ? CHOICE_META[state.choice] : null;
  const activeTimeLabel =
    state.scrubber < 38
      ? 'Day 2 Morning'
      : state.scrubber < 75
        ? 'Day 2 Dusk'
        : 'Day 3 Dawn';

  const deviceScreenContent = (
    <div className="relative h-full w-full flex flex-col justify-between p-3.5 sm:p-5 overflow-hidden">
      {/* Subtle live procedural East Gate backdrop */}
      <div className="absolute inset-0 opacity-28 pointer-events-none">
        <RidgeScene
          seed="east-gate-loop"
          palette="sect-courtyard"
          mist={0.5}
          sun={state.phase === 2 && state.scrubber > 35 && state.scrubber < 80 ? 'moon' : 'sun'}
          clouds={0.4}
          time={state.phase === 1 ? 'dusk' : state.phase === 2 ? 'day' : 'dawn'}
          ridges={5}
          motif="sect-courtyard"
        />
      </div>

      {/* Top scene strip */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--paper)]/92 border border-[var(--mist)] px-2.5 py-1 type-mono-label text-[9.5px] text-[var(--ink)]">
          <span className="w-1.5 h-1.5 rounded-[1.5px] bg-[var(--cinnabar)]" aria-hidden="true" />
          <span>East Gate · {state.phase === 1 ? 'Day 1, Evening' : state.phase === 2 ? activeTimeLabel : 'Day 3, Return'}</span>
        </span>
        <span className="type-mono-label text-[9.5px] text-[var(--ultramarine)] bg-[var(--paper)]/92 px-2.5 py-1 rounded-full border border-[var(--mist)]">
          SEREN VAEL
        </span>
      </div>

      {/* Center interactive phase stage inside device DOM */}
      <div className="relative z-10 my-auto py-2">
        {state.phase === 1 ? (
          <div className="space-y-2.5">
            <div className="rounded-[18px] bg-[var(--paper)]/96 border border-[var(--mist)] p-3.5 sm:p-4 shadow-[0_10px_24px_-12px_rgba(10,13,24,0.16)]">
              <span className="block type-mono-label text-[9.5px] text-[var(--slate)] mb-1">
                SEREN · DAY 1, EVENING
              </span>
              <p className="text-[13.5px] sm:text-[15px] leading-[1.42] font-medium text-[var(--ink)]">
                &ldquo;The lock on the east gate is failing. I did not want to say it aloud.&rdquo;
              </p>
            </div>

            <div className="space-y-1.5" role="group" aria-label="Choose your reply to Seren">
              {(['A', 'B', 'C'] as LoopChoiceId[]).map((cid) => {
                const selected = state.choice === cid;
                const triedBefore = state.lastTriedChoice === cid && !state.choice;
                return (
                  <button
                    key={cid}
                    type="button"
                    onClick={() => selectLoopChoice(cid, !reducedMotion)}
                    className={`w-full text-left min-h-[44px] px-3.5 py-2 rounded-[14px] border text-[12.5px] sm:text-[13.5px] font-medium transition-all flex items-center justify-between gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--ultramarine)] ${
                      selected
                        ? 'bg-[var(--ink)] text-[var(--paper)] border-[var(--ink)]'
                        : 'bg-[var(--paper)]/95 text-[var(--ink)] border-[var(--mist)] hover:border-[var(--ultramarine)]'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span
                        className={`type-mono-label text-[10px] ${
                          selected ? 'text-[var(--sky)]' : 'text-[var(--ultramarine)]'
                        }`}
                      >
                        {cid}
                      </span>
                      <span>&ldquo;{CHOICE_META[cid].label}&rdquo;</span>
                    </span>
                    {triedBefore ? (
                      <span className="type-mono-label text-[9px] text-[var(--slate-soft)] shrink-0">
                        TRIED
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}

        {state.phase === 2 ? (
          <div className="rounded-[20px] bg-[var(--paper)]/96 border border-[var(--mist)] p-4 sm:p-5 shadow-[0_12px_28px_-14px_rgba(10,13,24,0.18)] space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="block type-mono-label text-[9.5px] text-[var(--ultramarine)]">
                  DAY 2 &amp; 3 · WHILE YOU ARE AWAY
                </span>
                <p className="mt-1 text-[13.5px] sm:text-[14.5px] font-medium text-[var(--ink)]">
                  {state.choice
                    ? 'You logged off. Routines keep running.'
                    : 'Drag time forward or pick a Day 1 choice first.'}
                </p>
              </div>
              <button
                type="button"
                onClick={toggleAutoPlay}
                className="min-h-[38px] px-3 rounded-full bg-[var(--porcelain)] border border-[var(--mist)] text-[12px] font-medium text-[var(--ink)] hover:border-[var(--ultramarine)] cursor-pointer shrink-0"
              >
                {state.autoPlaying ? 'Pause' : state.scrubber >= 100 ? 'Replay' : 'Play'}
              </button>
            </div>

            {/* Draggable + keyboard-accessible time scrubber */}
            <div className="space-y-2">
              <div
                ref={scrubberTrackRef}
                role="slider"
                tabIndex={0}
                aria-label="Time scrubber across Day 2 and Day 3"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(state.scrubber)}
                onKeyDown={handleScrubberKey}
                onPointerDown={(e) => {
                  draggingScrubber.current = true;
                  e.currentTarget.setPointerCapture(e.pointerId);
                  updateScrubberFromClientX(e.clientX);
                }}
                onPointerMove={(e) => {
                  if (!draggingScrubber.current) return;
                  updateScrubberFromClientX(e.clientX);
                }}
                onPointerUp={(e) => {
                  draggingScrubber.current = false;
                  if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                    e.currentTarget.releasePointerCapture(e.pointerId);
                  }
                }}
                onPointerCancel={() => {
                  draggingScrubber.current = false;
                }}
                className="relative h-11 flex items-center cursor-grab active:cursor-grabbing touch-none focus-visible:outline-2 focus-visible:outline-[var(--ultramarine)] rounded-full"
              >
                <div className="w-full h-2.5 rounded-full bg-[var(--porcelain)] border border-[var(--mist)] overflow-hidden">
                  <div
                    className="h-full bg-[var(--ultramarine)] rounded-full"
                    style={{ width: `${state.scrubber}%` }}
                  />
                </div>
                <div
                  className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-[var(--paper)] border-2 border-[var(--ultramarine)] shadow-[0_4px_12px_rgba(42,59,255,0.28)]"
                  style={{ left: `${state.scrubber}%` }}
                />
              </div>

              <div className="flex items-center justify-between type-mono-label text-[9px] text-[var(--slate)]">
                <span>DAY 2 AM</span>
                <span>DAY 2 DUSK</span>
                <span>DAY 3 DAWN</span>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 pt-1">
              {!state.choice ? (
                <button
                  type="button"
                  onClick={() => setLoopPhase(1)}
                  className="text-[12px] font-medium text-[var(--ultramarine)] underline underline-offset-4 cursor-pointer"
                >
                  Pick Day 1 choice
                </button>
              ) : (
                <span className="text-[12px] text-[var(--slate)]">
                  {entries.length} ledger events recorded
                </span>
              )}
              <button
                type="button"
                onClick={() => setLoopPhase(3)}
                className="min-h-[38px] px-3.5 rounded-full bg-[var(--ink)] text-[var(--paper)] text-[12px] font-medium cursor-pointer"
              >
                Return on Day 3
              </button>
            </div>
          </div>
        ) : null}

        {state.phase === 3 ? (
          <div className="space-y-3">
            <div className="rounded-[20px] bg-[var(--paper)]/96 border border-[var(--mist)] p-4 sm:p-5 shadow-[0_12px_28px_-14px_rgba(10,13,24,0.18)] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="type-mono-label text-[9.5px] text-[var(--ultramarine)]">
                  DAY 3 · YOU RETURN (CHOICE {state.choice ?? 'A'})
                </span>
                <span className="w-2 h-2 rounded-[2px] bg-[var(--cinnabar)]" aria-hidden="true" />
              </div>

              <p className="text-[13.5px] sm:text-[15px] leading-[1.46] font-medium text-[var(--ink)]">
                &ldquo;{(activeChoiceMeta ?? CHOICE_META.A).serenReply}&rdquo;
              </p>

              {/* Tappable / Hoverable source citation chips */}
              <div className="pt-1 flex flex-wrap items-center gap-2">
                {(['E-001', 'E-004'] as const).map((cid) => {
                  const active = state.activeCitation === cid;
                  return (
                    <button
                      key={cid}
                      ref={(el) => {
                        chipRefs.current[cid] = el;
                      }}
                      type="button"
                      onMouseEnter={() => setActiveCitation(cid)}
                      onMouseLeave={() => setActiveCitation(null)}
                      onFocus={() => setActiveCitation(cid)}
                      onBlur={() => setActiveCitation(null)}
                      onClick={() => setActiveCitation(active ? null : cid)}
                      aria-pressed={active}
                      className={`min-h-[36px] px-3 py-1 rounded-full border type-mono-label text-[10px] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--ultramarine)] ${
                        active
                          ? cid === 'E-001'
                            ? 'bg-[var(--cinnabar)] text-white border-[var(--cinnabar)]'
                            : 'bg-[var(--ultramarine)] text-white border-[var(--ultramarine)]'
                          : 'bg-[var(--porcelain)] text-[var(--ink)] border-[var(--mist)] hover:border-[var(--ultramarine)]'
                      }`}
                    >
                      Source: {cid}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button size="sm" variant="secondary" onClick={() => resetLoop(false)}>
                Replay
              </Button>
              <Button size="sm" variant="primary" arrow={false} onClick={() => resetLoop(true)}>
                Try another choice
              </Button>
            </div>
          </div>
        ) : null}
      </div>

      {/* Bottom status line inside device */}
      <div className="relative z-10 flex items-center justify-between text-[11px] text-[var(--slate)] bg-[var(--paper)]/88 rounded-full px-3 py-1.5 border border-[var(--mist)]">
        <span className="truncate">
          {state.choice ? `E-001 logged (${state.choice})` : 'Awaiting Day 1 decision'}
        </span>
        <span className="type-mono-label text-[9.5px] text-[var(--ink)] tabular-nums shrink-0">
          {entries.length} / 4 EVENTS
        </span>
      </div>
    </div>
  );

  const ledgerPanel = (
    <Card
      radius="panel"
      className="relative p-6 sm:p-8 border border-[var(--mist)] bg-[var(--paper)] h-full flex flex-col justify-between overflow-hidden"
    >
      {/* Ruled ledger vertical margin line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 bottom-0 left-[68px] sm:left-[76px] w-[1px] bg-[var(--cinnabar)]/20"
      />

      {/* Animated wipe curtain on Replay / Try another choice */}
      <AnimatePresence>
        {state.wipingLedger ? (
          <motion.div
            aria-hidden="true"
            initial={{ scaleY: 0, opacity: 0.85 }}
            animate={{ scaleY: 1, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: ARK_CURVE }}
            style={{ transformOrigin: 'top center' }}
            className="absolute inset-0 z-30 bg-[var(--porcelain)]/95 flex items-center justify-center"
          >
            <span className="type-mono-label text-[var(--ultramarine)]">
              Clearing session ledger...
            </span>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div>
        <div className="flex items-center justify-between gap-3 pb-4 border-b border-[var(--mist)]">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[var(--porcelain)] text-[var(--ink)]">
              <LedgerSealIcon size={16} />
            </span>
            <div>
              <h3 className="text-[16px] font-semibold tracking-[-0.02em] text-[var(--ink)]">
                Memory Ledger
              </h3>
              <p className="text-[12px] text-[var(--slate)]">
                Permanent event log · East Gate region
              </p>
            </div>
          </div>
          <span className="type-mono-label text-[10px] text-[var(--ultramarine)] tabular-nums">
            {entries.length} LOGGED
          </span>
        </div>

        {/* Ruled rows */}
        <ul className="divide-y divide-[var(--mist)] mt-1" aria-label="Memory ledger entries">
          {entries.length === 0 ? (
            <li className="py-10 pl-14 sm:pl-16 text-[14px] text-[var(--slate-soft)]">
              No entries yet. Make a choice on Day 1 evening to write E-001 into the record.
            </li>
          ) : (
            <AnimatePresence initial={false}>
              {entries.map((entry) => {
                const isHighlighted = state.activeCitation === entry.id;
                return (
                  <motion.li
                    key={entry.id}
                    ref={(el) => {
                      rowRefs.current[entry.id] = el;
                    }}
                    initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.28, ease: ARK_CURVE }}
                    className={`relative py-4 pl-14 sm:pl-16 pr-3 rounded-[14px] transition-colors duration-200 ${
                      isHighlighted
                        ? entry.id === 'E-001'
                          ? 'bg-[var(--cinnabar)]/8 ring-1 ring-[var(--cinnabar)]/40'
                          : 'bg-[var(--ultramarine)]/8 ring-1 ring-[var(--ultramarine)]/40'
                        : ''
                    }`}
                  >
                    {/* Monospace Entry ID in left ruled margin */}
                    <span
                      className={`absolute left-1 sm:left-2 top-4 type-mono-label text-[11px] tabular-nums ${
                        isHighlighted
                          ? entry.id === 'E-001'
                            ? 'text-[var(--cinnabar)]'
                            : 'text-[var(--ultramarine)]'
                          : 'text-[var(--ink)]'
                      }`}
                    >
                      {entry.id}
                    </span>

                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <span className="type-mono-label text-[10px] text-[var(--slate)]">
                        {entry.timestamp}
                      </span>

                      {entry.promiseChip ? (
                        <Chip tone="cinnabar" sealMark className="!py-0.5 !px-2.5 !text-[10px]">
                          Promise saved
                        </Chip>
                      ) : null}

                      {entry.tag ? (
                        <span className="type-mono-label text-[9.5px] text-[var(--slate-soft)]">
                          {entry.tag}
                        </span>
                      ) : null}
                    </div>

                    <p className="text-[14.5px] sm:text-[15px] leading-[1.45] text-[var(--ink)]">
                      {entry.text}
                    </p>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          )}
        </ul>
      </div>

      <div className="mt-6 pt-4 border-t border-[var(--mist)] flex flex-wrap items-center justify-between gap-3">
        <span className="type-mono-label text-[10px] text-[var(--slate)]">
          {state.phase === 3
            ? 'Hover or tap Source chips to trace citations'
            : 'Entries stay immutable across sessions'}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => resetLoop(false)}
            className="min-h-[36px] px-3 rounded-full border border-[var(--mist)] text-[12px] font-medium text-[var(--ink)] hover:border-[var(--ink)]/30 cursor-pointer"
          >
            Reset
          </button>
        </div>
      </div>
    </Card>
  );

  return (
    <section id="loop" ref={sectionRef} aria-label="Watch a day pass" className="py-14 md:py-24">
      <div className="ark-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 md:mb-10">
          <SectionHeader
            index={sectionIndex}
            category="Watch a Day Pass"
            lead="Three days. One"
            italicWord="promise"
            continuation="kept."
            description="Make a choice, leave, come back. This is how Arkvoid is designed to behave."
          />

          {/* Phase + Surface controls */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <PillTabs
              ariaLabel="Simulation phase"
              value={String(state.phase)}
              onChange={(val) => setLoopPhase(Number(val) as LoopPhase, false)}
              options={PHASE_LABELS.map((p) => ({ id: p.id, label: p.label }))}
            />

            <div
              className="hidden lg:inline-flex items-center rounded-full bg-[var(--paper)] border border-[var(--mist)] p-1"
              role="group"
              aria-label="Preview device"
            >
              {(['browser', 'phone'] as const).map((surf) => (
                <button
                  key={surf}
                  type="button"
                  onClick={() => setDeviceSurface(surf)}
                  aria-pressed={state.deviceSurface === surf}
                  className={`min-h-[36px] px-3 rounded-full text-[12px] font-medium capitalize transition-colors cursor-pointer ${
                    state.deviceSurface === surf
                      ? 'bg-[var(--ink)] text-[var(--paper)]'
                      : 'text-[var(--slate)] hover:text-[var(--ink)]'
                  }`}
                >
                  {surf}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive Two-Column Stage (Desktop: side-by-side pinned, Mobile: Device on top + Ledger bottom sheet) */}
        <div ref={stageRef} className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-stretch">
          {/* Connecting SVG line overlay when Source E-001 or E-004 is active */}
          {lineCoords ? (
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 w-full h-full z-30 overflow-visible"
            >
              <path
                d={`M ${lineCoords.x1} ${lineCoords.y1} C ${(lineCoords.x1 + lineCoords.x2) / 2} ${lineCoords.y1}, ${(lineCoords.x1 + lineCoords.x2) / 2} ${lineCoords.y2}, ${lineCoords.x2} ${lineCoords.y2}`}
                fill="none"
                stroke={lineCoords.color}
                strokeWidth="2.2"
                strokeDasharray="5 4"
                strokeLinecap="round"
              />
              <circle cx={lineCoords.x1} cy={lineCoords.y1} r="4.5" fill={lineCoords.color} />
              <circle
                cx={lineCoords.x2}
                cy={lineCoords.y2}
                r="6"
                fill="none"
                stroke={lineCoords.color}
                strokeWidth="2"
              />
            </svg>
          ) : null}

          {/* LEFT: Device Frame */}
          <div className="lg:col-span-6 flex items-center justify-center">
            {state.deviceSurface === 'phone' ? (
              <div className="w-full max-w-[300px]">
                <IPhone16ProFrame title="East Gate">{deviceScreenContent}</IPhone16ProFrame>
              </div>
            ) : (
              <div className="w-full">
                <div className="hidden sm:block">
                  <MacBookProFrame title="arkvoid.com / East Gate">
                    {deviceScreenContent}
                  </MacBookProFrame>
                </div>
                <div className="sm:hidden">
                  <IPhone16ProFrame title="East Gate">{deviceScreenContent}</IPhone16ProFrame>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT: Memory Ledger (Ruled Paper Panel / Mobile Bottom Sheet Card) */}
          <div className="lg:col-span-6">{ledgerPanel}</div>
        </div>
      </div>
    </section>
  );
};
