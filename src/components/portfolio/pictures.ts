import { getProject } from '@/content/portfolio';
import type { ProjectSlug } from './ProjectScope';

/** The picture a case study opens with. */
export interface CasePicture {
  src: string;
  /** Width by height. */
  ratio: number;
}

const image = (path: string) => `/images/portfolio/${path}.jpg`;
/** The cover of a game, with its name in it. */
const cover = { ratio: 1024 / 500 };

/** Shown whole, so this says how wide each one is. The file is the cover of the project, unless `src` names a better one. */
const PICTURES: Record<ProjectSlug, { src?: string; ratio: number }> = {
  workflow: { ratio: 1.5 },
  'market-intelligence': { ratio: 1.5 },
  jobseeking: { ratio: 1.5 },
  'healthcare-prioritization': { ratio: 1.5 },
  accessibility: { ratio: 1.5 },
  'game-strategy': { ratio: 4 / 3 },
  promptforge: { ratio: 1.5 },
  axiom: { ratio: 1.5 },
  delegate: { ratio: 16 / 9 },
  'intelligence-by-design': { ratio: 16 / 9 },
  'prompt-as-ux': { ratio: 16 / 9 },
  'hollow-county': { src: image('hollow-county/friends-prime'), ratio: 1.6 },
  warverse: { src: image('warverse/heroes-group'), ratio: 16 / 9 },
  'cue-masters': cover,
  'drone-drift': cover,
  'flappy-paper': cover,
  'horizon-racer': cover,
  'mug-squads': cover,
  quanto: cover,
  'sugar-break': cover,
  unhoard: cover,
};

export function casePicture(slug: ProjectSlug): CasePicture | undefined {
  const project = getProject(slug);
  if (!project) return undefined;
  const { src = project.cover, ratio } = PICTURES[slug];
  return { src, ratio };
}
