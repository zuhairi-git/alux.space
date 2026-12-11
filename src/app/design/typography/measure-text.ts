/**
 * Text geometry for the typography specimen: glyph extents and letter gaps
 * drawn on a canvas, lengths at a given window width, lines, words and
 * characters per line as the browser laid them out. Call from effects only.
 */

/** Splits a list at its top-level commas (gradient layers, font stacks). */
export function splitTopLevel(value: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < value.length; i++) {
    const ch = value[i];
    if (ch === '(') depth++;
    else if (ch === ')') depth--;
    else if (ch === ',' && depth === 0) {
      parts.push(value.slice(start, i).trim());
      start = i + 1;
    }
  }
  parts.push(value.slice(start).trim());
  return parts.filter(Boolean);
}

export function px(value: string): number {
  return parseFloat(value) || 0;
}

let canvas: HTMLCanvasElement | null = null;

/** A shared 2D context set to `font`, for measuring text. */
export function canvasFor(font: string): CanvasRenderingContext2D | null {
  canvas = canvas ?? document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  ctx.font = font;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.direction = 'ltr';
  return ctx;
}

/** How far the ink of `text` rises above and drops below the baseline, in px. */
export async function inkExtents(font: string, text: string): Promise<{ ascent: number; descent: number } | null> {
  try {
    await document.fonts?.load(font, text);
  } catch {
    // Measure with whatever face is available.
  }
  const ctx = canvasFor(font);
  if (!ctx) return null;
  const metrics = ctx.measureText(text);
  return { ascent: metrics.actualBoundingBoxAscent, descent: metrics.actualBoundingBoxDescent };
}

/**
 * The narrowest white space between the ink of two letters, in px, after
 * kerning and tracking. Both letters are drawn on a canvas, each in its own
 * colour channel, and compared pixel by pixel (four pixels to the CSS pixel),
 * so slanted and diagonal letters are judged by their ink, not their boxes.
 * Zero or less means they touch.
 */
export function inkGap(font: string, sizePx: number, pair: string, trackingPx: number): number | null {
  const measure = canvasFor(font);
  if (!measure) return null;
  const [first, second] = Array.from(pair);
  const a = measure.measureText(first).width;
  const b = measure.measureText(second).width;
  const kern = measure.measureText(pair).width - a - b;

  const scale = 4;
  const width = Math.ceil((sizePx * 2 + a + b + Math.abs(trackingPx)) * scale);
  const height = Math.ceil(sizePx * 2 * scale);
  const surface = document.createElement('canvas');
  surface.width = width;
  surface.height = height;
  const ctx = surface.getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;
  ctx.scale(scale, scale);
  ctx.font = font;
  ctx.textBaseline = 'alphabetic';
  ctx.globalCompositeOperation = 'lighter';
  const baseline = sizePx * 1.4;
  ctx.fillStyle = 'rgb(255, 0, 0)';
  ctx.fillText(first, sizePx, baseline);
  ctx.fillStyle = 'rgb(0, 255, 0)';
  ctx.fillText(second, sizePx + a + kern + trackingPx, baseline);

  const { data } = ctx.getImageData(0, 0, width, height);
  const firstInk: number[][] = [];
  const secondInk: number[][] = [];
  for (let y = 0; y < height; y++) {
    firstInk.push([]);
    secondInk.push([]);
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      if (data[i] > 96) firstInk[y].push(x);
      if (data[i + 1] > 96) secondInk[y].push(x);
    }
  }

  // Nearest pair of ink pixels, looking one row up and down for diagonal contact.
  let nearest = Infinity;
  for (let y = 0; y < height; y++) {
    if (!secondInk[y].length) continue;
    const near = [...(firstInk[y - 1] ?? []), ...firstInk[y], ...(firstInk[y + 1] ?? [])].sort((p, q) => p - q);
    if (!near.length) continue;
    for (const x of secondInk[y]) {
      let lo = 0;
      let hi = near.length - 1;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (near[mid] < x) lo = mid + 1;
        else hi = mid;
      }
      nearest = Math.min(nearest, Math.abs(near[lo] - x), lo > 0 ? Math.abs(near[lo - 1] - x) : Infinity);
    }
  }
  return Number.isFinite(nearest) ? (nearest - 1) / scale : null;
}

