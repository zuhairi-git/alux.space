import { over, tokenColor, type Rgba } from '@/utils/color-contrast';
import { seenContrast, type PartReading, type Surface } from './measure';
import type { Vision } from './vision';

/**
 * Finds a repair for a failing pair by search. The token's colour is moved
 * toward the strongest colour on its own side of the surface, one percent at
 * a time, and the search stops at the first value that meets the target, so
 * the repair is the smallest one there is on that path.
 */

export interface TokenChange {
  token: string;
  from: string;
  to: string;
  /** The two values as solid colours, for the swatches. */
  swatch: { from: string; to: string };
}

export interface Remedy {
  changes: TokenChange[];
  /** What the preview has to set for the changes to take effect. */
  css: Record<string, string>;
  before: number;
  after: number;
}

const WHITE: Rgba = { r: 255, g: 255, b: 255, a: 1 };
const BLACK: Rgba = { r: 0, g: 0, b: 0, a: 1 };

export const toCss = (c: Rgba) => `rgb(${Math.round(c.r)} ${Math.round(c.g)} ${Math.round(c.b)})`;

/** A colour the way a stylesheet would write it. */
export function toValue(c: Rgba): string {
  const channels = [c.r, c.g, c.b].map((value) => Math.round(value));
  if (c.a < 0.999) return `rgb(${channels.join(' ')} / ${Math.round(c.a * 100)}%)`;
  return `#${channels.map((value) => value.toString(16).padStart(2, '0')).join('')}`;
}

function mix(from: Rgba, to: Rgba, share: number): Rgba {
  const at = (a: number, b: number) => Math.round(a + (b - a) * share);
  return { r: at(from.r, to.r), g: at(from.g, to.g), b: at(from.b, to.b), a: 1 };
}

const brightness = (c: Rgba) => 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b;

/** The first colour on the way from one to the other that the test accepts. */
function step(from: Rgba, to: Rgba, accepts: (c: Rgba) => boolean): Rgba | null {
  for (let percent = 0; percent <= 100; percent++) {
    const candidate = mix(from, to, percent / 100);
    if (accepts(candidate)) return candidate;
  }
  return null;
}

const change = (token: string, from: Rgba, to: Rgba, painted = from): TokenChange => ({
  token,
  from: toValue(from),
  to: toValue(to),
  swatch: { from: toCss(painted), to: toCss(to) },
});

/**
 * `page` is an element outside the condition, where --foreground and
 * --background still have their own values.
 */
export function findRemedy(part: PartReading, vision: Vision | null, page: Element): Remedy | null {
  const { colour, opacity, surfaces } = part.source;
  if (part.pass || !part.inkToken) return null;
  const token = part.inkToken.name;
  const ratioOn = (ink: Rgba, on: Rgba[]) => Math.min(...on.map((s) => seenContrast(ink, opacity, s, vision)));
  // A surface tinted with the same token moves when the token does.
  const tinted = ({ raw }: Surface) => raw.a < 1 && toCss(raw) === toCss({ ...colour, a: raw.a });
  const surfacesFor = (ink: Rgba) =>
    surfaces.map((s) => (tinted(s) ? over({ ...ink, a: s.raw.a }, s.behind) : s.flat));
  const enough = (ratio: number) => ratio >= part.required;

  // A translucent token is replaced by a solid one, starting from what it looks like now.
  const start = colour.a < 1 ? part.ink : colour;
  const lighter = brightness(part.ink) > brightness(part.surface);
  const ends = [tokenColor(page, '--foreground'), tokenColor(page, '--background')].filter(
    (c): c is Rgba => c !== null && brightness(c) > brightness(part.surface) === lighter
  );
  // Past the theme's own colours there is only white or black.
  const strongest = lighter ? WHITE : BLACK;

  for (const end of [...ends, strongest]) {
    const found = step(start, end, (c) => enough(ratioOn(c, surfacesFor(c))));
    if (found) {
      return {
        changes: [change(token, colour, found, part.ink)],
        css: { [token]: toValue(found) },
        before: part.ratio,
        after: ratioOn(found, surfacesFor(found)),
      };
    }
  }

  // Not even the strongest text is enough, so the fill behind it moves away.
  if (!part.fill) return null;
  const { token: fillToken, gradient } = part.fill;
  const away = lighter ? BLACK : WHITE;
  const fills = surfaces.map(({ flat }) => step(flat, away, (c) => enough(ratioOn(strongest, [c]))));
  if (fills.some((fill) => fill === null)) return null;
  const moved = fills as Rgba[];

  const changes: TokenChange[] = [];
  const css: Record<string, string> = {};
  if (toValue(start) !== toValue(strongest)) {
    changes.push(change(token, colour, strongest, part.ink));
    css[token] = toValue(strongest);
  }
  surfaces.forEach(({ flat: fill }, index) => {
    if (toValue(fill) === toValue(moved[index])) return;
    changes.push(change(fillToken, fill, moved[index]));
  });
  let stop = 0;
  // The button reads the gradient token even when the fill is flat, so both are set.
  css['--btn-primary-gradient'] = gradient
    ? gradient.replace(/(?:rgba?|color)\([^()]*\)/g, () => toValue(moved[stop++]))
    : toValue(moved[0]);
  if (!gradient) css['--btn-primary-bg'] = toValue(moved[0]);

  return { changes, css, before: part.ratio, after: ratioOn(strongest, moved) };
}
