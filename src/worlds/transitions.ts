/**
 * Loading & Transition Engine.
 *
 * One coordinator for the three things that change the whole screen:
 *   - world travel     (the new world opens from the picture you chose)
 *   - language change  (a short veil in the active world's style)
 *   - route change     (a thin progress line, only when navigation is slow)
 *
 * Rules it enforces:
 *   - Real readiness only. Nothing waits on a timer to look busy; timers are
 *     used only to *not* show an indicator for fast operations, and to detect
 *     a stall so the user can retry.
 *   - The newest request wins. Every operation carries a sequence number;
 *     superseded work stops at its next await (rapid world switching, a second
 *     language pick while the first is loading).
 *   - One full-screen experience at a time. While a world or language
 *     transition runs, the route indicator stays hidden.
 */

import { flushSync } from 'react-dom';
import { getMotionLevel } from '@/design-system/space/motion';
import { prepareWorld } from './assets';
import { getWorld, resolveAppearance } from './registry';
import { getWorldSnapshot, legacyThemeClass, setWorldState } from './store';
import type { WorldId } from './types';

/** Delay before any indicator appears: anything faster just happens. */
export const INDICATOR_DELAY_MS = 160;
/** A language navigation that has not landed by now is treated as stalled. */
const LANGUAGE_STALL_MS = 9000;

export type WorldTravelPhase = 'idle' | 'preparing' | 'transitioning';
export type LanguagePhase = 'idle' | 'covering' | 'loading' | 'revealing' | 'failed';

export interface TransitionState {
  world: { phase: WorldTravelPhase; target: WorldId | null; slow: boolean; degraded: boolean };
  language: { phase: LanguagePhase; target: string | null };
  route: { active: boolean; visible: boolean };
}

const IDLE: TransitionState = {
  world: { phase: 'idle', target: null, slow: false, degraded: false },
  language: { phase: 'idle', target: null },
  route: { active: false, visible: false },
};

let state: TransitionState = IDLE;
const listeners = new Set<() => void>();

export function getTransitionState(): TransitionState {
  return state;
}
export function getServerTransitionState(): TransitionState {
  return IDLE;
}
export function subscribeTransitions(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function update<K extends keyof TransitionState>(key: K, patch: Partial<TransitionState[K]>) {
  state = { ...state, [key]: { ...state[key], ...patch } };
  listeners.forEach((listener) => listener());
}

export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && getMotionLevel() === 'still';
}

const nextFrame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

/* ── World travel ─────────────────────────────────────────────────────── */

let worldSeq = 0;

interface TravelOptions {
  /** What the new world opens from, on the screen: the picture or the control that was used. */
  origin?: DOMRect;
  /** Runs in the same frame the world is applied (e.g. close the Explorer). */
  onCommit?: () => void;
}

type ViewTransitionLike = { ready: Promise<void>; finished: Promise<void> };
type DocumentWithViewTransition = Document & {
  startViewTransition?: (update: () => void | Promise<void>) => ViewTransitionLike;
};

/**
 * Travel to another world:
 *   1. keep the current world on screen and interactive;
 *   2. load the destination's fonts and idea (indicator only if slow);
 *   3. capture the current frame (View Transitions API);
 *   4. apply the destination's tokens under the captured frame;
 *   5. reveal it: the place it was chosen from grows to the whole window.
 * Resolves true when this request was the one that landed.
 */
export async function travelToWorld(target: WorldId, options: TravelOptions = {}): Promise<boolean> {
  const from = getWorldSnapshot().world;
  const token = ++worldSeq;

  if (target === from) {
    update('world', { phase: 'idle', target: null, slow: false });
    options.onCommit?.();
    return true;
  }

  update('world', { phase: 'preparing', target, slow: false, degraded: false });
  const slowTimer = window.setTimeout(() => {
    if (token === worldSeq) update('world', { slow: true });
  }, INDICATOR_DELAY_MS);

  const result = await prepareWorld(target);
  window.clearTimeout(slowTimer);
  if (token !== worldSeq) return false;

  update('world', { phase: 'transitioning', slow: false });
  await runPortal(target, options.origin, () => {
    flushSync(() => {
      setWorldState({ world: target });
      options.onCommit?.();
    });
  });

  if (token !== worldSeq) return false;
  update('world', { phase: 'idle', target: null, slow: false, degraded: !result.complete });
  return true;
}

/** Abandon a travel that is still preparing (Escape, or the user changed their mind). */
export function cancelWorldTravel() {
  if (state.world.phase !== 'preparing') return;
  worldSeq++;
  update('world', { phase: 'idle', target: null, slow: false });
}

let portals = 0;

async function runPortal(to: WorldId, origin: TravelOptions['origin'], apply: () => void) {
  const root = document.documentElement;
  const reduced = prefersReducedMotion();
  const mine = ++portals;
  const { left, top, right, bottom } = origin ?? new DOMRect(window.innerWidth / 2, window.innerHeight / 2);
  const edges = [top, window.innerWidth - right, window.innerHeight - bottom, left];

  root.style.setProperty('--vt-from', edges.map((edge) => `${Math.max(0, Math.round(edge))}px`).join(' '));
  root.dataset.vt = reduced ? 'reduced' : 'world';

  try {
    const doc = document as DocumentWithViewTransition;
    if (typeof doc.startViewTransition === 'function') {
      const transition = doc.startViewTransition(apply);
      // A newer travel skips this one, which rejects `ready`.
      transition.ready.catch(() => undefined);
      await transition.finished.catch(() => undefined);
    } else {
      await overlayPortal(to, reduced, apply);
    }
  } finally {
    // A newer travel may own this attribute by now.
    if (mine === portals) delete root.dataset.vt;
  }
}

