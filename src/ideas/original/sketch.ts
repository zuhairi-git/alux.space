import type { Draw } from '../types';
import { paintThread } from './paint';
import { clamp, lay, makeThread, newShape } from './thread';

/** The straight thread, small: its start, a loop or more, and the end that was pulled. It rests, so it draws once. */
export const sketch = (): Draw => {
  const shape = newShape();
  return ({ ctx, width, height, colours }) => {
    // Five loops need room to be read. Without it one loop says the same.
    const loops = width < 90 ? 1 : width < 220 ? 3 : 5;
    const weight = clamp(Math.min(width / loops, height) * 0.05, 2.25, 6);
    const end = weight * 2.6;
    const margin = Math.max(width * 0.07, end / 2);
    const thread = makeThread({ start: margin + weight * 1.5, end: width - margin - end, after: loops === 1 ? 0 : end, loops, loopHeight: height * 0.52 });
    lay(thread, 1, 0, shape);
    const base = (height + thread.loopHeight - end) / 2;
    paintThread(ctx, shape, thread.end, base, weight, Math.max(1.5, weight * 0.75), colours.accent);
    ctx.beginPath();
    ctx.arc(thread.end, base, end, 0, Math.PI * 2);
    ctx.fill();
  };
};
