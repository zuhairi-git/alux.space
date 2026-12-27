import React from 'react';

export type CardElevation = 'flat' | 'raised' | 'floating';

interface CardProps {
  /**
   * `flat` is one element, for a card that lays out its own children. `raised`
   * and `floating` wrap the content in a second one. On the site all three are
   * the same: content under a hairline.
   */
  elevation?: CardElevation;
  /** className applied to the outermost element. */
  className?: string;
  /** className applied to the inner content element (raised/floating only). */
  contentClassName?: string;
  children: React.ReactNode;
}

const join = (...classes: (string | undefined)[]) => classes.filter(Boolean).join(' ');

/** Card: a hairline and the content under it, with no box around them. */
export default function Card({ elevation = 'raised', className, contentClassName, children }: CardProps) {
  if (elevation === 'flat') {
    return <div className={join('theme-card-flex', className)}>{children}</div>;
  }

  return (
    <div className={join('theme-card', className)}>
      <div className={join('theme-card-content', contentClassName)}>{children}</div>
    </div>
  );
}
