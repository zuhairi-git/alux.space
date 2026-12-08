/**
 * Asset Manager — loads a world's resources on demand and caches them.
 *
 * A world's tokens and component styles are plain CSS that ships with the
 * site (a few KB, and needed before first paint to avoid a flash). What is
 * heavy is loaded here, only for the world being entered:
 *   - its web fonts (declared with preload: false in layout.tsx, so the browser
 *     downloads nothing until asked);
 *   - its ambient effect module (a separate JS chunk).
 *
 * Readiness is real: the world transition waits on these promises, never on a
 * timer. A slow or failed asset degrades (fallback face, no atmosphere) rather
 * than blocking the switch, and is retried the next time.
 */

import { getWorld } from './registry';
import type { WorldEffect, WorldId } from './types';

const effectCache = new Map<WorldId, Promise<WorldEffect | null>>();
const fontCache = new Map<string, Promise<boolean>>();
const prepared = new Set<string>();

function documentLang(): string {
  if (typeof document === 'undefined') return 'en';
  return (document.documentElement.getAttribute('lang') || 'en').split('-')[0];
}

function loadFont(spec: string, sample?: string): Promise<boolean> {
  const key = `${spec}|${sample ?? ''}`;
  const cached = fontCache.get(key);
  if (cached) return cached;
  const promise =
    typeof document !== 'undefined' && document.fonts?.load
      ? document.fonts
          .load(spec, sample)
          .then((faces) => faces.length > 0)
          .catch(() => {
            fontCache.delete(key);
            return false;
          })
      : Promise.resolve(false);
  fontCache.set(key, promise);
  return promise;
}

export function loadWorldFonts(id: WorldId, lang = documentLang()): Promise<void> {
  const fonts = getWorld(id).fonts.filter((font) => !font.lang || font.lang === lang);
  return Promise.all(fonts.map((font) => loadFont(font.spec, font.sample))).then(() => undefined);
}

export function loadWorldEffect(id: WorldId): Promise<WorldEffect | null> {
  const cached = effectCache.get(id);
  if (cached) return cached;
  const loader = getWorld(id).loadEffect;
  const promise = loader
    ? loader()
        .then((mod) => mod.default)
        .catch(() => {
          // A failed chunk (offline, deploy in progress) is retried next time.
          effectCache.delete(id);
          return null;
        })
    : Promise.resolve(null);
  effectCache.set(id, promise);
  return promise;
}

export interface PrepareResult {
  /** False when something timed out or failed; the world still works. */
  complete: boolean;
}

/** Everything a world needs before it is revealed. */
export function prepareWorld(id: WorldId, { timeoutMs = 4000, lang = documentLang() } = {}): Promise<PrepareResult> {
  const key = `${id}|${lang}`;
  const work = Promise.all([loadWorldFonts(id, lang), loadWorldEffect(id)]).then(() => {
    prepared.add(key);
    return { complete: true };
  });
  const timeout = new Promise<PrepareResult>((resolve) => {
    window.setTimeout(() => resolve({ complete: false }), timeoutMs);
  });
  return Promise.race([work, timeout]);
}

export function isWorldPrepared(id: WorldId, lang = documentLang()): boolean {
  return prepared.has(`${id}|${lang}`) || (getWorld(id).fonts.length === 0 && !getWorld(id).loadEffect);
}

/** Warm a likely destination (hover / focus in the World Explorer). */
export function prefetchWorld(id: WorldId) {
  if (typeof window === 'undefined') return;
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (connection?.saveData) return;
  void prepareWorld(id, { timeoutMs: 8000 });
}
