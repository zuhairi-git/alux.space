import type { Colours } from '../types';
import { css, mix, rgbOf } from './colour';
import { apexes, between, clamp, SIDES, smooth, within, type Bounds, type Point, type Reading, type Three } from './geometry';

/** How well a side agrees with the one that is most like it, 0 to 1. */
const agrees = (n: number, { sides, mean }: Reading) => {
  const apart = Math.min(...sides.filter((_, index) => index !== n).map((side) => Math.abs(side - sides[n])));
  return 1 - smooth((apart / mean - 0.02) / 0.3);
};

/**
 * The measured triangle. Each side is a ruler with the same unit, so a longer side has more marks. The mark in
 * its middle grows as the side comes to equal another, the way equal sides are marked in geometry.
 */
export function drawSides(ctx: CanvasRenderingContext2D, bodies: Three, reading: Reading, body: number, unit: number, colours: Colours) {
  const [paper, soft, accent] = [colours.paper, colours.soft, colours.accent].map((colour) => rgbOf(ctx, colour));
  ctx.lineCap = 'butt';
  SIDES.forEach(([from, to], n) => {
    const length = reading.sides[n];
    const equal = agrees(n, reading);
    const half = length / 2 - body - 6;
    if (half <= 0) return;
    ctx.save();
    ctx.translate((bodies[from].x + bodies[to].x) / 2, (bodies[from].y + bodies[to].y) / 2);
    ctx.rotate(Math.atan2(bodies[to].y - bodies[from].y, bodies[to].x - bodies[from].x));
    ctx.lineWidth = 1;
    ctx.strokeStyle = css(mix(paper, mix(soft, accent, equal), 0.45 + 0.2 * equal));
    ctx.beginPath();
    ctx.moveTo(-half, 0);
    ctx.lineTo(half, 0);
    const gap = unit / 24;
    for (let at = gap, count = 1; at < half; at += gap, count++) {
      const reach = count % 4 ? 2.5 : 4.5;
      for (const x of [-at, at]) {
        ctx.moveTo(x, -reach);
        ctx.lineTo(x, reach);
      }
    }
    ctx.stroke();
    ctx.lineWidth = 1 + equal;
    ctx.strokeStyle = css(mix(paper, mix(soft, accent, equal), 0.6 + 0.4 * equal));
    ctx.beginPath();
    ctx.moveTo(0, -4.5 - 5 * equal);
    ctx.lineTo(0, 4.5 + 5 * equal);
    ctx.stroke();
    ctx.restore();
  });
}

/**
 * With a compass: an arc round each of the other two, as wide as they are apart. They cross where the held body
 * makes an equal triangle, so the balance can be found by eye. `show` is 0 to 1.
 */
export function drawCompass(ctx: CanvasRenderingContext2D, bodies: Three, held: number, show: number, fair: number, bounds: Bounds, colours: Colours) {
  const others = bodies.filter((_, index) => index !== held);
  const side = between(others[0], others[1]);
  if (show < 0.01 || side < fair) return;
  ctx.save();
  ctx.strokeStyle = colours.accent;
  ctx.lineWidth = 1.25;
  for (const spot of apexes(others[0], others[1])) {
    // A little over the edge still counts: on letting go there, all three move over.
    if (between(spot, within(spot, bounds)) > 40) continue;
    // Clearer the closer you come.
    const near = 1 - clamp(between(spot, bodies[held]) / (side * 1.2));
    ctx.globalAlpha = show * (0.45 + 0.55 * near);
    for (const pin of others) {
      const angle = Math.atan2(spot.y - pin.y, spot.x - pin.x);
      const spread = (0.2 * show * Math.min(side, 260)) / side;
      ctx.beginPath();
      ctx.arc(pin.x, pin.y, side, angle - spread, angle + spread);
      ctx.stroke();
    }
  }
  ctx.restore();
}

/** The course, drawn once round from where the product is. `part` is 0 to 1. */
export function drawCourse(ctx: CanvasRenderingContext2D, { centre, radius }: Reading, from: Point, turn: number, part: number, colours: Colours) {
  if (part <= 0) return;
  const start = Math.atan2(from.y - centre.y, from.x - centre.x);
  ctx.save();
  ctx.globalAlpha = 0.4;
  ctx.strokeStyle = colours.accent;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(centre.x, centre.y, radius, start, start + turn * part * Math.PI * 2, turn < 0);
  ctx.stroke();
  ctx.restore();
}
