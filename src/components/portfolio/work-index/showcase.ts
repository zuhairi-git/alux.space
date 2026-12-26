import type { Project, StudyBlock } from '@/content/schema';

/**
 * What a row of the index shows, per project: the strip of picture in the
 * closed row, and the pictures or the key lines of the open one. The words all
 * come from the project and its case study; this file only points at them.
 */

export interface Shot {
  src: string;
  /** A running prototype, named by its platform. Other pictures take their alt text from the study. */
  prototype?: string;
  phone?: boolean;
  /** Share of the row's width. */
  grow: number;
  /** Focus of the crop, as an object-position. */
  at: string;
}

export interface LinesSource {
  chapter: string;
  block: Extract<StudyBlock['type'], 'matrix' | 'steps' | 'features' | 'list'>;
  /** Which entries to show: from, to (exclusive). */
  take?: [from: number, to: number];
  /** For a table: the cells that make up the note. */
  cells?: number[];
  /** The line that matters most, and which half of it is marked. `all` marks every note. */
  mark?: { line: number | 'all'; part: 'title' | 'note' };
  /** The line that was turned down. */
  strike?: number;
}

export interface Showcase {
  slit?: { src: string; at: string; zoom: number };
  shots?: Shot[];
  /** Height of the pictures: wide covers are lower than screens. */
  frame?: 'cover' | 'single';
  lines?: LinesSource;
}

const preview = (name: string) => `/images/previews/${name}.webp`;
const image = (path: string) => `/images/portfolio/${path}.jpg`;

const screens = (id: string, zoomed: Showcase['slit']): Showcase => ({
  slit: zoomed,
  shots: [
    { src: preview(`${id}-ios-light`), prototype: `${id}-ios`, phone: true, grow: 1, at: '50% 0' },
    { src: preview(`${id}-ios-dark`), prototype: `${id}-ios`, phone: true, grow: 1, at: '50% 0' },
  ],
});

const game = (
  slit: [path: string, at: string, zoom: number],
  wide: [path: string, at: string, grow: number],
  second: [path: string, at: string],
  frame?: Showcase['frame']
): Showcase => ({
  slit: { src: image(slit[0]), at: slit[1], zoom: slit[2] },
  shots: [
    { src: image(wide[0]), at: wide[1], grow: wide[2] },
    { src: image(second[0]), at: second[1], grow: 1, phone: true },
  ],
  frame,
});

export const SHOWCASE: Record<Project['slug'], Showcase> = {
  workflow: {
    slit: { src: preview('workflow-portal-dark'), at: '30% 62%', zoom: 2.6 },
    shots: [
      { src: preview('workflow-portal-dark'), prototype: 'workflow-portal', grow: 1.907, at: '0 0' },
      { src: preview('workflow-ios-light'), prototype: 'workflow-ios', phone: true, grow: 1, at: '50% 0' },
    ],
  },
  'market-intelligence': screens('market-intelligence', {
    src: preview('market-intelligence-ios-dark'),
    at: '50% 36%',
    zoom: 1.2,
  }),
  jobseeking: screens('jobseeking', { src: preview('jobseeking-ios-light'), at: '0% 79%', zoom: 1.6 }),

  'healthcare-prioritization': {
    lines: { chapter: 'priorities', block: 'matrix', cells: [1, 2], mark: { line: 0, part: 'title' }, strike: 4 },
  },
  accessibility: {
    lines: { chapter: 'principles', block: 'list', mark: { line: 1, part: 'note' } },
  },
  'game-strategy': {
    lines: { chapter: 'concept-and-ux', block: 'matrix', take: [0, 4], cells: [0], mark: { line: 0, part: 'note' } },
  },
  promptforge: {
    lines: { chapter: 'structured-prompt', block: 'steps', take: [1, 6], mark: { line: 4, part: 'title' } },
  },
  axiom: {
    lines: { chapter: 'erosion', block: 'matrix', cells: [0], mark: { line: 'all', part: 'note' } },
  },
  delegate: {
    lines: { chapter: 'trust', block: 'features', mark: { line: 2, part: 'title' } },
  },
  'intelligence-by-design': {
    lines: { chapter: 'embedded-workflow', block: 'features', mark: { line: 'all', part: 'note' } },
  },
  'prompt-as-ux': {
    lines: { chapter: 'mapping', block: 'matrix', cells: [0] },
  },

  'cue-masters': game(
    ['cue-masters/cover', '92% 80%', 2.2],
    ['cue-masters/tablet-snooker', '50% 100%', 2.6],
    ['cue-masters/world-grand-club', '50% 30%']
  ),
  'drone-drift': game(
    ['drone-drift/tablet-coast-run', '74% 28%', 2.4],
    ['drone-drift/tablet-coast-run', '50% 0', 2.6],
    ['drone-drift/01-coast-run', '50% 0']
  ),
  'flappy-paper': game(
    ['flappy-paper/cover', '85% 60%', 1.9],
    ['flappy-paper/cover', '30% 50%', 2.8],
    ['flappy-paper/03-multiverse', '50% 20%'],
    'cover'
  ),
  'hollow-county': game(
    ['hollow-county/cover', '45% 22%', 1.5],
    ['hollow-county/friends-prime', '50% 40%', 2.8],
    ['hollow-county/fracture-ink', '0 0'],
    'cover'
  ),
  'horizon-racer': game(
    ['horizon-racer/halo-city-wide', '50% 62%', 1.5],
    ['horizon-racer/halo-city-wide', '50% 60%', 2.6],
    ['horizon-racer/neon-rain', '50% 70%']
  ),
  'mug-squads': game(
    ['mug-squads/cover', '81% 42%', 1.8],
    ['mug-squads/cover', '100% 50%', 1.26],
    ['mug-squads/01-arena', '50% 60%']
  ),
  quanto: game(
    ['quanto/cover', '12% 50%', 2.5],
    ['quanto/cover', '40% 50%', 2.8],
    ['quanto/06-trail', '50% 0'],
    'cover'
  ),
  'sugar-break': game(
    ['sugar-break/cover', '4% 50%', 2.4],
    ['sugar-break/cover', '50% 50%', 2.8],
    ['sugar-break/sugar-pop', '50% 40%'],
    'cover'
  ),
  unhoard: game(
    ['unhoard/cover', '95% 50%', 2.4],
    ['unhoard/cover', '50% 50%', 2.8],
    ['unhoard/path', '50% 100%'],
    'cover'
  ),
  warverse: {
    slit: { src: image('warverse/heroes-poster'), at: '45% 0%', zoom: 1.7 },
    shots: [{ src: image('warverse/heroes-poster'), at: '50% 29%', grow: 1 }],
    frame: 'single',
  },
};
