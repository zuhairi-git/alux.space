import React from 'react';

/**
 * Prose — long-form text set for reading.
 *
 * Wrap article or case-study narrative in it and write plain elements inside
 * (p, h2, h3, ul, blockquote, figure, pre). Prose gives them the reading size
 * and line height, a capped line length, and consistent spacing between
 * blocks, so the content itself carries no type classes.
 *
 *   <Prose>
 *     <p>…</p>
 *     <h2>…</h2>
 *     <ul><li>…</li></ul>
 *   </Prose>
 *
 * `density="ui"` is the compact version for help text and panel copy inside
 * product interfaces. The rules live in src/design-system/typography.css.
 */

type ProseOwnProps = {
  as?: React.ElementType;
  density?: 'reading' | 'ui';
  /** Remove the line-length cap, for a column that already sets its own width. */
  unbounded?: boolean;
  className?: string;
  children?: React.ReactNode;
};

export type ProseProps = ProseOwnProps &
  Omit<React.HTMLAttributes<HTMLElement>, keyof ProseOwnProps>;

export default function Prose({
  as: Tag = 'div',
  density = 'reading',
  unbounded,
  className,
  children,
  ...rest
}: ProseProps) {
  const classes = [
    density === 'ui' ? 'alux-prose-ui' : 'alux-prose',
    unbounded ? 'max-w-none' : '',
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
