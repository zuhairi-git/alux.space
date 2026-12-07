/**
 * Content schemas — the one definition of what a post, project, audio item
 * and prompt must contain.
 *
 * A missing or misspelt field in a content file is a type error, so it fails
 * `tsc` and `next build`. What types cannot express (a file that must exist,
 * a slug that must resolve) is checked by scripts/validate-content.js.
 *
 * Imports in src/content are relative on purpose: the validator loads these
 * modules in plain Node, where the `@/` alias does not exist.
 */
import type { Locale } from '../i18n';
import type { AudioLibraryConfig, AudioMetadata } from '../types/audio';

export type { Locale };

/* ── Localisation ─────────────────────────────────────────────────────────── */

/** A value per language. English is required; other languages may be absent. */
export type Localized<T = string> = { en: T } & { [L in Exclude<Locale, 'en'>]?: T };

/** The value for a locale, falling back to English. */
export function localize<T>(value: Localized<T>, locale: string): T {
  return (value as Partial<Record<string, T>>)[locale] ?? value.en;
}

/** The languages a value actually exists in. */
export function localesOf(value: Localized<unknown>): Locale[] {
  return (Object.keys(value) as Locale[]).filter(
    (locale) => (value as Partial<Record<string, unknown>>)[locale] !== undefined
  );
}

/* ── Blog ─────────────────────────────────────────────────────────────────── */

export interface PostCopy {
  title: string;
  description: string;
}

export interface Post {
  /** URL segment. Must equal the post's directory name. */
  slug: string;
  /** Publication day as `YYYY-MM-DD`, read as midnight UTC. */
  date: string;
  author: string;
  /** Cover image, as a path under /public. */
  image: string;
  tags: string[];
  /** Estimated reading time in whole minutes. */
  readingMinutes: number;
  /** Leads the index. At most one post may set it. */
  featured?: boolean;
  /** Slug of the audio item that narrates this post. */
  audio?: string;
  /** Slugs of case studies linked from the end of the article. */
  relatedProjects?: string[];
  /**
   * Title and description per language. Every language listed here must have
   * a `<locale>.md` body beside post.ts, and every body must be listed here.
   */
  copy: Localized<PostCopy>;
}

/* ── Portfolio ────────────────────────────────────────────────────────────── */

export type ProjectTier = 'flagship' | 'strategy' | 'ai-ux';
export type ProjectKind = 'case-study' | 'prototype';
export type ProjectState = 'published' | 'archived' | 'coming-soon';

/**
 * Where a figure comes from. `illustrative` figures are placeholders and must
 * be labelled as such wherever they are shown (strategy §6.6, decision D2).
 */
export type MetricSource = 'measured' | 'estimated' | 'illustrative';

export interface Metric {
  text: Localized;
  source: MetricSource;
}

export type PrototypePlatform = 'web' | 'ios' | 'android';

export interface Prototype {
  id: string;
  platform: PrototypePlatform;
  /** Short platform label: "iOS 26", "Web Portal". */
  label: string;
  /** Route of the running prototype, without a locale prefix. */
  href: string;
  /** True when the route lives under /[locale]. */
  localizedRoute: boolean;
  icon: string;
  /** One line for search results. */
  summary: string;
  keywords: string[];
}

export interface Project {
  /** URL segment under /portfolio, and the `data-project` identity key. */
  slug: string;
  tier: ProjectTier;
  kind: ProjectKind;
  state: ProjectState;
  /** Cover image, as a path under /public. */
  cover: string;
  icon: string;
  keywords: string[];
  /** Languages the case-study page itself is written in. */
  translated: Locale[];
  title: Localized;
  /** The kind of work, shown as the card badge. */
  discipline: Localized;
  summary: Localized;
  /** Figures. Each one states its source. */
  metrics: Metric[];
  /** Short non-numeric chips: platforms, deliverables. */
  highlights: string[];
  prototypes?: Prototype[];
}

/* ── Audio ────────────────────────────────────────────────────────────────── */

export type AudioItem = AudioMetadata;
export type AudioLibraryInfo = AudioLibraryConfig;

/* ── Prompts ──────────────────────────────────────────────────────────────── */

export const PROMPT_CATEGORIES = [
  'Product Strategy',
  'Design Systems',
  'Agentic UX',
  'UI Architecture',
  'UX Research',
] as const;

export type PromptCategory = (typeof PROMPT_CATEGORIES)[number];

export interface PromptVariable {
  /** Name used as `{{key}}` in the template. */
  key: string;
  defaultVal: string;
}

export interface PromptBlueprint {
  id: string;
  category: PromptCategory;
  title: string;
  summary: string;
  modelFit: string;
  expectedArtifact: string;
  variables: PromptVariable[];
  /** Prompt text. Every `{{key}}` must be declared in `variables`. */
  template: string;
}
