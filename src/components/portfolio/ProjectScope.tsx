import React from 'react';

/**
 * ProjectScope — marks a case study as belonging to a project.
 *
 * It sets `data-project`, which gives everything inside that project's accent
 * in the worlds that have one (src/design-system/projects.css). It adds no box
 * of its own: `display: contents` keeps the page layout exactly as it was.
 *
 *   <ProjectScope project="axiom">
 *     <AxiomClient />
 *   </ProjectScope>
 */

export const PROJECT_SLUGS = [
  'workflow',
  'market-intelligence',
  'jobseeking',
  'healthcare-prioritization',
  'accessibility',
  'game-strategy',
  'promptforge',
  'axiom',
  'delegate',
  'intelligence-by-design',
  'prompt-as-ux',
  'cue-masters',
  'drone-drift',
  'flappy-paper',
  'hollow-county',
  'horizon-racer',
  'mug-squads',
  'quanto',
  'sugar-break',
  'unhoard',
  'warverse',
] as const;

export type ProjectSlug = (typeof PROJECT_SLUGS)[number];

export default function ProjectScope({
  project,
  children,
}: {
  project: ProjectSlug;
  children: React.ReactNode;
}) {
  return (
    <div data-project={project} className="contents">
      {children}
    </div>
  );
}
