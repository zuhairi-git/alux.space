import type { ReactNode } from 'react';

interface MarkProps {
  children: ReactNode;
  /** Draw the stroke once when the phrase appears. For the first marked phrase of a page. */
  animate?: boolean;
  className?: string;
}

/**
 * A phrase under the highlighter: the one colour of the site. It marks what
 * matters (who, the outcome, the decision, the current item), never decoration.
 * The text stays part of the sentence; screen readers read it as usual.
 *
 * For a plain string that carries its own marks (`==phrase==`), use `marked()`
 * from `@/utils/marked`.
 */
export default function Mark({ children, animate = false, className = '' }: MarkProps) {
  const classes = ['mark', animate && 'mark-in', className].filter(Boolean).join(' ');
  return <mark className={classes}>{children}</mark>;
}
