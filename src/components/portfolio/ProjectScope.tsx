'use client';

import React, { createContext, useContext } from 'react';

/**
 * ProjectScope — marks a case study as belonging to a project.
 *
 * It sets `data-project`, which switches on that project's accent and type
 * voice for everything inside (src/design-system/projects.css), and tells the
 * case-study kit which project it is rendering, through `useProject()`. It
 * adds no box of its own: `display: contents` keeps the page layout exactly
 * as it was.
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

export function isProjectSlug(value: string): value is ProjectSlug {
  return (PROJECT_SLUGS as readonly string[]).includes(value);
}

const ProjectContext = createContext<ProjectSlug | null>(null);

/** The project the surrounding case study belongs to, or null outside one. */
export function useProject(): ProjectSlug | null {
  return useContext(ProjectContext);
}

export default function ProjectScope({
  project,
  children,
}: {
  project: ProjectSlug;
  children: React.ReactNode;
}) {
  return (
    <ProjectContext.Provider value={project}>
      <div data-project={project} className="contents">
        {children}
      </div>
    </ProjectContext.Provider>
  );
}
