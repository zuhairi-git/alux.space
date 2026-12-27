/**
 * The rules of the autonomy demo, without any interface.
 *
 * The run is a fixed script: its steps, their risk and the agent's confidence
 * never change. What is computed is where the agent stops. That follows from
 * the level the visitor chose and from what they decided on the way.
 */
import type {
  Level,
  Limit,
  Mode,
  Reason,
  Result,
  Risk,
  StepId,
} from '@/content/portfolio/delegate/demo';

/** `escalated`: autopilot was not sure enough, dropped to Stage Mode and asked. */
export type LogEvent =
  | Result
  | 'staged'
  | 'escalated'
  | 'suggested'
  | 'paused'
  | 'resumed'
  | 'level'
  | 'finished';

export interface LogEntry {
  event: LogEvent;
  /** Seconds since midnight, on the clock of the script. */
  at: number;
  step?: StepId;
  /** Where a pause happened. */
  position?: number;
  total?: number;
  level?: Level;
}

export interface RunState {
  level: Level;
  results: Partial<Record<StepId, Result>>;
  /** The step on show: the last one the agent started. */
  current: StepId | null;
  /** `replan`: the step was waiting, and a new level or limit sent it back to the plan. */
  phase: 'idle' | 'asking' | 'settled' | 'replan' | 'finished';
  paused: boolean;
  limits: Record<Limit, boolean>;
  log: LogEntry[];
}

export type RunAction =
  | { type: 'next' }
  | { type: 'decide'; yes: boolean }
  | { type: 'undo' }
  | { type: 'level'; level: Level }
  | { type: 'pause' }
  | { type: 'limit'; limit: Limit; on: boolean }
  | { type: 'reset' };

/** The confidence each level asks for, from the case study. */
export const FLOOR: Record<Level, number> = { suggest: 60, stage: 82, autopilot: 94 };

export const STEPS: Record<StepId, { risk: Risk; confidence: number; /** On autopilot's list. */ routine: boolean }> = {
  read: { risk: 'reads', confidence: 95, routine: true },
  threads: { risk: 'reversible', confidence: 97, routine: true },
  // Routine work, but the agent is not sure enough to do it alone.
  ticket: { risk: 'reversible', confidence: 88, routine: true },
  reminder: { risk: 'final', confidence: 96, routine: false },
  agenda: { risk: 'reversible', confidence: 95, routine: false },
  digest: { risk: 'reversible', confidence: 96, routine: true },
};

export const LIMITED_STEP: Record<Limit, StepId> = { messages: 'reminder', tickets: 'ticket' };

const CLOCK_START = 9 * 3600 + 14 * 60 + 2;
const CLOCK_TICK = 17;

export function initialState(level: Level): RunState {
  return {
    level,
    results: {},
    current: null,
    phase: 'idle',
    paused: false,
    limits: { messages: false, tickets: false },
    log: [],
  };
}

/** What the agent does with a step at a level, and why. */
export function behaviour(step: StepId, level: Level): { mode: Mode; reason: Reason } {
  const { risk, confidence, routine } = STEPS[step];
  if (risk === 'reads') return { mode: 'runs', reason: 'reading' };
  if (level === 'suggest') return { mode: 'suggests', reason: 'suggestOnly' };
  // Said at every level that can act, because no level may skip this one.
  if (risk === 'final') return { mode: 'asks', reason: 'final' };
  if (level === 'stage') return { mode: 'asks', reason: 'stageLevel' };
  if (!routine) return { mode: 'asks', reason: 'scope' };
  if (confidence < FLOOR.autopilot) return { mode: 'asks', reason: 'confidence' };
  return { mode: 'runs', reason: 'routine' };
}

/** True when a limit from the visitor takes a step out of the rest of the run. */
export function isLeftOut(state: RunState, step: StepId): boolean {
  if (state.results[step]) return state.results[step] === 'leftOut';
  return (Object.keys(LIMITED_STEP) as Limit[]).some(
    (limit) => state.limits[limit] && LIMITED_STEP[limit] === step
  );
}

