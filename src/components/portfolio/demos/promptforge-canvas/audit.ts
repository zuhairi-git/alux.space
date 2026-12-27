import type { CheckId, ContrastPair, Platform, PromptForgeCopy } from '@/content/portfolio/promptforge/demo';
import { fill } from './text';
import type { Spec } from './spec';

export type Ratios = Record<ContrastPair, number>;

export interface Check {
  id: CheckId;
  state: 'pass' | 'fail' | 'pending';
  value?: number;
  needed?: number;
  pair?: ContrastPair;
}

/** WCAG 2.5.8 in CSS pixels, and WCAG 1.4.3 for normal text. */
const MINIMUM_TARGET = 24;
const MINIMUM_CONTRAST = 4.5;

const verdict = (holds: boolean): Check['state'] => (holds ? 'pass' : 'fail');

/**
 * Checks a specification. Sizes, cues and steps come from the spec itself;
 * contrast depends on the theme the visitor has on, so its ratios are
 * measured from the same tokens and handed in (null until they are).
 */
export function auditSpec(spec: Spec, ratios: Ratios | null): Check[] {
  const { smallest } = spec.sizes;
  const lowest = ratios
    ? (Object.entries(ratios) as [ContrastPair, number][]).reduce((low, pair) => (pair[1] < low[1] ? pair : low))
    : null;

  return [
    { id: 'targetMinimum', state: verdict(smallest >= MINIMUM_TARGET), value: smallest, needed: MINIMUM_TARGET },
    {
      id: 'targetPlatform',
      state: verdict(smallest >= spec.platformTarget),
      value: smallest,
      needed: spec.platformTarget,
    },
    lowest
      ? { id: 'contrast', state: verdict(lowest[1] >= MINIMUM_CONTRAST), value: lowest[1], pair: lowest[0] }
      : { id: 'contrast', state: 'pending' },
    { id: 'color', state: verdict(spec.statusCues.some((cue) => cue !== 'color')) },
    { id: 'confirm', state: verdict(spec.action.reversible || spec.action.confirm) },
  ];
}

export interface CheckText {
  id: CheckId;
  state: Check['state'];
  name: string;
  rule: string;
  detail: string;
}

/** A check in the visitor's language. */
export function describeCheck(check: Check, platform: Platform, copy: PromptForgeCopy, locale: string): CheckText {
  const text = copy.checks[check.id];
  const number = new Intl.NumberFormat(`${locale}-u-nu-latn`, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  // Rounded down, so 4.496 is never shown as a passing 4.50.
  const value =
    check.id === 'contrast' ? `${number.format(Math.floor((check.value ?? 0) * 100) / 100)}:1` : `${check.value}`;
  return {
    id: check.id,
    state: check.state,
    name: text.name,
    rule: fill(text.rule, { targetRule: copy.platforms[platform].targetRule }),
    detail:
      check.state === 'pending'
        ? copy.contrastPending
        : fill(text[check.state], {
            value,
            needed: `${check.needed ?? ''}`,
            pair: check.pair ? copy.contrastPairs[check.pair] : '',
          }),
  };
}
