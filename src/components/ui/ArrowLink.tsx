import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';

interface ArrowLinkProps extends Omit<ComponentProps<typeof Link>, 'children'> {
  children: ReactNode;
  /** The arrow stands before the words and points the way you came. */
  back?: boolean;
}

/**
 * The quiet link: words, a hairline under them and an arrow that takes a step
 * when you point at it. For every way onward that is not the one main action.
 * It mirrors itself in Arabic and Persian. The size of the text comes from
 * `className` (a type-* role) or from around it.
 */
export default function ArrowLink({ children, back = false, className = '', ...link }: ArrowLinkProps) {
  const arrow = (
    <svg className={`quiet-link__arrow ${back ? 'quiet-link__arrow--back' : ''}`} viewBox="0 0 29 14" aria-hidden="true">
      <path d="M0 7h27.5M21.5 1l6 6-6 6" />
    </svg>
  );
  return (
    <Link className={`quiet-link ${className}`} {...link}>
      {back && arrow}
      <span>{children}</span>
      {!back && arrow}
    </Link>
  );
}
