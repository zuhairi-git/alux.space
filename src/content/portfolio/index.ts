/**
 * Portfolio collection. The order here is the order on the hub, within a tier.
 *
 * To add a project: create `<slug>.ts` beside this file, add it to the list
 * below, and create the route at src/app/[locale]/portfolio/<slug>/page.tsx.
 */
import type { Project, ProjectTier, Prototype } from '../schema';

import workflow from './workflow';
import marketIntelligence from './market-intelligence';
import jobseeking from './jobseeking';
import healthcarePrioritization from './healthcare-prioritization';
import accessibility from './accessibility';
import gameStrategy from './game-strategy';
import promptforge from './promptforge';
import axiom from './axiom';
import delegate from './delegate';
import intelligenceByDesign from './intelligence-by-design';
import promptAsUx from './prompt-as-ux';
import cueMasters from './cue-masters';
import droneDrift from './drone-drift';
import flappyPaper from './flappy-paper';
import hollowCounty from './hollow-county';
import horizonRacer from './horizon-racer';
import mugSquads from './mug-squads';
import quanto from './quanto';
import sugarBreak from './sugar-break';
import unhoard from './unhoard';
import warverse from './warverse';

export const projects: Project[] = [
  workflow,
  marketIntelligence,
  jobseeking,
  healthcarePrioritization,
  accessibility,
  gameStrategy,
  promptforge,
  axiom,
  delegate,
  intelligenceByDesign,
  promptAsUx,
  cueMasters,
  droneDrift,
  flappyPaper,
  hollowCounty,
  horizonRacer,
  mugSquads,
  quanto,
  sugarBreak,
  unhoard,
  warverse,
];

/** Tiers in the order the hub shows them. */
export const PROJECT_TIERS: ProjectTier[] = ['flagship', 'strategy', 'ai-ux', 'games'];

export const publishedProjects: Project[] = projects.filter(
  (project) => project.state === 'published'
);

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/** Route of a case study, without a locale prefix. */
export function projectPath(project: Project): string {
  return `/portfolio/${project.slug}`;
}

/** Href of a prototype for a visitor reading in `locale`. */
export function prototypeHref(prototype: Prototype, locale: string): string {
  return prototype.localizedRoute ? `/${locale}${prototype.href}` : prototype.href;
}

/** Every running prototype, paired with the project it belongs to. */
export const prototypes: { project: Project; prototype: Prototype }[] = publishedProjects.flatMap(
  (project) => (project.prototypes ?? []).map((prototype) => ({ project, prototype }))
);
