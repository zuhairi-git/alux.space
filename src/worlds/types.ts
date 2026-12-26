/**
 * ALUX Worlds — type contracts for the World Engine.
 *
 * A *world* is a complete design language (type, colour, geometry, surfaces,
 * motion, loaders, atmosphere). An *appearance* is the light/dark axis. The two
 * are independent: a world declares which appearances it supports and which it
 * prefers, and the engine resolves the user's appearance preference against it.
 *
 * Everything visual lives in CSS (src/design-system/worlds/*.css) keyed off
 * `<html data-world data-appearance>`; this file only describes what the engine
 * needs to know to switch, preload and announce a world.
 */

export type WorldId = 'original' | 'nebula' | 'multiverse' | 'hextech' | 'trisolaris';

/** What the user asked for. `system` follows prefers-color-scheme. */
export type AppearancePreference = 'system' | 'light' | 'dark';

/** What is actually rendered. */
export type ResolvedAppearance = 'light' | 'dark';

/**
 * The pre-Worlds theme classes. They stay on <html> so every existing
 * `.theme-light / .theme-dark / .theme-colorful` rule and every component that
 * still branches on `useTheme().theme` keeps working unchanged.
 */
export type LegacyThemeClass = 'light' | 'dark' | 'colorful';

/** A web font a world needs before it is revealed, in CSS `font` shorthand. */
export interface WorldFont {
  /** e.g. `400 1em "Bangers"` — passed to document.fonts.load(). */
  spec: string;
  /** Sample text, so the right unicode-range subset is the one fetched. */
  sample?: string;
  /** Only needed when the document language matches (e.g. an Arabic display face). */
  lang?: string;
}

/** Motion identity. Mirrored as CSS custom properties in each world's stylesheet. */
export interface WorldMotion {
  /** Seconds — for Framer Motion. */
  duration: number;
  /** Cubic-bezier control points — for Framer Motion. */
  ease: readonly [number, number, number, number];
  /** How much movement the world allows itself; effects scale with it. */
  intensity: 'calm' | 'standard' | 'expressive';
  /** Cards and text fade and rise as they scroll into view. */
  scrollReveal: boolean;
}

/** Context handed to an ambient effect when it mounts or updates. */
export interface WorldEffectContext {
  appearance: ResolvedAppearance;
  reducedMotion: boolean;
  /** Small screens, few cores, Save-Data: draw less. */
  lowPower: boolean;
  /** Localised strings the effect may render (it never hardcodes copy). */
  t: (key: string) => string;
}

export interface WorldEffectHandle {
  update?: (ctx: WorldEffectContext) => void;
  dispose: () => void;
}

/** An ambient effect: mounts into a fixed, aria-hidden host behind the page. */
export type WorldEffect = (host: HTMLElement, ctx: WorldEffectContext) => WorldEffectHandle;

export interface WorldDefinition {
  id: WorldId;
  /** i18n keys under `worlds.<id>.*`. Never hardcode a world's copy. */
  nameKey: string;
  taglineKey: string;
  descriptionKey: string;
  /** Icon name (src/components/ui/Icon.tsx) used in compact UI. */
  icon: string;
  /**
   * The film or series the world is an original interpretation of, shown as
   * "Inspired by …" — a title, so it is not translated. Worlds without one
   * show their `worlds.<id>.caption` instead.
   */
  inspiration?: string;
  /** Appearances the world is designed for. */
  appearances: readonly ResolvedAppearance[];
  /** Used when the user's preference is not supported (or is `system` and unsupported). */
  defaultAppearance: ResolvedAppearance;
  /** Which legacy theme class to put on <html> for each supported appearance. */
  themeClass: Partial<Record<ResolvedAppearance, LegacyThemeClass>>;
  /** Browser chrome colour (<meta name="theme-color">) per appearance. */
  chrome: Partial<Record<ResolvedAppearance, string>>;
  /** Fonts to have ready before reveal. Empty for worlds using the base faces. */
  fonts: readonly WorldFont[];
  /** Ambient environment, loaded only when this world is active. */
  loadEffect?: () => Promise<{ default: WorldEffect }>;
  /** Whether the page canvas should let the atmosphere show through. */
  atmosphere: boolean;
  motion: WorldMotion;
}
