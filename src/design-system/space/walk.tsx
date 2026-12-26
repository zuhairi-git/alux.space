'use client';

import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from 'react';
import { useMotionLevel } from './motion';
import { useScrollProgress } from './scroll';
import './space.css';

/**
 * A walk is a tall stretch of ordinary page. Its stops are ordinary sections that hold the
 * screen (position: sticky) while you scroll through them. Positions are in hundredths of
 * a screen: a stop `from: 55, to: 195` holds the screen for 1.4 screens of scrolling.
 *
 * On short screens, at large text sizes and at the 'still' level nothing is pinned, and
 * each stop is a normal section. That decision is made in space.css, before first paint.
 */
export type StopPlan = {
  from: number; to: number;
  /** Where links to this stop land, and how long it can be read from there. */
  read: number; until: number;
};
export type WalkPlan = { length: number; stops: Record<string, StopPlan> };
export type WalkMode = 'flow' | 'wide' | 'compact';

/** 1 in a page that reads from left to right, -1 in one that reads from right to left: everything sideways on the screen is multiplied by it. */
export type Direction = 1 | -1;

/** Gets the position in hundredths of a screen, or null when the walk isn't pinned. */
export type Step = (position: number | null, mode: WalkMode, direction: Direction) => void;

type WalkState = { mode: WalkMode; direction: Direction; plans: { wide: WalkPlan; compact: WalkPlan }; join: (step: Step) => () => void };
const none: WalkPlan = { length: 0, stops: {} };
const WalkContext = createContext<WalkState>({ mode: 'flow', direction: 1, plans: { wide: none, compact: none }, join: () => () => {} });
export const useWalk = () => useContext(WalkContext);

/** Runs with every change of position. Write transforms to refs from here, not React state. */
export function useWalkStep(step: Step) {
  const { mode, direction, join } = useWalk();
  const latest = useRef(step);
  useBrowserLayoutEffect(() => { latest.current = step; });
  useEffect(() => join((position, at) => latest.current(position, at, direction)), [join, mode, direction]);
}

const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/** Reads what the stylesheet decided, and unpins the walk when a stop's content can't fit. */
function useWalkMode(root: RefObject<HTMLElement | null>) {
  const level = useMotionLevel();
  const [mode, setMode] = useState<WalkMode>('flow');
  useBrowserLayoutEffect(() => {
    const element = root.current;
    if (!element) return;
    const decide = () => {
      element.removeAttribute('data-unpinned');
      let next = getComputedStyle(element).getPropertyValue('--walk').trim() as WalkMode;
      if (next !== 'flow' && !fits(element, next)) {
        element.setAttribute('data-unpinned', '');
        next = 'flow';
      }
      setMode(next || 'flow');
    };
    decide();
    document.fonts?.ready.then(decide);
    // Words also grow without the window: another text size, a font that arrives late.
    const words = new ResizeObserver(decide);
    for (const part of element.querySelectorAll('[data-fit], [data-fit-within]')) words.observe(part);
    window.addEventListener('resize', decide);
    return () => {
      words.disconnect();
      window.removeEventListener('resize', decide);
    };
  }, [root, level]);
  return mode;
}

/**
 * Layout positions, before any transform: a heading may not run into the panels below it,
 * and something marked data-fit-within has to leave room for what stands below it.
 */
function fits(root: HTMLElement, mode: WalkMode) {
  return Array.from(root.querySelectorAll<HTMLElement>('.stop-pin')).every((pin) => {
    const span = (element: HTMLElement) => {
      let top = 0;
      for (let node: HTMLElement | null = element; node && node !== pin; node = node.offsetParent as HTMLElement | null) top += node.offsetTop;
      return { top, end: top + element.offsetHeight };
    };
    const heading = pin.querySelector<HTMLElement>("[data-fit='heading']");
    const panels = Array.from(pin.querySelectorAll<HTMLElement>("[data-fit='panel']"));
    const bounded = pin.querySelector<HTMLElement>('[data-fit-within]');
    if (bounded) return span(bounded).end <= pin.clientHeight * (mode === 'compact' ? 0.86 : 0.9);
    if (!heading) return pin.scrollHeight <= pin.clientHeight + 1;
    const below = span(heading).end;
    return panels.map(span).every(({ top, end }) => top >= below && end <= pin.clientHeight);
  });
}

