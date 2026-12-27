import { STEPS, type Shape } from './thread';

/** The thread is looked at in pieces of so many steps. */
const PIECE = 5;
/** Pieces over another part that may share a stroke: fewer than it takes the thread to come back to itself. */
const LONGEST = 10;

/**
 * Paints the thread from its start to its pulled end. Every piece first clears a little room for
 * itself, so where the thread crosses itself the later part lies on top. That is also how it would
 * lie on a table when it can be pulled apart: no crossing ever has to change on the way.
 */
export function paintThread(ctx: CanvasRenderingContext2D, { x, y }: Shape, handX: number, base: number, weight: number, gap: number, colour: string) {
  /** A piece, begun `early` pixels before its first step. */
  const path = (from: number, to: number, early = 0) => {
    const long = Math.hypot(x[from + 1] - x[from], y[from + 1] - y[from]) || 1;
    ctx.beginPath();
    ctx.moveTo(x[from] - ((x[from + 1] - x[from]) / long) * early + handX, y[from] - ((y[from + 1] - y[from]) / long) * early + base);
    for (let i = from + 1; i <= to; i++) ctx.lineTo(x[i] + handX, y[i] + base);
    ctx.stroke();
  };
  ctx.lineJoin = 'round';
  ctx.lineCap = 'butt';
  ctx.lineWidth = weight;
  ctx.strokeStyle = colour;
  ctx.fillStyle = colour;
  // The start is a dot where it lies free. Where another part lies over it, it slips under as a plain end.
  let free = Infinity;
  for (let i = PIECE * 4; i <= STEPS; i++) free = Math.min(free, Math.hypot(x[i] - x[0], y[i] - y[0]));
  const dot = Math.min(weight * 1.5, Math.max(weight / 2, free - weight / 2 - gap));
  ctx.beginPath();
  ctx.arc(x[0] + handX, y[0] + base, dot, 0, Math.PI * 2);
  ctx.fill();
  // Pieces that lie over nothing are painted together, so most of the thread is a few long strokes.
  const over = crossings(x, y, weight + gap * 2);
  for (let piece = 0; piece < over.length; ) {
    const crosses = over[piece];
    let next = piece + 1;
    while (next < over.length && over[next] === crosses && !(crosses && next - piece === LONGEST)) next++;
    const [from, to] = [piece * PIECE, next * PIECE];
    // A hair of overlap in the room and in the line, so the strokes join without a seam or a bead.
    if (crosses) {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineWidth = weight + gap * 2;
      path(from, to, 1);
      ctx.globalCompositeOperation = 'source-over';
      ctx.lineWidth = weight;
    }
    path(from, to, 1.7);
    piece = next;
  }
}

/** For every piece, whether an earlier part of the thread is so near that it has to give way. */
function crossings(x: Float64Array, y: Float64Array, near: number): boolean[] {
  const half = Math.floor(PIECE / 2);
  const step = Math.hypot(x[1] - x[0], y[1] - y[0]) || 1;
  const reach = (near + step * PIECE) ** 2;
  // The parts just before a piece are its own bend, not a crossing.
  const own = (near * 2) / step + PIECE * 2;
  return Array.from({ length: STEPS / PIECE }, (_, piece) => {
    const at = piece * PIECE + half;
    for (let i = half; i < at - own; i += PIECE) if ((x[at] - x[i]) ** 2 + (y[at] - y[i]) ** 2 < reach) return true;
    return false;
  });
}
