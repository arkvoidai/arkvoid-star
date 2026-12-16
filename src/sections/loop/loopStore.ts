import { useSyncExternalStore } from 'react';

export type LoopChoiceId = 'A' | 'B' | 'C';
export type LoopPhase = 1 | 2 | 3;
export type DeviceSurface = 'browser' | 'phone';

export interface LedgerEntrySpec {
  id: 'E-001' | 'E-002' | 'E-003' | 'E-004';
  timestamp: string;
  text: string;
  tag?: string;
  promiseChip?: boolean;
}

export interface LoopState {
  phase: LoopPhase;
  choice: LoopChoiceId | null;
  lastTriedChoice: LoopChoiceId | null;
  /** 0..100 scrubber across Day 2 Morning -> Day 2 Dusk -> Day 3 Dawn */
  scrubber: number;
  autoPlaying: boolean;
  wipingLedger: boolean;
  activeCitation: 'E-001' | 'E-004' | null;
  deviceSurface: DeviceSurface;
  manualOverride: boolean;
  /** Rule Gate demo state */
  ruleGateStage: 'idle' | 'traveling' | 'rejected';
  /** Attention Budget marker normalized 0..1 */
  budgetYou: { x: number; y: number };
}

export const CHOICE_META: Record<
  LoopChoiceId,
  {
    label: string;
    ledgerText: string;
    promiseSaved: boolean;
    serenReply: string;
  }
> = {
  A: {
    label: 'I will come back and help.',
    ledgerText: 'Player promised to help repair the gate lock',
    promiseSaved: true,
    serenReply:
      'You came back. The gate is mended. Orin from the lower court did it, after you left. I still owe you for your word.',
  },
  B: {
    label: 'I will bring a new lock from the market.',
    ledgerText: 'Player promised a replacement lock',
    promiseSaved: false,
    serenReply:
      'You said you would bring a lock. Orin fixed the gate before you returned. Keep your promise another way.',
  },
  C: {
    label: 'That is not my problem.',
    ledgerText: "Player declined Seren's request",
    promiseSaved: false,
    serenReply:
      'The gate is mended. Orin did it. I will not ask you again.',
  },
};

export const AWAY_LEDGER_EVENTS: Array<{
  threshold: number;
  entry: LedgerEntrySpec;
}> = [
  {
    threshold: 18,
    entry: {
      id: 'E-002',
      timestamp: 'Day 2 Morning',
      text: 'Seren completes morning drill at the East Gate.',
      tag: 'routine, near-zero cost',
    },
  },
  {
    threshold: 52,
    entry: {
      id: 'E-003',
      timestamp: 'Day 2 Dusk',
      text: 'A timber merchant arrives from the lower valley.',
      tag: 'routine, near-zero cost',
    },
  },
  {
    threshold: 86,
    entry: {
      id: 'E-004',
      timestamp: 'Day 3 Dawn',
      text: 'Orin from the lower court repairs the gate lock.',
      tag: 'routine, near-zero cost',
    },
  },
];

let state: LoopState = {
  phase: 1,
  choice: null,
  lastTriedChoice: null,
  scrubber: 0,
  autoPlaying: false,
  wipingLedger: false,
  activeCitation: null,
  deviceSurface: 'browser',
  manualOverride: false,
  ruleGateStage: 'idle',
  budgetYou: { x: 0.5, y: 0.5 },
};

const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((fn) => fn());
}

export function getLoopState(): LoopState {
  return state;
}

function setLoopState(updater: (prev: LoopState) => LoopState) {
  state = updater(state);
  emit();
}

