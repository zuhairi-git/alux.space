import React from 'react';

/**
 * Text — the type scale as a component.
 *
 * Each variant is one role from the scale in src/design-system/tokens.css §3
 * and sets family, size, line height, tracking and weight together. Arabic
 * values come from the tokens, so nothing here branches on locale.
 *
 *   <Text variant="lead" measure="lead">…</Text>
 *   <Text variant="body-sm" tone="muted">2024, Helsinki</Text>
 *   <Text variant="ui-data" as="td">1,204</Text>
 *
 * For headings use <Heading>, which keeps the document outline (h1–h6)
 * separate from the visual size.
 */

export type TextVariant =
  // A. Editorial
  | 'title' | 'statement' | 'display'
  | 'h1' | 'h2' | 'h3' | 'h4'
  | 'lead' | 'reading' | 'body' | 'body-sm'
  | 'caption' | 'micro' | 'kicker' | 'metric'
  // B. Interface
  | 'ui-title' | 'ui-heading' | 'ui-body' | 'ui-label' | 'ui-meta' | 'ui-data' | 'ui-metric'
  // Deprecated names, kept so existing callers keep working.
  | 'hero' | 'label' | 'overline';

export type TextTone = 'inherit' | 'default' | 'muted' | 'primary';
export type TextMeasure = 'reading' | 'lead' | 'card';

type TextOwnProps = {
  variant?: TextVariant;
  /** Override the rendered element. Defaults to the natural tag for the variant. */
  as?: React.ElementType;
  /** Text colour. `inherit` (the default) leaves colour to the parent. */
  tone?: TextTone;
  /** Cap the line length, in characters, for comfortable reading. */
  measure?: TextMeasure;
  /** Fixed-width digits, for numbers that update or line up in columns. */
  tabular?: boolean;
  className?: string;
  children?: React.ReactNode;
};

export type TextProps = TextOwnProps &
  Omit<React.HTMLAttributes<HTMLElement>, keyof TextOwnProps> & {
    /** Passed through when `as="label"`. */
    htmlFor?: string;
  };

// The class names are written out in full so Tailwind can see them.
export const TEXT_VARIANTS: Record<TextVariant, { tag: React.ElementType; cls: string }> = {
  title:        { tag: 'h1',   cls: 'type-title' },
  statement:    { tag: 'p',    cls: 'type-statement' },
  display:      { tag: 'h1',   cls: 'type-display' },
  h1:           { tag: 'h1',   cls: 'type-h1' },
  h2:           { tag: 'h2',   cls: 'type-h2' },
  h3:           { tag: 'h3',   cls: 'type-h3' },
  h4:           { tag: 'h4',   cls: 'type-h4' },
  lead:         { tag: 'p',    cls: 'type-lead' },
  reading:      { tag: 'p',    cls: 'type-reading' },
  body:         { tag: 'p',    cls: 'type-body' },
  'body-sm':    { tag: 'p',    cls: 'type-body-sm' },
  caption:      { tag: 'span', cls: 'type-caption' },
  micro:        { tag: 'span', cls: 'type-micro' },
  kicker:       { tag: 'p',    cls: 'type-kicker' },
  metric:       { tag: 'span', cls: 'type-metric' },
  'ui-title':   { tag: 'h2',   cls: 'type-ui-title' },
  'ui-heading': { tag: 'h3',   cls: 'type-ui-heading' },
  'ui-body':    { tag: 'p',    cls: 'type-ui-body' },
  'ui-label':   { tag: 'span', cls: 'type-ui-label' },
  'ui-meta':    { tag: 'span', cls: 'type-ui-meta' },
  'ui-data':    { tag: 'span', cls: 'type-ui-data' },
  'ui-metric':  { tag: 'span', cls: 'type-ui-metric' },
  // Deprecated aliases.
  hero:         { tag: 'h1',    cls: 'type-display' },
  label:        { tag: 'label', cls: 'type-ui-label' },
  overline:     { tag: 'span',  cls: 'type-kicker' },
};

const TONES: Record<TextTone, string> = {
  inherit: '',
  default: 'text-[var(--foreground)]',
  muted:   'text-[var(--muted-foreground)]',
  primary: 'text-[var(--primary)]',
};

const MEASURES: Record<TextMeasure, string> = {
  reading: 'measure-reading',
  lead:    'measure-lead',
  card:    'measure-card',
};

export default function Text({
  variant = 'body',
  as,
  tone = 'inherit',
  measure,
  tabular,
  className,
  children,
  ...rest
}: TextProps) {
  const { tag, cls } = TEXT_VARIANTS[variant];
  const Tag = as ?? tag;
  const classes = [
    cls,
    TONES[tone],
    measure ? MEASURES[measure] : '',
    tabular ? 'nums-tabular' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Tag className={classes} {...rest}>
      {children}
    </Tag>
  );
}
