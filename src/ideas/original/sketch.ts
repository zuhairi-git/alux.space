import type { Draw } from '../types';

/** The screen when it is clear, small: a headline, a line of text and one button. It rests, so it draws once. */
export const sketch = (): Draw => ({ ctx, width, height, colours }) => {
  const side = Math.min(width * 0.62, height * 0.86);
  const [wide, high] = [side, Math.min(side * 1.25, height * 0.86)];
  const [left, top] = [(width - wide) / 2, (height - high) / 2];
  const weight = Math.max(1.5, side * 0.035);
  const bar = (x: number, y: number, long: number, thick: number, colour: string) => {
    ctx.fillStyle = colour;
    ctx.beginPath();
    ctx.roundRect(left + wide * x, top + high * y, wide * long, thick, thick / 2);
    ctx.fill();
  };
  ctx.strokeStyle = colours.ink;
  ctx.lineWidth = weight;
  ctx.beginPath();
  ctx.roundRect(left, top, wide, high, side * 0.16);
  ctx.stroke();
  // With no room for words the button alone says it.
  if (side > 44) {
    bar(0.2, 0.3, 0.6, weight * 1.6, colours.ink);
    bar(0.2, 0.46, 0.42, weight, colours.soft);
  }
  bar(0.2, 0.64, 0.6, Math.max(weight * 2.6, high * 0.13), colours.accent);
};