export function subscribeLoopState(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useLoopState(): LoopState {
  return useSyncExternalStore(subscribeLoopState, getLoopState, getLoopState);
}

// ---------------- State Machine Actions ----------------

export function selectLoopChoice(choice: LoopChoiceId, autoPlay = true) {
  setLoopState((prev) => ({
    ...prev,
    choice,
    phase: 2,
    scrubber: prev.scrubber > 0 ? prev.scrubber : 8,
    autoPlaying: autoPlay,
    activeCitation: null,
    manualOverride: true,
  }));
}

export function setLoopPhase(phase: LoopPhase, fromScroll = false) {
  setLoopState((prev) => {
    if (fromScroll && prev.manualOverride) return prev;
    if (phase === 1) {
      return {
        ...prev,
        phase: 1,
        autoPlaying: false,
        activeCitation: null,
        manualOverride: fromScroll ? prev.manualOverride : true,
      };
    }
    if (phase === 2) {
      return {
        ...prev,
        phase: 2,
        choice: prev.choice ?? (fromScroll ? 'A' : prev.choice),
        scrubber: prev.scrubber < 18 ? 22 : prev.scrubber,
        autoPlaying: !fromScroll,
        activeCitation: null,
        manualOverride: fromScroll ? prev.manualOverride : true,
      };
    }
    return {
      ...prev,
      phase: 3,
      choice: prev.choice ?? 'A',
      scrubber: 100,
      autoPlaying: false,
      manualOverride: fromScroll ? prev.manualOverride : true,
    };
  });
}

export function setLoopScrubber(value: number, fromUser = true) {
  const clamped = Math.max(0, Math.min(100, value));
  setLoopState((prev) => ({
    ...prev,
    scrubber: clamped,
    autoPlaying: fromUser ? false : prev.autoPlaying,
    manualOverride: fromUser ? true : prev.manualOverride,
    phase: clamped >= 100 && prev.choice ? 3 : prev.phase,
  }));
}

export function advanceLoopScrubber(delta: number) {
  setLoopState((prev) => {
    if (!prev.autoPlaying) return prev;
    const next = Math.min(100, prev.scrubber + delta);
    if (next >= 100) {
      return {
        ...prev,
        scrubber: 100,
        autoPlaying: false,
        phase: prev.choice ? 3 : 2,
      };
    }
    return { ...prev, scrubber: next };
  });
}

export function toggleAutoPlay() {
  setLoopState((prev) => ({
    ...prev,
    autoPlaying: !prev.autoPlaying,
    scrubber: prev.scrubber >= 100 ? 0 : prev.scrubber,
    phase: 2,
    manualOverride: true,
  }));
}

export function setActiveCitation(id: 'E-001' | 'E-004' | null) {
  setLoopState((prev) => ({
    ...prev,
    activeCitation: id,
  }));
}

export function setDeviceSurface(surface: DeviceSurface) {
  setLoopState((prev) => ({
    ...prev,
    deviceSurface: surface,
  }));
}

let wipeTimer: number | null = null;

export function resetLoop(rememberLastChoice = false) {
  if (wipeTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(wipeTimer);
  }
  setLoopState((prev) => ({
    ...prev,
    wipingLedger: true,
    activeCitation: null,
    autoPlaying: false,
    lastTriedChoice: rememberLastChoice ? prev.choice : null,
  }));

  if (typeof window !== 'undefined') {
    wipeTimer = window.setTimeout(() => {
      wipeTimer = null;
      setLoopState((prev) => ({
        ...prev,
        phase: 1,
        choice: null,
        scrubber: 0,
        autoPlaying: false,
        wipingLedger: false,
        activeCitation: null,
        manualOverride: true,
      }));
    }, 360);
  } else {
    setLoopState((prev) => ({
      ...prev,
      phase: 1,
      choice: null,
      scrubber: 0,
      autoPlaying: false,
      wipingLedger: false,
      activeCitation: null,
      manualOverride: true,
    }));
  }
}

let ruleGateTimer: number | null = null;

export function triggerRuleGateDemo(instant = false) {
  if (ruleGateTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(ruleGateTimer);
    ruleGateTimer = null;
  }
  if (instant) {
    setLoopState((prev) => ({ ...prev, ruleGateStage: 'rejected' }));
    return;
  }
  setLoopState((prev) => ({ ...prev, ruleGateStage: 'traveling' }));
  if (typeof window !== 'undefined') {
    ruleGateTimer = window.setTimeout(() => {
      ruleGateTimer = null;
      setLoopState((prev) => ({ ...prev, ruleGateStage: 'rejected' }));
    }, 780);
  }
}

export function resetRuleGateDemo() {
  if (ruleGateTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(ruleGateTimer);
    ruleGateTimer = null;
  }
  setLoopState((prev) => ({ ...prev, ruleGateStage: 'idle' }));
}

export function setBudgetYou(x: number, y: number) {
  setLoopState((prev) => ({
    ...prev,
    budgetYou: {
      x: Math.max(0.06, Math.min(0.94, x)),
      y: Math.max(0.1, Math.min(0.9, y)),
    },
  }));
}

export function getVisibleLedgerEntries(s: LoopState): LedgerEntrySpec[] {
  const entries: LedgerEntrySpec[] = [];
  if (s.choice) {
    const meta = CHOICE_META[s.choice];
    entries.push({
      id: 'E-001',
      timestamp: 'Day 1 Evening',
      text: meta.ledgerText,
      promiseChip: meta.promiseSaved,
    });
  }
  if (s.phase >= 2) {
    AWAY_LEDGER_EVENTS.forEach((ev) => {
      if (s.scrubber >= ev.threshold || s.phase === 3) {
        entries.push(ev.entry);
      }
    });
  }
  return entries;
}
