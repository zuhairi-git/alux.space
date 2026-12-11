import { TEXT_VARIANTS, type TextVariant } from '@/components/ui/Text';
import type { Locale } from '@/i18n';
import {
  backgroundBehind,
  contrast,
  fitInColumn,
  floorFor,
  formatRatio,
  intendedFamily,
  labelContrast,
  loadFontsFor,
  matchWeight,
  missingGlyphs,
  over,
  parseColor,
  px,
  tokenColor,
  type Fit,
  type Rgba,
} from './measure';
import { COVERAGE } from './samples';
import { round } from './shared';

/**
 * What the comparison view measures in each world preview, and the rows of
 * its table. Every value is read from the rendered preview.
 */

/** The roles probed in every world (the deprecated aliases are left out). */
export const ROLES: TextVariant[] = [
  'display', 'h1', 'h2', 'h3', 'h4', 'lead', 'reading', 'body', 'body-sm', 'caption', 'micro', 'kicker', 'metric',
  'ui-title', 'ui-heading', 'ui-body', 'ui-label', 'ui-meta', 'ui-data', 'ui-metric',
];

export interface Control {
  size: number;
  min: number;
  max: number;
}

export interface CardResult {
  floor: number;
  faces: { heading: string; text: string; kicker: string };
  /** Letters the language needs that the face does not draw. */
  coverage: { heading: string[]; text: string[] };
  text: number | null;
  muted: number | null;
  primary: number | null;
  accent: number | null;
  subtle: number | null;
  kicker: { ratio: number | null; size: number };
  primaryButton: Control | null;
  secondaryButton: Control | null;
  link: { underlined: boolean; ratio: number | null };
  smallest: { size: number; what: string };
  weights: string[];
  hero: Fit | null;
  /** The longest word: the largest heading role it fits at, and how far it runs out at h2. */
  word: { text: string; fitsAt: string | null; atH2: number };
}

/** The lowest contrast of a text token across the page and both surfaces. */
function lowest(scope: Element, token: string, surfaces: Rgba[]): number | null {
  const ink = tokenColor(scope, token);
  if (!ink) return null;
  return Math.min(...surfaces.map((surface) => contrast(ink, surface)));
}

function controlOf(el: Element | null): Control | null {
  if (!el) return null;
  const ratios = labelContrast(el);
  return ratios ? { size: px(getComputedStyle(el).fontSize), ...ratios } : null;
}

export async function measureCard(card: HTMLElement): Promise<CardResult> {
  await loadFontsFor(Array.from(card.querySelectorAll('[data-probe], [data-role], [data-fit]')));

  const page = tokenColor(card, '--background') ?? backgroundBehind(card);
  const surfaces = [page, ...['--surface-1', '--surface-2'].map((t) => tokenColor(card, t)).filter(Boolean)].map(
    (surface) => over(surface as Rgba, page)
  );

  const locale = (card.getAttribute('lang') ?? 'en') as Locale;
  const sample = locale === 'ar' ? 'أبجد' : 'RagQy';
  const roles = Array.from(card.querySelectorAll<HTMLElement>('[data-role]'));
  const roleEl = (role: string) => roles.find((r) => r.dataset.role === role) ?? null;
  const faceOf = (role: string) => {
    const el = roleEl(role);
    return el ? intendedFamily(getComputedStyle(el).fontFamily, sample)?.name ?? 'system font' : '?';
  };
  const lacks = async (role: string) => {
    const el = roleEl(role);
    if (!el) return [];
    const cs = getComputedStyle(el);
    const family = intendedFamily(cs.fontFamily, sample);
    return family ? missingGlyphs(family.name, cs.fontWeight, COVERAGE[locale] ?? COVERAGE.en) : [];
  };
  const coverage = { heading: await lacks('h2'), text: await lacks('body') };

  const weights: string[] = [];
  let smallest = { size: Infinity, what: '' };
  for (const el of roles) {
    const cs = getComputedStyle(el);
    const size = px(cs.fontSize);
    if (size < smallest.size) smallest = { size, what: TEXT_VARIANTS[el.dataset.role as TextVariant].cls };
    const family = intendedFamily(cs.fontFamily, sample);
    const desired = Math.round(px(cs.fontWeight));
    const used = family ? matchWeight(family.weights, desired) : null;
    if (family && used !== null && used !== desired) {
      const fake = desired >= 600 && used < 600 && !`${cs.getPropertyValue('font-synthesis-weight')}`.includes('none');
      weights.push(`${el.dataset.role} ${desired} → ${used}${fake ? ' (fake bold)' : ''}`);
    }
  }

  const kicker = card.querySelector<HTMLElement>('[data-probe="kicker"]');
  const kickerInk = kicker ? parseColor(getComputedStyle(kicker).color) : null;
  const primaryButton = controlOf(card.querySelector('[data-probe="primary"]'));
  const secondaryButton = controlOf(card.querySelector('[data-probe="secondary"]'));
  for (const [control, what] of [
    [primaryButton, 'primary button'],
    [secondaryButton, 'secondary button'],
  ] as const) {
    if (control && control.size < smallest.size) smallest = { size: control.size, what };
  }

  const link = card.querySelector<HTMLElement>('[data-probe="link"]');
  const linkStyle = link ? getComputedStyle(link) : null;
  const line = linkStyle ? parseColor(linkStyle.textDecorationColor) : null;

  const fits: Record<string, Fit> = {};
  card.querySelectorAll<HTMLElement>('[data-fit]').forEach((el) => {
    fits[el.dataset.fit ?? ''] = fitInColumn(el);
  });
  const wordRoles = ['display', 'h1', 'h2'];
  const fitsAt = wordRoles.find((role) => (fits[`word-${role}`]?.overflow ?? 1) <= 0.5) ?? null;

  return {
    floor: floorFor(card),
    faces: { heading: faceOf('h2'), text: faceOf('body'), kicker: faceOf('kicker') },
    coverage,
    text: lowest(card, '--foreground', surfaces),
    muted: lowest(card, '--muted-foreground', surfaces),
    primary: lowest(card, '--primary', surfaces),
    accent: lowest(card, '--accent-text', surfaces),
    subtle: lowest(card, '--text-subtle', surfaces),
    kicker: {
      ratio: kicker && kickerInk ? contrast(kickerInk, backgroundBehind(kicker)) : null,
      size: kicker ? px(getComputedStyle(kicker).fontSize) : 0,
    },
    primaryButton,
    secondaryButton,
    link: {
      underlined: !!linkStyle && linkStyle.textDecorationLine.includes('underline'),
      ratio: link && line ? contrast(line, backgroundBehind(link)) : null,
    },
    smallest,
    weights,
    hero: fits.hero ?? null,
    word: {
      text: fits['word-h2']?.word ?? '',
      fitsAt,
      atH2: fits['word-h2']?.overflow ?? 0,
    },
  };
}

