/**
 * The audit behind the Inclusive Design System demo.
 *
 * Every check reads the sample as the browser has rendered it: computed
 * colours, bounding boxes, labels and the heading outline. Nothing here knows
 * which faults are switched on, so a fault that is still in the page cannot
 * be reported as fixed.
 */
import { contrast, parseColor, surfacesUnder } from '@/utils/color-contrast';

export const CHECK_IDS = ['heading', 'contrast', 'label', 'target', 'color', 'name'] as const;

export type CheckId = (typeof CHECK_IDS)[number];

export interface Finding {
  pass: boolean;
  /** What was measured, for the sentence templates in the demo's copy. */
  values: Record<string, string | number>;
  /** The tag that decides the check, written out from the live element. */
  code?: string;
}

export type Audit = Record<CheckId, Finding>;

/** Marks the numbered pins, which belong to the audit and not to the sample. */
const PIN = '[data-audit-pin]';

const all = <T extends HTMLElement>(root: HTMLElement, selector: string) =>
  Array.from(root.querySelectorAll<T>(selector)).filter((el) => !el.closest(PIN));

const tidy = (text: string | null | undefined) => (text ?? '').replace(/\s+/g, ' ').trim();

/** An element's opening tag with the attributes that matter to assistive technology. */
function openingTag(el: Element) {
  const attributes = ['for', 'aria-label']
    .filter((name) => el.hasAttribute(name))
    .map((name) => ` ${name}="${el.getAttribute(name)}"`);
  return `<${el.tagName.toLowerCase()}${attributes.join('')}>`;
}

/* ── Names ───────────────────────────────────────────────── */

/** Text of an element without the parts that are hidden from assistive technology. */
function exposedText(el: Element): string {
  const copy = el.cloneNode(true) as Element;
  copy.querySelectorAll('[aria-hidden="true"]').forEach((node) => node.remove());
  return tidy(copy.textContent);
}

/**
 * The accessible name, from the sources the sample can use and in the order
 * browsers try them: aria-labelledby, aria-label, a connected label, the
 * content of a button, title.
 */
export function accessibleName(el: HTMLElement): string {
  const labelledBy = (el.getAttribute('aria-labelledby') ?? '')
    .split(/\s+/)
    .map((id) => (id ? document.getElementById(id) : null))
    .map((node) => (node ? exposedText(node) : ''));
  const isField = el instanceof HTMLInputElement;
  const labels = isField ? Array.from(el.labels ?? []).map(exposedText) : [];
  return (
    tidy(labelledBy.join(' ')) ||
    tidy(el.getAttribute('aria-label')) ||
    tidy(labels.join(' ')) ||
    (isField ? '' : exposedText(el)) ||
    tidy(el.getAttribute('title'))
  );
}

function checkNames(elements: HTMLElement[], tagOf: (el: HTMLElement) => Element): Finding {
  const unnamed = elements.find((el) => !accessibleName(el));
  // Once all have a name, the last one is shown: in the sample that is the one that changed.
  const shown = unnamed ?? elements[elements.length - 1];
  return {
    pass: !unnamed,
    values: { name: accessibleName(shown), count: elements.length },
    code: openingTag(tagOf(shown)),
  };
}

/* ── Headings ────────────────────────────────────────────── */

function checkHeading(root: HTMLElement): Finding {
  const outline = Array.from(document.querySelectorAll<HTMLElement>('h1, h2, h3, h4, h5, h6'));
  const heading = root.querySelector<HTMLElement>('h1, h2, h3, h4, h5, h6');
  if (!heading) return { pass: false, values: { level: 0, previous: 0, expected: 0 } };
  const levelOf = (el: Element) => Number(el.tagName.slice(1));
  const before = outline[outline.indexOf(heading) - 1];
  const previous = before ? levelOf(before) : 0;
  const level = levelOf(heading);
  return {
    pass: level <= previous + 1,
    values: { level, previous, expected: previous + 1 },
    code: openingTag(heading),
  };
}

/* ── Contrast ────────────────────────────────────────────── */

const hasOwnText = (el: Element) =>
  Array.from(el.childNodes).some((node) => node.nodeType === Node.TEXT_NODE && tidy(node.textContent) !== '');

