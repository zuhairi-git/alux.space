/**
 * World Registry — the single list of worlds.
 *
 * Adding a world:
 *   1. add its id to `WorldId` (types.ts) and a definition below;
 *   2. give it its colours in src/design-system/worlds/scenes.css, and its
 *      typefaces and manner in src/design-system/worlds/<id>.css;
 *   3. give it an opening (src/scenery/doors.ts), its frame (Wall.tsx), a loader
 *      (WorldLoader.tsx) and pictures (src/scenery/<id>);
 *   4. add `worlds.<id>.*` copy to every src/locales/<code>/common.json.
 * Nothing in the application core changes.
 *
 * `chrome` is the colour of the browser around the page: the wall of the
 * world, the same value as --sc-wall in scenes.css.
 */

import type { AppearancePreference, ResolvedAppearance, WorldDefinition, WorldId } from './types';

export const DEFAULT_WORLD: WorldId = 'original';
export const DEFAULT_APPEARANCE: AppearancePreference = 'system';

/** localStorage keys. `theme` is the pre-Worlds key, read once for migration. */
export const STORAGE_KEYS = {
  world: 'alux.world',
  appearance: 'alux.appearance',
  /** 'paused' stops ambient (decorative, looping) motion — WCAG 2.2.2. */
  ambient: 'alux.ambient',
  legacyTheme: 'theme',
} as const;

const original: WorldDefinition = {
  id: 'original',
  nameKey: 'worlds.original.name',
  taglineKey: 'worlds.original.tagline',
  icon: 'gem',
  appearances: ['light', 'dark'],
  defaultAppearance: 'light',
  themeClass: { light: 'light', dark: 'dark' },
  chrome: { light: '#f6f4ef', dark: '#0d1215' },
  fonts: [
    { spec: '400 1em "Hedvig Letters Serif"', sample: 'Alux' },
    { spec: '400 1em "Schibsted Grotesk"', sample: 'Alux' },
    { spec: '400 1em "Markazi Text"', sample: 'علي', lang: 'ar' },
    { spec: '400 1em "Vazirmatn"', sample: 'علي', lang: 'ar' },
    { spec: '400 1em "Markazi Text"', sample: 'علی', lang: 'fa' },
    { spec: '400 1em "Vazirmatn"', sample: 'علی', lang: 'fa' },
  ],
  motion: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
};

// Nebula was the colourful theme before there were worlds (`.theme-colorful`).
// It is a place above the clouds at night, so it only exists in dark.
const nebula: WorldDefinition = {
  id: 'nebula',
  nameKey: 'worlds.nebula.name',
  taglineKey: 'worlds.nebula.tagline',
  icon: 'galaxy',
  appearances: ['dark'],
  defaultAppearance: 'dark',
  themeClass: { dark: 'colorful' },
  chrome: { dark: '#100c26' },
  fonts: [
    { spec: '300 1em "Space Grotesk"', sample: 'Alux' },
    { spec: '400 1em "Schibsted Grotesk"', sample: 'Alux' },
    { spec: '400 1em "Markazi Text"', sample: 'علي', lang: 'ar' },
    { spec: '400 1em "Vazirmatn"', sample: 'علي', lang: 'ar' },
    { spec: '400 1em "Markazi Text"', sample: 'علی', lang: 'fa' },
    { spec: '400 1em "Vazirmatn"', sample: 'علی', lang: 'fa' },
  ],
  motion: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
};

const multiverse: WorldDefinition = {
  id: 'multiverse',
  nameKey: 'worlds.multiverse.name',
  taglineKey: 'worlds.multiverse.tagline',
  icon: 'burst',
  inspiration: 'Spider-Verse',
  appearances: ['light', 'dark'],
  defaultAppearance: 'dark',
  themeClass: { light: 'light', dark: 'dark' },
  chrome: { light: '#fff4dc', dark: '#110e1c' },
  fonts: [
    { spec: '400 1em "Bangers"', sample: 'ALUX' },
    { spec: '400 1em "Rubik"', sample: 'Alux' },
    { spec: '600 1em "Rubik"', sample: 'Alux' },
    { spec: '400 1em "Lalezar"', sample: 'علي', lang: 'ar' },
    { spec: '400 1em "Rubik"', sample: 'علي', lang: 'ar' },
    { spec: '400 1em "Lalezar"', sample: 'علی', lang: 'fa' },
    { spec: '400 1em "Rubik"', sample: 'علی', lang: 'fa' },
  ],
  motion: { duration: 0.34, ease: [0.34, 1.56, 0.64, 1] },
};