/** Evaluates a length token (rem, px, vw, calc(), clamp(), min(), max()) at a given window width. */
export function lengthAt(value: string, viewport: number, rootPx: number): number | null {
  const v = value.trim();
  const fn = v.match(/^(clamp|min|max|calc)\((.*)\)$/);
  if (fn) {
    if (fn[1] === 'calc') return lengthAt(fn[2], viewport, rootPx);
    const args = splitTopLevel(fn[2]).map((arg) => lengthAt(arg, viewport, rootPx));
    if (args.some((arg) => arg === null)) return null;
    const n = args as number[];
    if (fn[1] === 'min') return Math.min(...n);
    if (fn[1] === 'max') return Math.max(...n);
    return n.length === 3 ? Math.min(Math.max(n[1], n[0]), n[2]) : null;
  }
  let total = 0;
  let sign = 1;
  let terms = 0;
  for (const token of v.split(/\s+/)) {
    if (token === '+' || token === '-') {
      sign = token === '+' ? 1 : -1;
      continue;
    }
    const m = token.match(/^(-?[\d.]+)(rem|em|px|vw)?$/);
    if (!m) return null;
    const n = parseFloat(m[1]);
    const unit = m[2] ?? 'px';
    total += sign * (unit === 'vw' ? (n * viewport) / 100 : unit === 'px' ? n : n * rootPx);
    sign = 1;
    terms++;
  }
  return terms ? total : null;
}

/** Lines of text an element occupies, from the line boxes of its contents. */
export function lineCount(el: Element): number {
  const range = document.createRange();
  range.selectNodeContents(el);
  const tops: number[] = [];
  for (const rect of Array.from(range.getClientRects())) {
    if (rect.width < 1) continue;
    if (!tops.some((top) => Math.abs(top - rect.top) < rect.height / 2)) tops.push(rect.top);
  }
  return tops.length;
}

/** The widest run of text a line cannot break inside (split at spaces and after hyphens). */
export function widestWord(el: Element): { word: string; width: number } {
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  let best = { word: '', width: 0 };
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const text = node.textContent ?? '';
    for (const match of text.matchAll(/[^ \t\n\r-]+-?/g)) {
      const start = match.index ?? 0;
      range.setStart(node, start);
      range.setEnd(node, start + match[0].length);
      const width = range.getBoundingClientRect().width;
      if (width > best.width) best = { word: match[0], width };
    }
  }
  return best;
}

export interface Fit {
  size: number;
  lines: number;
  /** The widest unbreakable word and how far it runs out of the column (negative: room to spare). */
  word: string;
  overflow: number;
}

/** How a block of text sits in the phone column around it (data-phone). */
export function fitInColumn(el: HTMLElement): Fit {
  const column = el.closest<HTMLElement>('[data-phone]');
  let available = el.clientWidth;
  if (column) {
    const style = getComputedStyle(column);
    available = column.clientWidth - px(style.paddingLeft) - px(style.paddingRight);
  }
  const widest = widestWord(el);
  return { size: px(getComputedStyle(el).fontSize), lines: lineCount(el), word: widest.word, overflow: widest.width - available };
}

/**
 * Characters per line in running text, counted from the rendered lines. The
 * last line of each paragraph is left out, because it is rarely full.
 */
export function charsPerLine(
  root: Element,
  selector = ':scope > p'
): { lines: number; average: number; min: number; max: number } | null {
  const counts: number[] = [];
  const range = document.createRange();
  root.querySelectorAll(selector).forEach((block) => {
    const perLine: number[] = [];
    let current = 0;
    let top: number | null = null;
    const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const text = node.textContent ?? '';
      for (let i = 0; i < text.length; i++) {
        range.setStart(node, i);
        range.setEnd(node, i + 1);
        const rect = range.getClientRects()[0];
        if (!rect) continue;
        if (top === null) top = rect.top;
        else if (rect.top - top > rect.height / 2) {
          perLine.push(current);
          current = 0;
          top = rect.top;
        }
        current++;
      }
    }
    counts.push(...perLine);
  });
  if (!counts.length) return null;
  const sum = counts.reduce((a, b) => a + b, 0);
  return { lines: counts.length, average: sum / counts.length, min: Math.min(...counts), max: Math.max(...counts) };
}
