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
  /** The words of the title to highlight on the article page, exactly as they stand in it. */
  mark?: string;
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
  /** Credit line shown under the cover, when the image requires one. */
  imageCredit?: string;
  tags: string[];
  /** Estimated reading time in whole minutes. */
  readingMinutes: number;
  /** Leads the index. At most one post may set it. */
  featured?: boolean;
  /** Slug of the audio item that narrates this post. */
  audio?: string;
  /** Slugs of case studies linked from the end of the article. */
  relatedProjects?: string[];
  /** Slugs of posts to suggest. Without it, posts that share the most tags are used. */
  related?: string[];
  /**
   * Title and description per language. Every language listed here must have
   * a `<locale>.md` body beside post.ts, and every body must be listed here.
   */
  copy: Localized<PostCopy>;
}

/* ── Portfolio ────────────────────────────────────────────────────────────── */

export type ProjectTier = 'flagship' | 'strategy' | 'ai-ux' | 'games';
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
  /**
   * Title and description for search results and link previews. Without it the
   * page uses `<title> Case Study | Portfolio` and the summary.
   */
  seo?: Localized<{ title: string; description: string }>;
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

/* ── Case studies ─────────────────────────────────────────────────────────── */

/**
 * A case study is a short brief and a list of chapters; a chapter is a list
 * of blocks. The kit in src/components/portfolio renders each block type, so
 * a study is written as content and never lays itself out.
 *
 * One file per language: src/content/portfolio/<slug>/<locale>.ts.
 */
export interface CaseStudy {
  /** The name of the study, with its key word ==highlighted==. */
  title: string;
  /** One line under the title. */
  subtitle: string;
  /** The product's store icon, as a path under /public, shown in the hero. */
  appIcon?: string;
  /** Disciplines or roles, listed under the subtitle. */
  roles: string[];
  /** The fact strip under the hero: type of project, timeline, tools. */
  facts: { icon: string; label: string; value: string }[];
  actions: {
    /** Label of the link to the prototype chapter. */
    prototype?: string;
    /** Label of the link to the study's slide deck, at `<study>/deck`. */
    deck?: string;
    /** Label of the link to the design system. */
    designSystem?: string;
    /** Link to the product's store listing, once it is live. */
    store?: { label: string; href: string };
    /** Link to the product's video on YouTube. Its first picture is images/portfolio/<slug>/video.jpg. */
    video?: { label: string; href: string };
  };
  chapters: CaseStudyChapter[];
}

export interface CaseStudyChapter {
  /** Stable key, the same in every language. */
  key: string;
  title: string;
  icon?: string;
  blocks: StudyBlock[];
}

export interface Persona {
  name: string;
  role: string;
  /** Portrait, as a path under /public. */
  photo: string;
  /** Their situation in their own words, or one line that sums it up. */
  quote?: string;
  /** Short facts such as age, city or experience. */
  facts?: { label: string; value: string }[];
  traits?: string[];
  needs?: string[];
  goals?: string[];
  painPoints?: string[];
}

/** One side of a before-and-after comparison. */
export interface CompareSide {
  label: string;
  title?: string;
  text?: string;
  points?: string[];
}

export interface StandoffSide {
  name: string;
  position: string;
  reason: string;
}

/**
 * Text fields may use three marks: ==highlighted==, **strong** and `code`.
 * Everything else is plain text; the layout belongs to the block.
 *
 * The highlighter says "this is the point". A study marks its title, one
 * phrase of its lead and its outcome, and little else.
 */
