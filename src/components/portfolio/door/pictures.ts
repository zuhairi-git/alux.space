import { getProject } from '@/content/portfolio';
import type { ProjectSlug } from '../ProjectScope';

/** The picture behind the door of a case study. */
export interface DoorPicture {
  src: string;
  /** Width by height. */
  ratio: number;
  /** What it is about, as fractions of the picture. It stands in the middle of the door. */
  x: number;
  y: number;
}

const image = (path: string) => `/images/portfolio/${path}.jpg`;
/** The cover of a game: the art stands beside its name, and the name comes into view as you walk in. */
const cover = (x: number, y = 0.5) => ({ ratio: 1024 / 500, x, y });

/** What stands in the door. The file is the cover of the project, unless `src` names a better one. */
const PLACES: Record<ProjectSlug, Omit<DoorPicture, 'src'> & { src?: string }> = {
  workflow: { ratio: 1.5, x: 0.4, y: 0.5 },
  'market-intelligence': { ratio: 1.5, x: 0.6, y: 0.4 },
  jobseeking: { ratio: 1.5, x: 0.58, y: 0.5 },
  'healthcare-prioritization': { ratio: 1.5, x: 0.68, y: 0.5 },
  accessibility: { ratio: 1.5, x: 0.46, y: 0.5 },
  'game-strategy': { ratio: 4 / 3, x: 0.36, y: 0.4 },
  promptforge: { ratio: 1.5, x: 0.54, y: 0.5 },
  axiom: { ratio: 1.5, x: 0.35, y: 0.5 },
  delegate: { ratio: 16 / 9, x: 0.42, y: 0.5 },
  'intelligence-by-design': { ratio: 16 / 9, x: 0.32, y: 0.5 },
  'prompt-as-ux': { ratio: 16 / 9, x: 0.5, y: 0.5 },
  'hollow-county': { src: image('hollow-county/friends-prime'), ratio: 1.6, x: 0.5, y: 0.5 },
  warverse: { src: image('warverse/heroes-group'), ratio: 16 / 9, x: 0.5, y: 0.5 },
  'cue-masters': cover(0.7),
  'drone-drift': cover(0.77),
  'flappy-paper': cover(0.72),
  'horizon-racer': cover(0.69),
  'mug-squads': cover(0.64),
  quanto: cover(0.27),
  'sugar-break': cover(0.26),
  unhoard: cover(0.78),
};

export function doorPicture(slug: ProjectSlug): DoorPicture | undefined {
  const project = getProject(slug);
  if (!project) return undefined;
  return { ...PLACES[slug], src: PLACES[slug].src ?? project.cover };
}
