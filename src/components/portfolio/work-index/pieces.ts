import type { Project } from '@/content/schema';
import type { Hanging } from './hang';

/** One picture in a frame. */
export interface Print {
  src: string;
  /** Width by height, as it is cut. */
  ratio: string;
  /** What stays in the cut, as an object-position. */
  at?: string;
  /** A running prototype, by its id. Other pictures take their alt text from the study. */
  prototype?: string;
  /** The picture in the study that this one is a part of, for its alt text. */
  from?: string;
  /** The screen of a phone. It is shown in one, and whole, so `ratio` is that of the file. */
  phone?: boolean;
}

/** What shows a work: only pictures of the work itself, or the photograph it has always had. */
export interface Piece extends Hanging {
  print?: Print;
  /** A smaller one that hangs a little closer to you, and its width in hundredths of the large one. */
  second?: Print & { share: number };
  /** Screens of an app, side by side on one sheet: ids of prototypes with the light they are in. */
  screens?: readonly (readonly [prototype: string, light: 'light' | 'dark'])[];
}

const preview = (name: string) => `/images/previews/${name}.webp`;
const image = (path: string) => `/images/portfolio/${path}.jpg`;
/** One phone. */
const phone = (path: string, print?: Partial<Print>): Piece => ({ shape: 'tall', print: { src: image(path), ratio: '9 / 16', phone: true, ...print } });

/** In the order they hang, group by group: large beside small, wide beside upright. */
export const PIECES: Record<Project['slug'], Piece> = {
  workflow: {
    shape: 'wide',
    grand: true,
    print: { src: preview('workflow-portal-dark'), ratio: '16 / 10', at: '0 0', prototype: 'workflow-portal' },
    second: { src: preview('workflow-ios-light'), ratio: '392 / 800', prototype: 'workflow-ios', phone: true, share: 20 },
  },
  'market-intelligence': {
    shape: 'wide',
    screens: [
      ['market-intelligence-android', 'dark'],
      ['market-intelligence-ios', 'light'],
      ['market-intelligence-ios', 'dark'],
    ],
  },
  jobseeking: {
    shape: 'wide',
    screens: [
      ['jobseeking-ios', 'dark'],
      ['jobseeking-android', 'light'],
    ],
  },

  'healthcare-prioritization': { shape: 'wide', print: { src: image('healthcare/healthcare'), ratio: '4 / 5', at: '88% 50%' } },
  accessibility: { shape: 'wide', print: { src: image('accessibility/accessiblity-showcase'), ratio: '1 / 1', at: '62% 50%' } },
  'game-strategy': { shape: 'wide', print: { src: image('game-dev/cover'), ratio: '3 / 2', at: '50% 40%' } },
  // Its old picture was a man in a hood. It says nothing about the work, so its line is set large instead.
  promptforge: { shape: 'words' },
  axiom: { shape: 'wide', print: { src: image('five-cases/Axiom'), ratio: '3 / 2' } },
  delegate: { shape: 'wide', print: { src: image('five-cases/Delegate'), ratio: '1 / 1', at: '30% 50%' } },
  'intelligence-by-design': { shape: 'wide', print: { src: image('five-cases/IntelligencebyDesign'), ratio: '4 / 5', at: '18% 50%' } },
  'prompt-as-ux': { shape: 'wide', print: { src: image('five-cases/PromptasUX'), ratio: '3 / 2' } },

  'cue-masters': phone('cue-masters/duel', { ratio: '1 / 2' }),
  'drone-drift': { shape: 'wide', print: { src: image('drone-drift/tablet-coast-run'), ratio: '16 / 10' } },
  'hollow-county': {
    shape: 'wide',
    print: { src: image('hollow-county/neon-tide-driving'), ratio: '16 / 10' },
    second: { src: image('hollow-county/friends-ink'), ratio: '16 / 10', share: 34 },
  },
  'flappy-paper': phone('flappy-paper/06-sea'),
  'mug-squads': phone('mug-squads/13-multiverse'),
  'horizon-racer': { shape: 'wide', print: { src: image('horizon-racer/high-country-race'), ratio: '16 / 9' } },
  // The picture in the study has a phone in it already. This is what is on its screen.
  quanto: phone('quanto/home-screen', { ratio: '458 / 817', from: image('quanto/01-home') }),
  'sugar-break': phone('sugar-break/sugar-break'),
  unhoard: phone('unhoard/nest'),
  warverse: { shape: 'wide', grand: true, print: { src: image('warverse/heroes-poster'), ratio: '16 / 9' } },
};
