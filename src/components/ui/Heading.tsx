import React from 'react';

/**
 * Heading — a heading whose outline level and visual size are set separately.
 *
 * `level` is the document outline (which h1–h6 is rendered) and should follow
 * the page structure without skipping. `size` is how big it looks and defaults
 * to match the level. Keeping them apart means a card title can be an h3 in
 * the outline and still be set at `h4` size, without anyone picking the wrong
 * tag to get the size they want.
 *
 *   <Heading level={1} size="title">Career Coach</Heading>            (a case study)
 *   <Heading level={1} size="statement">{marked(t.statement)}</Heading>
 *   <Heading level={2}>Selected work</Heading>
 *   <Heading level={3} size="h4">Card title</Heading>
 *   <Heading level={2} size="ui-title">Portal settings</Heading>
 */

export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
export type HeadingSize = 'title' | 'statement' | 'display' | 'h1' | 'h2' | 'h3' | 'h4' | 'ui-title' | 'ui-heading';

type HeadingOwnProps = {
  level: HeadingLevel;
  size?: HeadingSize;
  className?: string;
  children?: React.ReactNode;
};

export type HeadingProps = HeadingOwnProps &
  Omit<React.HTMLAttributes<HTMLHeadingElement>, keyof HeadingOwnProps>;

// Written out in full so Tailwind can see the class names.
const SIZES: Record<HeadingSize, string> = {
  title:        'type-title',
  statement:    'type-statement',
  display:      'type-display',
  h1:           'type-h1',
  h2:           'type-h2',
  h3:           'type-h3',
  h4:           'type-h4',
  'ui-title':   'type-ui-title',
  'ui-heading': 'type-ui-heading',
};

const DEFAULT_SIZE: Record<HeadingLevel, HeadingSize> = {
  1: 'h1',
  2: 'h2',
  3: 'h3',
  4: 'h4',
  5: 'h4',
  6: 'h4',
};

const TAGS = { 1: 'h1', 2: 'h2', 3: 'h3', 4: 'h4', 5: 'h5', 6: 'h6' } as const;

export default function Heading({ level, size, className, children, ...rest }: HeadingProps) {
  const Tag = TAGS[level];
  const classes = [SIZES[size ?? DEFAULT_SIZE[level]], className].filter(Boolean).join(' ');

  return (
    <Tag className={classes} {...rest}>
      {children}
    </Tag>
  );
}
