export type Rgb = readonly [number, number, number];

const known = new Map<string, Rgb>();

/** A CSS colour as numbers, so that it can be mixed. The canvas does the reading, and writes it as #rrggbb. */
export function rgbOf(ctx: CanvasRenderingContext2D, colour: string): Rgb {
  let rgb = known.get(colour);
  if (!rgb) {
    ctx.save();
    ctx.fillStyle = colour;
    const hex = parseInt(String(ctx.fillStyle).slice(1), 16) || 0;
    ctx.restore();
    rgb = [hex >> 16, (hex >> 8) & 255, hex & 255];
    known.set(colour, rgb);
  }
  return rgb;
}

export const mix = (a: Rgb, b: Rgb, part: number): Rgb => [a[0] + (b[0] - a[0]) * part, a[1] + (b[1] - a[1]) * part, a[2] + (b[2] - a[2]) * part];
export const css = ([r, g, b]: Rgb) => `rgb(${Math.round(r)} ${Math.round(g)} ${Math.round(b)})`;