export function Walk({ plans, direction = 1, children, className = '' }: {
  plans: { wide: WalkPlan; compact: WalkPlan };
  direction?: Direction;
  children: ReactNode;
  className?: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  const steps = useRef(new Set<Step>());
  const last = useRef<number | null>(null);
  const mode = useWalkMode(root);
  const plan = mode === 'compact' ? plans.compact : plans.wide;
  const unit = useCallback(() => (root.current?.offsetHeight ?? 0) / (plan.length + 100), [plan.length]);

  useScrollProgress(root, (progress) => {
    const element = root.current;
    last.current = progress === null || !element ? null : progress * (element.offsetHeight - window.innerHeight) / unit();
    steps.current.forEach((step) => step(last.current, mode, direction));
  }, { enabled: mode !== 'flow' });

  useLandings(root, plan, unit, mode !== 'flow');

  const join = useCallback((step: Step) => {
    steps.current.add(step);
    step(mode === 'flow' ? null : last.current, mode, direction);
    return () => { steps.current.delete(step); };
  }, [mode, direction]);
  const state = useMemo(() => ({ mode, direction, plans, join }), [mode, direction, plans, join]);
  return <WalkContext.Provider value={state}>
    <div ref={root} className={`walk ${className}`} style={{ '--walk-wide': plans.wide.length, '--walk-compact': plans.compact.length } as CSSProperties}>{children}</div>
  </WalkContext.Provider>;
}

/**
 * Tab, find-in-page and other jumps can land between two stops, where the next one is still
 * on its way. Carry on to where it can be read.
 */
function useLandings(root: RefObject<HTMLElement | null>, plan: WalkPlan, unit: () => number, active: boolean) {
  useEffect(() => {
    const element = root.current;
    if (!element || !active) return;
    const top = () => element.getBoundingClientRect().top + window.scrollY;
    const go = (position: number) => window.scrollTo({ top: top() + position * unit(), behavior: 'auto' });

    const focus = (event: FocusEvent) => {
      const target = event.target as HTMLElement;
      if (!target.matches(':focus-visible')) return;
      const item = target.closest<HTMLElement>('[data-read]');
      const stop = target.closest<HTMLElement>('[data-stop]');
      const read = item ? Number(item.dataset.read) : stop ? plan.stops[stop.dataset.stop!]?.read : undefined;
      if (read === undefined) return;
      const now = (window.scrollY - top()) / unit();
      if (Math.abs(now - read) > 1) go(read);
    };

    let previous = window.scrollY;
    let distance = 0;
    let timer = 0;
    // On a slow phone a glide can pause for longer than any timer, so ask the browser where it can say.
    const tells = 'onscrollend' in window;
    const settle = () => {
      if (Math.abs(distance) < window.innerHeight * 0.35) return;
      const now = (window.scrollY - top()) / unit();
      const stops = Object.values(plan.stops);
      if (now < 0 || now > plan.length || stops.some(({ read, until }) => now > read - 6 && now < until + 6)) return;
      // After the last stop the walk itself is what ends next.
      if (distance > 0) go(Math.min(plan.length, ...stops.map(({ read }) => read).filter((read) => read > now)));
      else go(Math.max(...stops.map(({ until }) => until).filter((until) => until < now)));
    };
    const jump = () => {
      distance = window.scrollY - previous;
      previous = window.scrollY;
      if (tells) return;
      window.clearTimeout(timer);
      timer = window.setTimeout(settle, 140);
    };

    element.addEventListener('focusin', focus);
    window.addEventListener('scroll', jump, { passive: true });
    window.addEventListener('scrollend', settle);
    return () => {
      element.removeEventListener('focusin', focus);
      window.removeEventListener('scroll', jump);
      window.removeEventListener('scrollend', settle);
      window.clearTimeout(timer);
    };
  }, [root, plan, unit, active]);
}

/** One section of the walk. */
export function Stop({ name, id, label, marker, indoors, className = '', children, scene }: {
  name: string; id?: string; label?: string; className?: string;
  /** What the path marker calls this stop. It needs an id to link to. */
  marker?: string;
  /** You stand in front of a wall here, not under the sky. */
  indoors?: boolean;
  children: ReactNode;
  /** The still view behind this stop when the walk isn't pinned. */
  scene?: ReactNode;
}) {
  const { mode, plans } = useWalk();
  const wide = plans.wide.stops[name];
  const compact = plans.compact.stops[name];
  return <section id={id} data-stop={name} data-marker={marker} data-indoors={indoors ? '' : undefined} aria-label={label} className={`stop stop--${name} ${className}`} style={{
    '--from-wide': wide.from, '--to-wide': wide.to, '--read-wide': wide.read,
    '--from-compact': compact.from, '--to-compact': compact.to, '--read-compact': compact.read,
  } as CSSProperties}>
    {mode === 'flow' && scene}
    <div className="stop-pin">{children}</div>
  </section>;
}