export type StudyBlock =
  /**
   * Running text. `lead` sets the first paragraph large: for the opening of a
   * study, or the sentence a chapter comes down to.
   */
  | { type: 'prose'; paragraphs: string[]; lead?: boolean }
  /** A sub-heading inside a chapter. */
  | { type: 'heading'; text: string }
  | { type: 'list'; items: string[] }
  /**
   * Short named items: requirements, recommendations, deliverables. Each is a
   * row, its name at the start and its text beside it; with `columns: 3` they
   * stand side by side instead. `meta` is a small label under the name;
   * `points` is a short list under the text. `large` sets the texts of the
   * rows large, for a few short sentences that are the point themselves.
   */
  | {
      type: 'features';
      columns?: 1 | 2 | 3;
      large?: boolean;
      items: { icon: string; title: string; meta?: string; text?: string; points?: string[] }[];
    }
  /**
   * An ordered sequence: a journey, a process, a roadmap. `meta` is the time
   * or phase, `points` what happens in it.
   */
  | { type: 'steps'; items: { title: string; meta?: string; text?: string; points?: string[] }[] }
  /** Two states side by side. The second is the one that was reached, and is highlighted. */
  | { type: 'compare'; before: CompareSide; after: CompareSide }
  /** Two people or teams who wanted opposite things: what each held, set large, and why. */
  | { type: 'standoff'; caption: string; sides: [StandoffSide, StandoffSide] }
  /** Decisions as they were taken: what was open, what was chosen and why. */
  | {
      type: 'decisions';
      labels: { context: string; options?: string; decision: string; consequence?: string };
      items: {
        title: string;
        /** "Accepted", "Deferred", "Rejected", in the language of the study. */
        status?: string;
        context: string;
        options?: string[];
        decision: string;
        consequence?: string;
      }[];
    }
  /**
   * A small table. `caption` names it for everyone, not only for screen
   * readers. `marked` highlights the row that decides; `struck` strikes out
   * the name of one that was turned down.
   */
  | {
      type: 'matrix';
      caption: string;
      columns: string[];
      rows: { header: string; cells: string[]; marked?: boolean; struck?: boolean }[];
      note?: string;
    }
  /** The parts of a system, from the outside in: apps, services, data. */
  | { type: 'layers'; items: { title: string; text?: string; nodes: string[] }[] }
  /**
   * Parts of a whole, as one bar and a list. Values are weights; they need not
   * add up to 100. The first part is the one the figure is about, and is
   * highlighted.
   */
  | {
      type: 'shares';
      label: string;
      source: MetricSource;
      items: { label: string; value: number; text?: string }[];
    }
  /** Links to work outside the study: a repository, a tool, an article. */
  | {
      type: 'links';
      items: { icon: string; title: string; text?: string; href: string; external?: boolean }[];
    }
  | { type: 'quote'; text: string; cite?: string }
  | { type: 'code'; language: string; code: string; caption?: string }
  /** A line of short labels: focus areas, platforms. */
  | { type: 'chips'; items: { icon: string; label: string }[] }
  /**
   * A labelled statement set apart from the text: a test scenario, a
   * constraint. After a prose block it stands in the margin beside it, and if
   * the prose ends in a highlighted phrase, the stroke runs on to the note.
   */
  | { type: 'note'; label: string; text: string }
  | {
      type: 'personas';
      /** Headings for the lists the personas have. */
      labels: { traits?: string; needs?: string; goals?: string; painPoints?: string };
      items: Persona[];
    }
  /** Figures. Each one states where it comes from. */
  | { type: 'metrics'; items: { value: string; label: string; source: MetricSource }[] }
  /**
   * Screenshots of the shipped product. `src` is a path under /public; `alt`
   * says what the picture shows. Portrait shots (phones) sit four across,
   * landscape shots (desktop, store graphics) two across. `ratio` is the
   * shape of the files when it is not the usual 9/16 or 16/9, so a game
   * screen is shown whole instead of losing its edges to a crop.
   */
  | {
      type: 'gallery';
      orientation: 'portrait' | 'landscape';
      ratio?: '1/2' | '16/10';
      /** A `wide` landscape picture takes a whole row. */
      items: { src: string; alt: string; caption?: string; wide?: boolean }[];
    }
  /**
   * The running prototypes of the project. Labels and notes are keyed by the
   * prototype ids in the project file.
   */
  | {
      type: 'stage';
      intro?: string;
      labels: Record<string, string>;
      badges: Record<string, string>;
      notes: Record<string, string[]>;
    }
  /**
   * A working demo, by its id in src/components/portfolio/demos. `title` is
   * its heading; `intro` says what to try.
   */
  | { type: 'demo'; id: DemoId; title: string; intro?: string };

/**
 * Demos that run inside a case study. Each id has a component in
 * src/components/portfolio/demos/index.tsx.
 */
export const DEMO_IDS = [
  'healthcare-simulator',
  'accessibility-audit',
  'game-economy',
  'promptforge-canvas',
  'axiom-workbench',
  'delegate-control-center',
  'intelligence-before-after',
  'prompt-conversation',
] as const;

export type DemoId = (typeof DEMO_IDS)[number];
