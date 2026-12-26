import type { ReactNode } from 'react';

interface MarkProps {
  children: ReactNode;
  /** The colour comes up once, when the phrase appears. For the first one of a page. */
  animate?: boolean;
  className?: string;
}

/**
 * A phrase that matters (who, the outcome, the decision, the current item), in
 * the accent colour of the world. Nothing lies behind it, and it is never
 * decoration: one phrase in a sentence, at most one sentence on a screen. The
 * text stays part of the sentence; screen readers read it as usual.
 *
 * For a plain string that carries its own marks (`==phrase==`), use `marked()`
 * from `@/utils/marked`.
 */
export default function Mark({ children, animate = false, className = '' }: MarkProps) {
  const classes = ['mark', animate && 'mark-in', className].filter(Boolean).join(' ');
  return <mark className={classes}>{children}</mark>;
}
