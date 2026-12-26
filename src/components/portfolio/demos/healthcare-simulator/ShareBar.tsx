import React from 'react';
import { CRITERIA, type Criterion, type Weights } from './model';

/**
 * One hue at four strengths. A goal keeps its strength everywhere, so the
 * swatch on its slider is the key to its part of every bar.
 */
const INK: Record<Criterion, string> = {
  safety: 'var(--project-accent)',
  ux: 'color-mix(in oklab, var(--project-accent) 75%, var(--surface-1))',
  debt: 'color-mix(in oklab, var(--project-accent) 54%, var(--surface-1))',
  arr: 'color-mix(in oklab, var(--project-accent) 36%, var(--surface-1))',
};

export function Swatch({ criterion, className = '' }: { criterion: Criterion; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block size-2.5 shrink-0 rounded-[3px] ${className}`}
      style={{ background: INK[criterion] }}
    />
  );
}

/**
 * A bar from 0 to 100 made of one part per goal. The numbers it draws are
 * always written beside it, so it is hidden from assistive technology.
 */
export function ShareBar({ parts, className = '' }: { parts: Weights; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`flex gap-0.5 overflow-hidden rounded-[4px] bg-[color-mix(in_oklab,var(--foreground)_7%,transparent)] ${className}`}
    >
      {CRITERIA.map((criterion) => (
        <span
          key={criterion}
          className="min-w-0 transition-[width] duration-200 motion-reduce:transition-none"
          style={{ width: `${parts[criterion]}%`, background: INK[criterion] }}
        />
      ))}
    </div>
  );
}