const hextech: WorldDefinition = {
  id: 'hextech',
  nameKey: 'worlds.hextech.name',
  taglineKey: 'worlds.hextech.tagline',
  icon: 'hexagon-nodes-bolt',
  inspiration: 'Arcane',
  appearances: ['light', 'dark'],
  defaultAppearance: 'dark',
  themeClass: { light: 'light', dark: 'dark' },
  chrome: { light: '#f3ecdd', dark: '#0c1322' },
  fonts: [
    { spec: '400 1em "Oxanium"', sample: 'ALUX' },
    { spec: '400 1em "Titillium Web"', sample: 'Alux' },
    { spec: '600 1em "Titillium Web"', sample: 'Alux' },
    { spec: '400 1em "Reem Kufi"', sample: 'علي', lang: 'ar' },
    { spec: '400 1em "Vazirmatn"', sample: 'علي', lang: 'ar' },
    { spec: '400 1em "Reem Kufi"', sample: 'علی', lang: 'fa' },
    { spec: '400 1em "Vazirmatn"', sample: 'علی', lang: 'fa' },
  ],
  motion: { duration: 0.6, ease: [0.7, 0, 0.2, 1] },
};

const trisolaris: WorldDefinition = {
  id: 'trisolaris',
  nameKey: 'worlds.trisolaris.name',
  taglineKey: 'worlds.trisolaris.tagline',
  icon: 'atom',
  inspiration: '3 Body Problem',
  appearances: ['light', 'dark'],
  defaultAppearance: 'dark',
  themeClass: { light: 'light', dark: 'dark' },
  chrome: { light: '#eff4f9', dark: '#0a1324' },
  fonts: [
    { spec: '500 1em "Space Grotesk"', sample: 'Alux' },
    { spec: '400 1em "IBM Plex Sans"', sample: 'Alux' },
    { spec: '400 1em "Markazi Text"', sample: 'علي', lang: 'ar' },
    { spec: '400 1em "Vazirmatn"', sample: 'علي', lang: 'ar' },
    { spec: '400 1em "Markazi Text"', sample: 'علی', lang: 'fa' },
    { spec: '400 1em "Vazirmatn"', sample: 'علی', lang: 'fa' },
  ],
  motion: { duration: 0.6, ease: [0.2, 0.8, 0.2, 1] },
};

/** Display order in the World Explorer. */
export const WORLDS: readonly WorldDefinition[] = [original, nebula, multiverse, hextech, trisolaris];

const byId = Object.fromEntries(WORLDS.map((w) => [w.id, w])) as Record<WorldId, WorldDefinition>;

export function isWorldId(value: unknown): value is WorldId {
  return typeof value === 'string' && value in byId;
}

export function getWorld(id: WorldId | string | null | undefined): WorldDefinition {
  return isWorldId(id) ? byId[id] : byId[DEFAULT_WORLD];
}

export function isAppearancePreference(value: unknown): value is AppearancePreference {
  return value === 'system' || value === 'light' || value === 'dark';
}

/** Resolve a preference against what a world supports. */
export function resolveAppearance(
  world: WorldId,
  preference: AppearancePreference,
  systemPrefersDark: boolean,
): ResolvedAppearance {
  const definition = getWorld(world);
  const wanted: ResolvedAppearance =
    preference === 'system' ? (systemPrefersDark ? 'dark' : 'light') : preference;
  return definition.appearances.includes(wanted) ? wanted : definition.defaultAppearance;
}

export function supportsAppearance(world: WorldId, appearance: ResolvedAppearance): boolean {
  return getWorld(world).appearances.includes(appearance);
}

/**
 * The compact table the pre-paint bootstrap script embeds. Kept here so the
 * script and the runtime can never disagree about a world.
 */
export function bootstrapTable() {
  return Object.fromEntries(
    WORLDS.map((w) => [
      w.id,
      { a: w.appearances, d: w.defaultAppearance, c: w.themeClass, m: w.chrome },
    ]),
  );
}
