import type { CSSProperties } from 'react';
import type { Vision } from './vision';

/** What can be put on the bench, under which condition, and what is measured. */

export const COMPONENTS = ['button', 'card', 'input', 'alert', 'dialog'] as const;
export type ComponentId = (typeof COMPONENTS)[number];

export const CONDITIONS = [
  'default',
  'lowContrast',
  'protanopia',
  'deuteranopia',
  'largeText',
  'direction',
] as const;
export type ConditionId = (typeof CONDITIONS)[number];

export type PartId =
  | 'primary'
  | 'secondary'
  | 'title'
  | 'body'
  | 'label'
  | 'value'
  | 'border'
  | 'icon'
  | 'confirm'
  | 'cancel';

export interface PartSpec {
  id: PartId;
  /** Text needs 4.5:1, or 3:1 when it is large; a part of the interface needs 3:1. */
  kind: 'text' | 'ui';
  /** Finds the element inside the preview, in the markup the component really renders. */
  selector: string;
  /** A control, so its size as a target is measured too. */
  target?: boolean;
  /** Its surface is the fill of a primary button, which can be repaired too. */
  fill?: boolean;
  /**
   * Tokens its colour can come from. A world may style the same component from
   * a token of its own, so the one in use is looked for among these.
   */
  ink: string[];
  surface: string[];
}

const PAGE = ['--background', '--surface-1', '--surface-2'];
const CARD = ['--card-from-bg', '--card-to-bg', ...PAGE];
const FILL = ['--btn-primary-bg', '--hx-plate-top', '--hx-plate-bottom'];
const PRIMARY_LABEL = ['--text-on-primary', '--hx-label'];
const SECONDARY_LABEL = ['--primary', '--hx-secondary-label', '--foreground', '--muted-foreground'];
const TINT = ['--primary', '--gradient-mid', '--ts-veil', '--hx-plate-quiet-top', '--hx-plate-quiet-bottom', ...PAGE];

export const PARTS: Record<ComponentId, PartSpec[]> = {
  button: [
    { id: 'primary', kind: 'text', selector: '[data-part="primary"]', target: true, fill: true, ink: PRIMARY_LABEL, surface: FILL },
    { id: 'secondary', kind: 'text', selector: '[data-part="secondary"]', target: true, ink: SECONDARY_LABEL, surface: TINT },
  ],
  card: [
    { id: 'title', kind: 'text', selector: '[data-part="title"]', ink: ['--foreground'], surface: CARD },
    { id: 'body', kind: 'text', selector: '[data-part="body"]', ink: ['--muted-foreground'], surface: CARD },
  ],
  input: [
    { id: 'label', kind: 'text', selector: 'label', ink: ['--foreground'], surface: PAGE },
    { id: 'value', kind: 'text', selector: 'input', target: true, ink: ['--foreground'], surface: PAGE },
    { id: 'border', kind: 'ui', selector: 'input', ink: ['--border-control', '--card-border', '--border-strong', '--hx-line', '--mv-ink'], surface: PAGE },
  ],
  alert: [
    { id: 'title', kind: 'text', selector: '[role="alert"] h4', ink: ['--color-success'], surface: ['--color-success-bg'] },
    { id: 'body', kind: 'text', selector: '[role="alert"] h4 + div', ink: ['--foreground'], surface: ['--color-success-bg'] },
    { id: 'icon', kind: 'ui', selector: '[role="alert"] > :first-child', ink: ['--color-success'], surface: ['--color-success-bg'] },
  ],
  dialog: [
    { id: 'title', kind: 'text', selector: '[data-part="title"]', ink: ['--foreground'], surface: CARD },
    { id: 'body', kind: 'text', selector: '[data-part="body"]', ink: ['--muted-foreground'], surface: CARD },
    { id: 'confirm', kind: 'text', selector: '[data-part="confirm"]', target: true, fill: true, ink: PRIMARY_LABEL, surface: FILL },
    { id: 'cancel', kind: 'text', selector: '[data-part="cancel"]', target: true, ink: SECONDARY_LABEL, surface: TINT },
  ],
};

export const visionOf = (condition: ConditionId): Vision | null =>
  condition === 'protanopia' || condition === 'deuteranopia' ? condition : null;

/* ── Conditions, as styles ─────────────────────────────────────────────── */

/** The token each component loses strength in, and what it is mixed with. */
export const WEAKENED: Record<ComponentId, { token: string; into: string }[]> = {
  button: [
    { token: '--text-on-primary', into: '--btn-primary-bg' },
    { token: '--hx-label', into: '--hx-plate-top' },
  ],
  card: [{ token: '--muted-foreground', into: '--background' }],
  input: [{ token: '--foreground', into: '--background' }],
  alert: [{ token: '--color-success', into: '--background' }],
  dialog: [{ token: '--muted-foreground', into: '--background' }],
};

/** How much of the original colour is left in a weakened token, in percent. */
export const WEAK_SHARE = 45;

/** Every token a size is read from inside the preview. */
const TEXT_SIZES = [
  '--text-xs',
  '--text-sm',
  '--text-xl',
  '--type-body-size',
  '--type-ui-heading-size',
  '--type-ui-body-size',
  '--type-ui-label-size',
  '--btn-font-size-md',
];

/**
 * A custom property cannot be defined from itself, so a condition needs two
 * elements: the outer one keeps the token's own value under another name, the
 * inner one redefines the token from it. That also means the condition is in
 * the page the server sends, with nothing measured first.
 */
export function conditionStyles(
  component: ComponentId,
  condition: ConditionId
): { outer: CSSProperties; inner: CSSProperties } {
  const outer: Record<string, string> = {};
  const inner: Record<string, string> = {};

  if (condition === 'lowContrast') {
    WEAKENED[component].forEach(({ token, into }, index) => {
      outer[`--axiom-was-${index}`] = `var(${token})`;
      inner[token] = `color-mix(in srgb, var(--axiom-was-${index}) ${WEAK_SHARE}%, var(${into}))`;
    });
  }

  if (condition === 'largeText') {
    TEXT_SIZES.forEach((token, index) => {
      outer[`--axiom-size-${index}`] = `var(${token})`;
      inner[token] = `calc(var(--axiom-size-${index}) * 2)`;
    });
    // For the parts whose size is relative to the text around them.
    inner.fontSize = '2em';
  }

  return { outer, inner };
}
