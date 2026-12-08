/**
 * World state store — the single source of truth for world + appearance.
 *
 * Lives outside React so the pre-paint bootstrap, the transition engine (which
 * must change the DOM synchronously inside a View Transition) and React (via
 * useSyncExternalStore) all read and write the same state.
 */

import {
  DEFAULT_APPEARANCE,
  DEFAULT_WORLD,
  STORAGE_KEYS,
  getWorld,
  isAppearancePreference,
  isWorldId,
  resolveAppearance,
} from './registry';
import type { AppearancePreference, LegacyThemeClass, ResolvedAppearance, WorldId } from './types';

export interface WorldSnapshot {
  world: WorldId;
  appearance: AppearancePreference;
  resolved: ResolvedAppearance;
}

declare global {
  interface Window {
    __ALUX_WORLD?: WorldSnapshot;
  }
}

const SERVER_SNAPSHOT: WorldSnapshot = Object.freeze({
  world: DEFAULT_WORLD,
  appearance: DEFAULT_APPEARANCE,
  resolved: 'light',
});

let snapshot: WorldSnapshot | null = null;
const listeners = new Set<() => void>();

function systemPrefersDark(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function readStorage(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Private mode / storage disabled: the preference lasts for this page only.
  }
}

/** Same rules as the bootstrap script, for the rare case it did not run. */
function readFromStorage(): WorldSnapshot {
  let world = readStorage(STORAGE_KEYS.world);
  let appearance = readStorage(STORAGE_KEYS.appearance);
  if (!isWorldId(world)) {
    const legacy = readStorage(STORAGE_KEYS.legacyTheme);
    if (legacy === 'colorful') world = 'nebula';
    else if (legacy === 'light' || legacy === 'dark') {
      world = 'original';
      appearance = appearance ?? legacy;
    }
  }
  const w: WorldId = isWorldId(world) ? world : DEFAULT_WORLD;
  const a: AppearancePreference = isAppearancePreference(appearance) ? appearance : DEFAULT_APPEARANCE;
  return { world: w, appearance: a, resolved: resolveAppearance(w, a, systemPrefersDark()) };
}

function initialSnapshot(): WorldSnapshot {
  const boot = window.__ALUX_WORLD;
  if (boot && isWorldId(boot.world) && isAppearancePreference(boot.appearance)) {
    return { world: boot.world, appearance: boot.appearance, resolved: resolveAppearance(boot.world, boot.appearance, systemPrefersDark()) };
  }
  return readFromStorage();
}

export function getWorldSnapshot(): WorldSnapshot {
  if (typeof window === 'undefined') return SERVER_SNAPSHOT;
  if (!snapshot) snapshot = initialSnapshot();
  return snapshot;
}

export function getServerWorldSnapshot(): WorldSnapshot {
  return SERVER_SNAPSHOT;
}

export function subscribeWorld(listener: () => void): () => void {
  listeners.add(listener);
  ensureSystemListeners();
  return () => listeners.delete(listener);
}

function emit() {
  listeners.forEach((listener) => listener());
}

export function legacyThemeClass(state: Pick<WorldSnapshot, 'world' | 'resolved'>): LegacyThemeClass {
  const definition = getWorld(state.world);
  return definition.themeClass[state.resolved] ?? state.resolved;
}

/**
 * Write a snapshot onto <html>. Idempotent; also used after hydration to undo
 * a client re-render that dropped the attributes the bootstrap script set.
 */
export function applyWorldToDocument(state: WorldSnapshot = getWorldSnapshot()) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  const definition = getWorld(state.world);
  const themeClass = `theme-${legacyThemeClass(state)}`;

  if (!root.classList.contains(themeClass)) {
    root.classList.remove('theme-light', 'theme-dark', 'theme-colorful');
    root.classList.add(themeClass);
  }
  if (root.dataset.world !== state.world) root.dataset.world = state.world;
  if (root.dataset.appearance !== state.resolved) root.dataset.appearance = state.resolved;
  if (definition.atmosphere) root.dataset.atmosphere = 'on';
  else delete root.dataset.atmosphere;
  root.style.colorScheme = state.resolved;

  const chrome = definition.chrome[state.resolved];
  if (chrome) {
    let meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'theme-color';
      document.head.appendChild(meta);
    }
    meta.content = chrome;
  }
  window.__ALUX_WORLD = state;
}

/** Change world and/or appearance preference. Applies, persists and notifies. */
export function setWorldState(next: Partial<Pick<WorldSnapshot, 'world' | 'appearance'>>) {
  const current = getWorldSnapshot();
  const world = next.world ?? current.world;
  const appearance = next.appearance ?? current.appearance;
  const resolved = resolveAppearance(world, appearance, systemPrefersDark());

  if (world === current.world && appearance === current.appearance && resolved === current.resolved) return;

  snapshot = { world, appearance, resolved };
  applyWorldToDocument(snapshot);
  writeStorage(STORAGE_KEYS.world, world);
  writeStorage(STORAGE_KEYS.appearance, appearance);
  emit();
}

/* ── Ambient motion ───────────────────────────────────────────────────── */
/* Looping decorative motion (atmospheres, preview motifs) can be paused
   from the World Explorer: WCAG 2.2.2 asks for an on-page way to stop
   motion that runs longer than five seconds, beyond the OS preference. */

export type AmbientMode = 'on' | 'paused';
const ambientListeners = new Set<() => void>();
let ambient: AmbientMode | null = null;

export function getAmbient(): AmbientMode {
  if (typeof window === 'undefined') return 'on';
  if (!ambient) ambient = readStorage(STORAGE_KEYS.ambient) === 'paused' ? 'paused' : 'on';
  return ambient;
}
export const getServerAmbient = (): AmbientMode => 'on';
export function subscribeAmbient(listener: () => void) {
  ambientListeners.add(listener);
  return () => ambientListeners.delete(listener);
}
export function setAmbient(mode: AmbientMode) {
  if (mode === getAmbient()) return;
  ambient = mode;
  if (mode === 'paused') document.documentElement.dataset.ambient = 'paused';
  else delete document.documentElement.dataset.ambient;
  writeStorage(STORAGE_KEYS.ambient, mode);
  ambientListeners.forEach((listener) => listener());
}

/* ── System appearance and other tabs ─────────────────────────────────── */

let systemListenersReady = false;

function ensureSystemListeners() {
  if (systemListenersReady || typeof window === 'undefined') return;
  systemListenersReady = true;

  window.matchMedia?.('(prefers-color-scheme: dark)').addEventListener?.('change', () => {
    const current = getWorldSnapshot();
    if (current.appearance !== 'system') return;
    const resolved = resolveAppearance(current.world, 'system', systemPrefersDark());
    if (resolved === current.resolved) return;
    snapshot = { ...current, resolved };
    applyWorldToDocument(snapshot);
    emit();
  });

  // Another tab changed worlds: follow it, without a cinematic transition.
  window.addEventListener('storage', (event) => {
    if (event.key !== STORAGE_KEYS.world && event.key !== STORAGE_KEYS.appearance) return;
    const fresh = readFromStorage();
    const current = getWorldSnapshot();
    if (fresh.world === current.world && fresh.appearance === current.appearance) return;
    snapshot = fresh;
    applyWorldToDocument(snapshot);
    emit();
  });
}
