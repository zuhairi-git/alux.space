import { useId, type ReactNode } from 'react';
import type { Point } from '../doors';

/** The hand all stand-ins are drawn with: a few soft shapes in the colours of the world (--sc-*). */

const round = (value: number) => Math.round(value * 10) / 10;

/** A smooth line through points (Catmull-Rom, written as cubic Béziers). */
export function curve(points: readonly Point[]) {
  let path = `M${round(points[0][0])} ${round(points[0][1])}`;
  for (let index = 0; index < points.length - 1; index++) {
    const before = points[Math.max(0, index - 1)];
    const from = points[index];
    const to = points[index + 1];
    const after = points[Math.min(points.length - 1, index + 2)];
    path += `C${round(from[0] + (to[0] - before[0]) / 6)} ${round(from[1] + (to[1] - before[1]) / 6)} ${round(to[0] - (after[0] - from[0]) / 6)} ${round(to[1] - (after[1] - from[1]) / 6)} ${round(to[0])} ${round(to[1])}`;
  }
  return path;
}

export const shape = (...points: readonly Point[]) => `M${points.map(([x, y]) => `${round(x)} ${round(y)}`).join('L')}Z`;

/** Gradients need ids that are unique even when a scene appears twice on a page. */
export function useInk() {
  const instance = useId().replace(/[^a-zA-Z0-9]/g, '');
  return { id: (name: string) => `${instance}-${name}`, ink: (name: string) => `url(#${instance}-${name})` };
}

/** Where the sky meets the water on the board of 1600 × 1000. */
export const HORIZON = 580;

/** The board every layer of a landscape is drawn on. */
export const Board = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 1600 1000" fill="none" aria-hidden="true" focusable="false">
    {children}
  </svg>
);

/** The stops of a gradient: [offset, colour, opacity]. */
export const Stops = ({ of }: { of: readonly (readonly [at: number, colour: string, opacity?: number])[] }) => (
  <>
    {of.map(([at, colour, opacity]) => (
      <stop key={at} offset={at} stopColor={`var(--sc-${colour})`} stopOpacity={opacity} />
    ))}
  </>
);

/** The same small irregularities every time, so the server and the browser draw the same. */
export const some = (seed: number) => {
  const value = Math.sin(seed * 127.1) * 43758.5453;
  return value - Math.floor(value);
};
