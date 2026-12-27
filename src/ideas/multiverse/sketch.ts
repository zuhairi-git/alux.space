import type { Draw } from '../types';

/**
 * The idea as a mark: one screen with a clock, cut by the seam. Up to the seam it is lines,
 * after it colour, and every line goes on where the other side stops. It stands still.
 */
export const sketch = (): Draw => ({ ctx, width, height, colours }) => {
  const small = Math.min(width, height);
  const line = Math.max(1.25, small / 120);
  // A screen of 4 to 5, or a wide one where there is room for it.
  const tall = height * 0.8;
  const wide = Math.min(width * 0.82, tall * (width > height * 1.5 ? 2 : 0.82));
  const high = Math.min(tall, wide * 1.22);
  const [left, top] = [Math.round((width - wide) / 2), Math.round((height - high) / 2)];
  const flat = wide > high * 1.2;
  const detailed = small > 90;
  const mirrored = getComputedStyle(ctx.canvas).direction === 'rtl';
  // Picture and text share the screen: one above the other, or side by side.
  const picture = flat
    ? { x: mirrored ? left : left + wide * 0.4, y: top, width: wide * 0.6, height: high }
    : { x: left, y: top, width: wide, height: detailed ? high * 0.62 : high };
  const clock = { x: picture.x + picture.width / 2, y: picture.y + picture.height / 2, r: Math.min(picture.width, picture.height) * 0.36 };
  // The seam goes through the middle of the clock, where both sides are easiest to compare.
  const cut = Math.round(clock.x);
  const bars = detailed ? [[0.7, 0.075], [0.5, 0.04], [0.34, 0.09]] : [];

  const slice = () => {
    ctx.beginPath();
    ctx.moveTo(clock.x, clock.y);
    ctx.arc(clock.x, clock.y, clock.r, -Math.PI / 2, -Math.PI / 6);
    ctx.closePath();
  };
  const face = () => {
    ctx.beginPath();
    ctx.arc(clock.x, clock.y, clock.r, 0, Math.PI * 2);
  };
  const eachBar = (draw: (x: number, y: number, w: number, h: number, index: number) => void) => {
    const room = flat ? wide * 0.4 : wide;
    const start = flat ? (mirrored ? left + wide * 0.6 : left) : left;
    let y = flat ? top + high * 0.32 : picture.y + picture.height + high * 0.065;
    bars.forEach(([share, thick], index) => {
      const w = room * share;
      draw(flat ? (mirrored ? start + room * 0.88 - w : start + room * 0.12) : start + (room - w) / 2, y, w, high * thick, index);
      y += high * (thick + 0.045);
    });
  };
  const side = (first: boolean, draw: () => void) => {
    ctx.save();
    ctx.beginPath();
    ctx.rect(first === mirrored ? cut : 0, 0, first === mirrored ? width - cut : cut, height);
    ctx.clip();
    draw();
    ctx.restore();
  };

  ctx.lineWidth = line;
  side(true, () => {
    ctx.strokeStyle = colours.ink;
    ctx.strokeRect(left + line / 2, top + line / 2, wide - line, high - line);
    ctx.beginPath();
    if (detailed) {
      ctx.moveTo(picture.x, picture.y);
      ctx.lineTo(picture.x + picture.width, picture.y + picture.height);
      ctx.moveTo(picture.x + picture.width, picture.y);
      ctx.lineTo(picture.x, picture.y + picture.height);
      if (!flat) ctx.moveTo(picture.x, picture.y + picture.height);
      if (!flat) ctx.lineTo(picture.x + picture.width, picture.y + picture.height);
    }
    ctx.stroke();
    face();
    ctx.stroke();
    slice();
    ctx.stroke();
    eachBar((x, y, w, h) => ctx.strokeRect(x + line / 2, y + line / 2, w - line, h - line));
  });
  side(false, () => {
    ctx.fillStyle = colours.accent;
    ctx.fillRect(left, top, wide, high);
    if (detailed) {
      ctx.fillStyle = colours.trim[2];
      ctx.fillRect(picture.x, picture.y, picture.width, picture.height);
    }
    ctx.fillStyle = colours.paper;
    face();
    ctx.fill();
    ctx.fillStyle = detailed ? colours.accent : colours.ink;
    slice();
    ctx.fill();
    ctx.fillStyle = colours.onAccent;
    eachBar((x, y, w, h) => ctx.fillRect(x, y, w, h));
  });
  ctx.fillStyle = colours.ink;
  const reach = Math.min(top * 0.6, small * 0.06);
  ctx.fillRect(cut - line, top - reach, line * 2, high + reach * 2);
  return false;
};
