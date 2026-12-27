import type { Colours } from '../types';
import { css, mix, rgbOf, type Rgb } from './colour';
import type { Point } from './geometry';

/** `pulls`: how much each body pulled there. `calm`: how balanced it was. `at`: when, in seconds. */
export type Mark = Point & { pulls: readonly [number, number, number]; calm: number; at: number };

/** Seconds that the path stays to be seen: almost one round of the orbit. */
export const MEMORY = 5.4;

/**
 * The path, fine and tapering into the past. Out of balance it has the colour of whoever pulled hardest there;
 * in balance it has its own. Lines are solid and only get thinner and paler, so no joint shows through another.
 */
export function drawTrail(ctx: CanvasRenderingContext2D, marks: readonly Mark[], now: number, colours: Colours, weight: number) {
  const trims = colours.trim.map((colour) => rgbOf(ctx, colour)) as [Rgb, Rgb, Rgb];
  const [own, paper] = [rgbOf(ctx, colours.accent), rgbOf(ctx, colours.paper)];
  ctx.lineCap = ctx.lineJoin = 'round';
  // Three steps share a colour: too short to notice, and a third of the work.
  for (let n = 0; n < marks.length - 1; n += 3) {
    const { pulls: [a, b, c], calm, at } = marks[n];
    const fresh = Math.max(0, 1 - (now - at) / MEMORY);
    const pulled: Rgb = [0, 1, 2].map((part) => trims[0][part] * a + trims[1][part] * b + trims[2][part] * c) as unknown as Rgb;
    ctx.strokeStyle = css(mix(paper, mix(pulled, own, calm), 0.12 + 0.88 * Math.sqrt(fresh)));
    ctx.lineWidth = weight * (0.12 + 0.88 * fresh);
    ctx.beginPath();
    ctx.moveTo(marks[n].x, marks[n].y);
    for (let next = n + 1; next <= Math.min(n + 3, marks.length - 1); next++) ctx.lineTo(marks[next].x, marks[next].y);
    ctx.stroke();
  }
}
