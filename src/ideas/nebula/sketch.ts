import type { Draw } from '../types';
import { product } from './product';

/** The finished idea as a mark: third in line, on the way to being next. Fewer and larger dots where there is less room. */
export const sketch = (): Draw => ({ ctx, width, height, colours }) => {
  const size = Math.min(width, height);
  const [ring, three] = size < 72 ? [18, 11] : size < 160 ? [36, 19] : [60, 36];
  const radius = size * (size < 72 ? 0.42 : 0.38);
  for (const mark of product(ring, three)) {
    ctx.beginPath();
    ctx.arc(width / 2 + mark.x * radius, height / 2 + mark.y * radius, mark.r * radius, 0, Math.PI * 2);
    ctx.fillStyle = mark.part === 'left' ? colours.soft : colours.trim[1];
    ctx.fill();
  }
};
