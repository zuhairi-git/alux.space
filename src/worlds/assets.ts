/**
 * Asset Manager — loads a world's resources on demand and caches them.
 *
 * A world's tokens and component styles are plain CSS that ships with the
 * site (a few KB, and needed before first paint to avoid a flash). What is
 * heavy is loaded here, only for the world being entered:
 *   - its web fonts (declared with preload: false in layout.tsx, so the browser
 *     downloads nothing until asked);
 *   - the pictures of what you see first (src/scenery).
 *
 * Readiness is real: the world transition waits on these promises, never on a
 * timer. A slow or failed asset degrades (fallback face, drawn scenery) rather
 * than blocking the switch, and is retried the next time.
 */

import { lightOf } from '@/design-system/space/sheets';
import { loadScenery } from '@/scenery';
import { getWorld, resolveAppearance } from './registry';
import { getWorldSnapshot } from './store';
import type { WorldId } from './types';

const fontCache = new Map<string, Promise<boolean>>();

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

export interface PrepareResult {
  /** False when something timed out or failed; the world still works. */
  complete: boolean;
}

/** The pictures of a world, in the light you will see it in. */
function loadWorldScenery(id: WorldId) {
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  return loadScenery(id, lightOf(resolveAppearance(id, getWorldSnapshot().appearance, prefersDark)));
}

/** Everything a world needs before it is revealed. */
export function prepareWorld(id: WorldId, { timeoutMs = 4000, lang = documentLang() } = {}): Promise<PrepareResult> {
  const work = Promise.all([loadWorldFonts(id, lang), loadWorldScenery(id)]).then(
    () => ({ complete: true }),
    () => ({ complete: false }),
  );
  const timeout = new Promise<PrepareResult>((resolve) => {
    window.setTimeout(() => resolve({ complete: false }), timeoutMs);
  });
  return Promise.race([work, timeout]);
}

/** Warm a likely destination (hover / focus in the World Explorer). */
export function prefetchWorld(id: WorldId) {
  if (typeof window === 'undefined') return;
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (connection?.saveData) return;
  void prepareWorld(id, { timeoutMs: 8000 });
}
