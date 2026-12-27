import type { Draw } from '../types';
import { css, mix, rgbOf } from './colour';
import { SIDES, type Three } from './geometry';

/** Seconds for one round. Slow enough to be seen only by who looks for it. */
const ROUND = 40;

/** The balance as a mark: three equal bodies, and the product on its course between them. */
export const sketch = (): Draw => ({ ctx, width, height, time, still, colours }) => {
  const rise = Math.sqrt(3) / 2;
  const edge = Math.max(3, Math.min(width, height) * 0.08);
  // The bodies are 0.13 of a side: they stay discs, not dots, in the smallest door.
  const side = Math.min((width - edge * 2) / 1.26, (height - edge * 2) / (rise + 0.26), 300);
  const body = side * 0.13;
  const [x, top] = [width / 2, (height - side * rise) / 2];
  const bodies: Three = [{ x, y: top }, { x: x - side / 2, y: top + side * rise }, { x: x + side / 2, y: top + side * rise }];
  const radius = side / (2 * Math.sqrt(3));
  const y = top + (side * rise * 2) / 3;
  const [paper, soft, accent] = [colours.paper, colours.soft, colours.accent].map((colour) => rgbOf(ctx, colour));

  ctx.lineWidth = 1;
  ctx.strokeStyle = css(mix(paper, soft, 0.55));
  ctx.beginPath();
  for (const [a, b] of SIDES) {
    ctx.moveTo(bodies[a].x, bodies[a].y);
    ctx.lineTo(bodies[b].x, bodies[b].y);
  }
  ctx.stroke();

  // Its path thins out behind it, once round.
  const head = -0.6 + (still ? 0 : (time / ROUND) * Math.PI * 2);
  const steps = 60;
  ctx.lineCap = 'round';
  for (let n = steps; n > 0; n--) {
    const fresh = 1 - n / steps;
    ctx.strokeStyle = css(mix(paper, accent, 0.35 + 0.65 * fresh));
    ctx.lineWidth = Math.max(0.75, side * 0.022 * (0.2 + 0.8 * fresh));
    ctx.beginPath();
    ctx.arc(x, y, radius, head - (n / steps) * Math.PI * 2, head - ((n - 1) / steps) * Math.PI * 2);
    ctx.stroke();
  }

  bodies.forEach((point, n) => {
    ctx.fillStyle = colours.trim[n];
    ctx.beginPath();
    ctx.arc(point.x, point.y, body, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillStyle = colours.ink;
  ctx.beginPath();
  ctx.arc(x + Math.cos(head) * radius, y + Math.sin(head) * radius, Math.max(2, side * 0.05), 0, Math.PI * 2);
  ctx.fill();
  // In a small mark the movement would not be seen, so it costs nothing.
  return !still && side > 120;
};