/**
 * Fallback for browsers without View Transitions: a veil painted in the
 * destination world's own tokens (scoped by data-world on the veil itself)
 * covers the swap, then lifts.
 */
async function overlayPortal(to: WorldId, reduced: boolean, apply: () => void) {
  const current = getWorldSnapshot();
  const resolved = resolveAppearance(to, current.appearance, window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false);
  const veil = document.createElement('div');
  veil.className = `world-portal-veil theme-${legacyThemeClass({ world: to, resolved })}`;
  veil.dataset.world = to;
  veil.dataset.appearance = resolved;
  veil.setAttribute('aria-hidden', 'true');
  document.body.appendChild(veil);

  const ease = 'cubic-bezier(0.22, 1, 0.36, 1)';
  const motion = getWorld(to).motion;
  const inMs = reduced ? 120 : 280;
  const outMs = reduced ? 120 : Math.round(motion.duration * 900);

  try {
    await veil.animate([{ opacity: 0 }, { opacity: 1 }], { duration: inMs, easing: ease, fill: 'forwards' }).finished;
  } catch {
    /* animation cancelled — carry on */
  }
  apply();
  await nextFrame();
  try {
    await veil.animate([{ opacity: 1 }, { opacity: 0 }], { duration: outMs, easing: ease, fill: 'forwards' }).finished;
  } catch {
    /* ignore */
  }
  veil.remove();
}

/* ── Language ─────────────────────────────────────────────────────────── */

let languageSeq = 0;
let languageStallTimer: number | undefined;
let languageCoverTimer: number | undefined;
let languageRetry: (() => void) | null = null;
let pendingNavigation: (() => void) | null = null;
/** Upper bound for the veil's cover animation, in case it never reports. */
const LANGUAGE_COVER_MAX_MS = 320;

/**
 * Change language under the active world's veil:
 *   1. start loading the destination at once (prefetch), so the veil's
 *      entrance overlaps the network rather than adding to it;
 *   2. when the veil has covered the page, commit the navigation, so the
 *      direction flip, font change and new copy all happen out of sight;
 *   3. lift the veil once the new route has painted (completeLanguageTransition).
 */
export function beginLanguageTransition(target: string, navigate: () => void, prefetch?: () => void) {
  languageSeq++;
  languageRetry = navigate;
  window.clearTimeout(languageStallTimer);
  window.clearTimeout(languageCoverTimer);
  update('route', { active: false, visible: false });
  update('language', { phase: 'covering', target });
  try {
    prefetch?.();
  } catch {
    /* prefetch is an optimisation only */
  }
  pendingNavigation = navigate;
  languageCoverTimer = window.setTimeout(markLanguageCovered, prefersReducedMotion() ? 0 : LANGUAGE_COVER_MAX_MS);
}

/** The veil calls this when its entrance has covered the page. */
export function markLanguageCovered() {
  if (state.language.phase !== 'covering' || !pendingNavigation) return;
  window.clearTimeout(languageCoverTimer);
  const token = languageSeq;
  const navigate = pendingNavigation;
  pendingNavigation = null;
  update('language', { phase: 'loading' });
  navigate();
  languageStallTimer = window.setTimeout(() => {
    if (token === languageSeq && state.language.phase === 'loading') update('language', { phase: 'failed' });
  }, LANGUAGE_STALL_MS);
}

/** Called by LanguageProvider when the URL's locale changes. */
export async function completeLanguageTransition(locale: string) {
  if (state.language.phase !== 'loading' || state.language.target !== locale) return;
  const token = languageSeq;
  window.clearTimeout(languageStallTimer);
  // Two frames: the new route has committed and painted under the veil
  // (direction, fonts, translated text) before anything is revealed.
  await nextFrame();
  await nextFrame();
  if (token !== languageSeq) return;
  update('language', { phase: 'revealing' });
}

/** The veil calls this when its exit animation ends. */
export function finishLanguageReveal() {
  if (state.language.phase !== 'revealing') return;
  update('language', { phase: 'idle', target: null });
  languageRetry = null;
}

export function retryLanguageTransition() {
  if (!languageRetry || !state.language.target) return;
  beginLanguageTransition(state.language.target, languageRetry);
}

export function dismissLanguageTransition() {
  languageSeq++;
  window.clearTimeout(languageStallTimer);
  window.clearTimeout(languageCoverTimer);
  languageRetry = null;
  pendingNavigation = null;
  update('language', { phase: 'idle', target: null });
}

/* ── Route ────────────────────────────────────────────────────────────── */

let routeSeq = 0;

export function beginRouteTransition() {
  if (state.language.phase !== 'idle') return;
  const token = ++routeSeq;
  update('route', { active: true, visible: false });
  window.setTimeout(() => {
    if (token === routeSeq && state.route.active) update('route', { visible: true });
  }, INDICATOR_DELAY_MS);
}

export function endRouteTransition() {
  routeSeq++;
  if (state.route.active || state.route.visible) update('route', { active: false, visible: false });
}
