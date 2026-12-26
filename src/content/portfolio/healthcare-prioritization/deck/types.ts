import type { Localized } from '../../../schema';

/**
 * The executive deck: what its slides say, written once per language.
 *
 * The page (src/components/portfolio/deck) and the PowerPoint, Word and print
 * exports all read this object. A slide says what it is about through `kind`;
 * how that kind looks is decided by the component and the export that draw it.
 *
 * `key`, `kind` and `part` are the same in every language.
 */
export interface DeckContent {
  /** The page heading, the only h1. */
  heading: string;
  /** Title and description for search results and link previews. */
  seo: { title: string; description: string };
  /** The deck's own name, repeated at the foot of exported and printed slides. */
  name: string;
  slides: DeckSlide[];
}

interface SlideBase {
  /** Stable key, and what an agenda entry points to. */
  key: string;
  /** Position in the agenda of the part this slide belongs to, from 0. */
  part?: number;
  /** The one thing the slide says. */
  title: string;
}

export interface TitleSlide extends SlideBase {
  kind: 'title';
  label: string;
  lead: string;
  author: string;
}

export interface AgendaSlide extends SlideBase {
  kind: 'agenda';
  /** `slide` is the key of the slide the part starts on. */
  items: { title: string; text: string; slide: string }[];
}

/** What every request was weighed against. `weight` 3 is the heaviest. */
export interface CriteriaSlide extends SlideBase {
  kind: 'criteria';
  lead: string;
  items: { label: string; level: string; weight: 1 | 2 | 3 }[];
}

export interface RankedItem {
  title: string;
  /** What it touches. */
  affects: string;
  why: string;
  level: string;
  tags: string[];
}

/** Requests in the order they are taken. */
export interface RankingSlide extends SlideBase {
  kind: 'ranking';
  affectsLabel: string;
  items: RankedItem[];
  note: string;
}

export interface RejectedSlide extends SlideBase {
  kind: 'rejected';
  request: string;
  status: string;
  tags: string[];
  verdict: string;
}

export interface ReasonsSlide extends SlideBase {
  kind: 'reasons';
  items: { title: string; text: string }[];
  /** What would have to be in place first. */
  condition: { title: string; text: string };
}

export interface DeckSide {
  name: string;
  position: string;
  pressures: string[];
}

export interface SidesSlide extends SlideBase {
  kind: 'sides';
  sides: [DeckSide, DeckSide];
  question: string;
}

export interface StatementSlide extends SlideBase {
  kind: 'statement';
  text: string;
}

export interface StepsSlide extends SlideBase {
  kind: 'steps';
  items: { title: string; text?: string; points?: { term: string; text: string }[] }[];
}

/** Two lanes that run at the same time and meet at one gate. */
export interface ActionsSlide extends SlideBase {
  kind: 'actions';
  lanes: [{ owner: string; text: string }, { owner: string; text: string }];
  gate: { title: string; text: string };
  outcome: string;
}

export interface MeetingsSlide extends SlideBase {
  kind: 'meetings';
  items: { title: string; who: string; text: string; points: string[] }[];
  /** What the meetings lead to. */
  decision: string;
  outcome: string;
}

export interface PrinciplesSlide extends SlideBase {
  kind: 'principles';
  lead: string;
  items: { title: string; text: string }[];
}

export interface ClosingSlide extends SlideBase {
  kind: 'closing';
  text: string;
  invitation: string;
}

export type DeckSlide =
  | TitleSlide
  | AgendaSlide
  | CriteriaSlide
  | RankingSlide
  | RejectedSlide
  | ReasonsSlide
  | SidesSlide
  | StatementSlide
  | StepsSlide
  | ActionsSlide
  | MeetingsSlide
  | PrinciplesSlide
  | ClosingSlide;

/**
 * The controls around the slides. They are in the visitor's language even
 * where the slides fall back to English.
 */
export interface DeckLabels {
  /** Name of the deck region. */
  region: string;
  back: string;
  fallback: string;
  previous: string;
  next: string;
  /** Read out when the slide changes: {{current}}, {{total}}, {{title}}. */
  announcement: string;
  allSlides: string;
  openFullscreen: string;
  closeFullscreen: string;
  exports: string;
  powerpoint: string;
  powerpointNote: string;
  word: string;
  wordNote: string;
  print: string;
  printNote: string;
  preparing: string;
  ready: string;
  failed: string;
  keys: string;
}

export type LocalizedLabels = Localized<DeckLabels>;
