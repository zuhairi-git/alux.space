/**
 * World Registry — the single list of worlds.
 *
 * Adding a world:
 *   1. add its id to `WorldId` (types.ts) and a definition below;
 *   2. add src/design-system/worlds/<id>.css (tokens, components, loader,
 *      transition) and import it from src/design-system/worlds/index.css;
 *   3. add `worlds.<id>.*` copy to every src/locales/<code>/common.json;
 *   4. optionally add an ambient effect in src/worlds/effects/<id>.ts.
 * Nothing in the application core changes.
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
  descriptionKey: 'worlds.original.description',
  icon: 'gem',
  appearances: ['light', 'dark'],
  defaultAppearance: 'light',
  themeClass: { light: 'light', dark: 'dark' },
  chrome: { light: '#FCFCFB', dark: '#101010' },
  fonts: [],
  atmosphere: false,
  motion: { duration: 0.4, ease: [0.22, 1, 0.36, 1], intensity: 'standard', scrollReveal: false },
};

// Nebula is the pre-Worlds "Cosmic Aurora" (`.theme-colorful`) carried over;
// its headings are set in Space Grotesk. It is a night-sky world, so it only exists in dark. Its
// atmosphere (a faint starfield and slow nebula clouds) is pure CSS in
// nebula.css: no effect module, no canvas, no script.
const nebula: WorldDefinition = {
  id: 'nebula',
  nameKey: 'worlds.nebula.name',
  taglineKey: 'worlds.nebula.tagline',
  descriptionKey: 'worlds.nebula.description',
  icon: 'galaxy',
  appearances: ['dark'],
  defaultAppearance: 'dark',
  themeClass: { dark: 'colorful' },
  chrome: { dark: '#080716' },
  fonts: [{ spec: '600 1em "Space Grotesk"', sample: 'Alux' }],
  atmosphere: true,
  motion: { duration: 0.4, ease: [0.22, 1, 0.36, 1], intensity: 'standard', scrollReveal: true },
};

const multiverse: WorldDefinition = {
  id: 'multiverse',
  nameKey: 'worlds.multiverse.name',
  taglineKey: 'worlds.multiverse.tagline',
  descriptionKey: 'worlds.multiverse.description',
  icon: 'burst',
  inspiration: 'Spider-Verse',
  appearances: ['light', 'dark'],
  defaultAppearance: 'dark',
  themeClass: { light: 'light', dark: 'dark' },
  chrome: { light: '#FFF6E0', dark: '#0B0A12' },
  fonts: [
    { spec: '400 1em "Bangers"', sample: 'ALUX' },
    { spec: '400 1em "Rubik"', sample: 'Alux' },
    { spec: '700 1em "Rubik"', sample: 'Alux' },
    { spec: '700 1em "Space Mono"', sample: 'ALUX' },
    { spec: '400 1em "Lalezar"', sample: 'علي', lang: 'ar' },
    { spec: '400 1em "Rubik"', sample: 'علي', lang: 'ar' },
  ],
  loadEffect: () => import('./effects/multiverse'),
  atmosphere: true,
  motion: { duration: 0.34, ease: [0.34, 1.56, 0.64, 1], intensity: 'expressive', scrollReveal: true },
};

const hextech: WorldDefinition = {
  id: 'hextech',
  nameKey: 'worlds.hextech.name',
  taglineKey: 'worlds.hextech.tagline',
  descriptionKey: 'worlds.hextech.description',
  icon: 'hexagon-nodes-bolt',
  inspiration: 'Arcane',
  appearances: ['light', 'dark'],
  defaultAppearance: 'dark',
  themeClass: { light: 'light', dark: 'dark' },
  chrome: { light: '#F4EEDF', dark: '#070B14' },
  fonts: [
    { spec: '600 1em "Oxanium"', sample: 'ALUX' },
    { spec: '400 1em "Titillium Web"', sample: 'Alux' },
    { spec: '600 1em "Titillium Web"', sample: 'Alux' },
    { spec: '600 1em "Reem Kufi"', sample: 'علي', lang: 'ar' },
  ],
  loadEffect: () => import('./effects/hextech'),
  atmosphere: true,
  motion: { duration: 0.6, ease: [0.7, 0, 0.2, 1], intensity: 'standard', scrollReveal: true },
};

const trisolaris: WorldDefinition = {
  id: 'trisolaris',
  nameKey: 'worlds.trisolaris.name',
  taglineKey: 'worlds.trisolaris.tagline',
  descriptionKey: 'worlds.trisolaris.description',
  icon: 'atom',
  inspiration: '3 Body Problem',
  appearances: ['light', 'dark'],
  defaultAppearance: 'dark',
  themeClass: { light: 'light', dark: 'dark' },
  chrome: { light: '#F5F8FC', dark: '#050B18' },
  fonts: [
    { spec: '600 1em "Space Grotesk"', sample: 'Alux' },
    { spec: '400 1em "IBM Plex Mono"', sample: 'ALUX 0123' },
  ],
  loadEffect: () => import('./effects/trisolaris'),
  atmosphere: true,
  motion: { duration: 0.6, ease: [0.2, 0.8, 0.2, 1], intensity: 'calm', scrollReveal: true },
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
      { a: w.appearances, d: w.defaultAppearance, c: w.themeClass, m: w.chrome, x: w.atmosphere ? 1 : 0 },
    ]),
  );
}