/** The steps of the run. Without the reminder, the review goes on the next agenda instead. */
export function planOf(state: RunState): StepId[] {
  const detour = state.results.reminder === 'rejected' || isLeftOut(state, 'reminder');
  return ['read', 'threads', 'ticket', 'reminder', ...(detour ? (['agenda'] as const) : []), 'digest'];
}

export function canUndo(state: RunState): boolean {
  if (!state.current || state.phase !== 'settled') return false;
  const result = state.results[state.current];
  return (result === 'ran' || result === 'approved') && STEPS[state.current].risk === 'reversible';
}

/** True when a step changed something outside the agent and the change still stands. */
export function isDone(state: RunState, step: StepId): boolean {
  return state.results[step] === 'ran' || state.results[step] === 'approved';
}

function record(state: RunState, entry: Omit<LogEntry, 'at'>): LogEntry[] {
  return [...state.log, { ...entry, at: CLOCK_START + CLOCK_TICK * state.log.length }];
}

function settle(state: RunState, step: StepId, result: Result): RunState {
  return {
    ...state,
    current: step,
    phase: 'settled',
    results: { ...state.results, [step]: result },
    log: record(state, { event: result, step }),
  };
}

function next(state: RunState): RunState {
  let run = state;
  for (const step of planOf(state)) {
    if (run.results[step]) continue;
    if (isLeftOut(run, step)) {
      run = { ...settle(run, step, 'leftOut'), current: run.current };
      continue;
    }
    const { mode, reason } = behaviour(step, run.level);
    if (mode === 'runs') return settle(run, step, 'ran');
    const event = mode === 'suggests' ? 'suggested' : reason === 'confidence' ? 'escalated' : 'staged';
    return { ...run, current: step, phase: 'asking', log: record(run, { event, step }) };
  }
  return { ...run, current: null, phase: 'finished', log: record(run, { event: 'finished' }) };
}

export function reduce(state: RunState, action: RunAction): RunState {
  const running = state.phase !== 'idle' && state.phase !== 'finished';
  switch (action.type) {
    case 'next':
      if (state.paused || state.phase === 'asking' || state.phase === 'finished') return state;
      return next(state);

    case 'decide': {
      if (state.paused || state.phase !== 'asking' || !state.current) return state;
      const suggesting = state.level === 'suggest';
      const result: Result = action.yes ? (suggesting ? 'task' : 'approved') : suggesting ? 'ignored' : 'rejected';
      return settle(state, state.current, result);
    }

    case 'undo':
      return canUndo(state) && state.current && !state.paused ? settle(state, state.current, 'undone') : state;

    case 'level':
      if (action.level === state.level) return state;
      return {
        ...state,
        level: action.level,
        // A waiting request was made under the old level, so it is withdrawn.
        // Raising the level never carries it out by itself.
        phase: state.phase === 'asking' ? 'replan' : state.phase,
        log: running ? record(state, { event: 'level', level: action.level }) : state.log,
      };

    case 'pause': {
      if (!running) return state;
      if (!state.paused) {
        const plan = planOf(state);
        const position = state.current ? plan.indexOf(state.current) + 1 : 1;
        return {
          ...state,
          paused: true,
          log: record(state, { event: 'paused', position, total: plan.length }),
        };
      }
      const withdrawn = state.phase === 'asking' && state.current && isLeftOut(state, state.current);
      return {
        ...state,
        paused: false,
        phase: withdrawn ? 'replan' : state.phase,
        log: record(state, { event: 'resumed' }),
      };
    }

    case 'limit':
      return state.paused ? { ...state, limits: { ...state.limits, [action.limit]: action.on } } : state;

    case 'reset':
      return initialState(state.level);
  }
}

/** 09:14:02, with an optional offset in seconds. */
export function clock(at: number): string {
  return [Math.floor(at / 3600), Math.floor(at / 60) % 60, at % 60]
    .map((part) => String(part).padStart(2, '0'))
    .join(':');
}