export type Cell = { value: string; pass: boolean | null };

const ratioCell = (value: number | null, min: number): Cell => ({
  value: formatRatio(value),
  pass: value === null ? null : value >= min,
});

const controlCell = (control: Control | null, floor: number): Cell =>
  control
    ? {
        value: `${round(control.size)}px · ${formatRatio(control.min)}${
          control.max - control.min > 0.05 ? `–${formatRatio(control.max)}` : ''
        }`,
        pass: control.size >= floor - 0.05 && control.min >= 4.5,
      }
    : { value: 'n/a', pass: null };

export const ROWS: Array<{ label: string; note?: string; cell: (r: CardResult, live: boolean) => Cell }> = [
  { label: 'Heading face', cell: (r) => ({ value: r.faces.heading, pass: null }) },
  { label: 'Text face', cell: (r) => ({ value: r.faces.text, pass: null }) },
  { label: 'Kicker face', cell: (r) => ({ value: r.faces.kicker, pass: null }) },
  {
    label: 'Heading face coverage',
    note: 'letters this language needs',
    cell: (r) => ({
      value: r.coverage.heading.length ? `lacks ${r.coverage.heading.join(' ')}` : 'complete',
      pass: r.coverage.heading.length === 0,
    }),
  },
  {
    label: 'Text face coverage',
    cell: (r) => ({
      value: r.coverage.text.length ? `lacks ${r.coverage.text.join(' ')}` : 'complete',
      pass: r.coverage.text.length === 0,
    }),
  },
  { label: 'Body text', note: 'foreground, lowest on page and surfaces; 7:1', cell: (r) => ratioCell(r.text, 7) },
  { label: 'Muted text', note: '4.5:1', cell: (r) => ratioCell(r.muted, 4.5) },
  { label: 'Links, primary text', note: '4.5:1', cell: (r) => ratioCell(r.primary, 4.5) },
  { label: 'Accent text', note: '4.5:1', cell: (r) => ratioCell(r.accent, 4.5) },
  {
    label: 'Kicker',
    note: 'as rendered, on its own background; 4.5:1',
    cell: (r) => ({
      value: `${round(r.kicker.size)}px · ${formatRatio(r.kicker.ratio)}`,
      pass: r.kicker.ratio === null ? null : r.kicker.ratio >= 4.5 && r.kicker.size >= r.floor - 0.05,
    }),
  },
  {
    label: 'Decorative text',
    note: '--text-subtle; information only',
    cell: (r) => ({ value: formatRatio(r.subtle), pass: null }),
  },
  { label: 'Primary button', note: 'label size and contrast on its fill', cell: (r) => controlCell(r.primaryButton, r.floor) },
  { label: 'Secondary button', cell: (r) => controlCell(r.secondaryButton, r.floor) },
  {
    label: 'Link underline',
    note: 'on the page; 3:1. † a page-level rule in some worlds',
    cell: (r, live) => ({
      value: `${r.link.underlined ? formatRatio(r.link.ratio) : 'none'}${live ? '' : ' †'}`,
      pass: live ? r.link.underlined && r.link.ratio !== null && r.link.ratio >= 3 : null,
    }),
  },
  {
    label: 'Smallest text',
    note: 'all roles and controls; floor 12px (13px Arabic)',
    cell: (r) => ({ value: `${round(r.smallest.size)}px ${r.smallest.what}`, pass: r.smallest.size >= r.floor - 0.05 }),
  },
  {
    label: 'Weights the face lacks',
    note: 'asked for → drawn',
    cell: (r) => ({ value: r.weights.length ? r.weights.join('; ') : 'none', pass: r.weights.length === 0 }),
  },
  {
    label: 'Phone: Home hero',
    note: 'display at 375px',
    cell: (r) =>
      r.hero
        ? {
            value: `${r.hero.lines} lines${r.hero.overflow > 0.5 ? ` · “${r.hero.word}” +${Math.ceil(r.hero.overflow)}px` : ''}`,
            pass: r.hero.overflow <= 0.5,
          }
        : { value: 'n/a', pass: null },
  },
  {
    label: 'Phone: longest word',
    note: 'largest heading size it fits at, 375px',
    cell: (r) => ({
      value: r.word.fitsAt
        ? `“${r.word.text}” fits from ${r.word.fitsAt} down`
        : `“${r.word.text}” too wide even at h2 (+${Math.ceil(r.word.atH2)}px)`,
      pass: r.word.fitsAt === 'display' ? true : r.word.fitsAt ? null : false,
    }),
  },
];