/** Contrast required by 1.4.3: 3:1 for large text (24px, or 18.66px bold), 4.5:1 for the rest. */
function requiredContrast(style: CSSStyleDeclaration) {
  const size = parseFloat(style.fontSize);
  const large = size >= 24 || (size >= 18.66 && Number(style.fontWeight) >= 700);
  return large ? 3 : 4.5;
}

function checkContrast(root: HTMLElement): Finding {
  const measured = all(root, '*')
    .filter(hasOwnText)
    .map((el) => {
      const style = getComputedStyle(el);
      const ink = parseColor(style.color);
      const ratio = ink ? Math.min(...surfacesUnder(el).map((surface) => contrast(ink, surface))) : 0;
      return { ratio, need: requiredContrast(style) };
    });
  const worst = measured.reduce((low, item) => (item.ratio / item.need < low.ratio / low.need ? item : low));
  return {
    pass: worst.ratio >= worst.need,
    values: { ratio: worst.ratio, need: worst.need, count: measured.length },
  };
}

/* ── Target size ─────────────────────────────────────────── */

const MIN_TARGET = 24;

interface Target {
  box: DOMRect;
  x: number;
  y: number;
  small: boolean;
}

/**
 * 2.5.8 lets a small target pass when a 24px circle on its centre touches no
 * other target and no other small target's circle.
 */
function crowded(target: Target, others: Target[]) {
  return others.some((other) => {
    if (other.small) return Math.hypot(other.x - target.x, other.y - target.y) < MIN_TARGET;
    const dx = Math.max(other.box.left - target.x, 0, target.x - other.box.right);
    const dy = Math.max(other.box.top - target.y, 0, target.y - other.box.bottom);
    return Math.hypot(dx, dy) < MIN_TARGET / 2;
  });
}

function checkTargets(root: HTMLElement): Finding {
  const targets: Target[] = all(root, 'button, input, a[href]').map((el) => {
    const box = el.getBoundingClientRect();
    return {
      box,
      x: box.left + box.width / 2,
      y: box.top + box.height / 2,
      // Half a pixel of tolerance for browser zoom.
      small: Math.min(box.width, box.height) < MIN_TARGET - 0.5,
    };
  });
  const failing = targets.filter((target) => target.small && crowded(target, targets.filter((t) => t !== target)));
  const area = ({ box }: Target) => box.width * box.height;
  const smallest = (failing.length > 0 ? failing : targets).reduce((low, target) =>
    area(target) < area(low) ? target : low
  );
  return {
    pass: failing.length === 0,
    values: {
      width: Math.round(smallest.box.width),
      height: Math.round(smallest.box.height),
      count: targets.length,
    },
  };
}

/* ── Colour alone ────────────────────────────────────────── */

/** How a mark looks with its colours taken away: words, glyphs and shapes. */
function lookWithoutColor(mark: HTMLElement) {
  const shapes = [mark, ...Array.from(mark.querySelectorAll('*'))].map((node) => {
    const style = getComputedStyle(node);
    const glyph = getComputedStyle(node, '::before').content;
    return [glyph, style.width, style.height, style.borderRadius, style.borderStyle, style.textDecorationLine].join(' ');
  });
  return [tidy(mark.textContent), ...shapes].join('|');
}

function checkColorAlone(root: HTMLElement): Finding {
  const looksOf = new Map<string, Set<string>>();
  all(root, '[data-state-mark]').forEach((mark) => {
    const state = mark.dataset.stateMark ?? '';
    looksOf.set(state, (looksOf.get(state) ?? new Set()).add(lookWithoutColor(mark)));
  });
  const perState = Array.from(looksOf.values());
  const looks = new Set(perState.flatMap((set) => Array.from(set)));
  // Two states may never share a look.
  const shared = perState.reduce((sum, set) => sum + set.size, 0) > looks.size;
  return { pass: !shared, values: { states: looksOf.size, looks: looks.size } };
}

/* ── The audit ───────────────────────────────────────────── */

export function auditSample(root: HTMLElement): Audit {
  const labelOf = (field: HTMLElement) => field.closest('[data-field]')?.querySelector('label') ?? field;
  return {
    heading: checkHeading(root),
    contrast: checkContrast(root),
    label: checkNames(all(root, 'input'), labelOf),
    target: checkTargets(root),
    color: checkColorAlone(root),
    name: checkNames(
      // Icon buttons: the ones whose content says nothing to assistive technology.
      all(root, 'button').filter((button) => exposedText(button) === ''),
      (button) => button
    ),
  };
}
