'use client';

import React from 'react';
import Link from 'next/link';
import { useAnalyticsTracking } from '../../seo/AnalyticsProvider';

interface TrackedLinkProps extends React.ComponentProps<'a'> {
  href: string;
  /** Analytics event sent on click: action, category and an optional label. */
  event: [action: string, category: string, label?: string];
}

/** A link that reports its click, for use in server components. */
export default function TrackedLink({ href, event, children, ...props }: TrackedLinkProps) {
  const { trackEvent } = useAnalyticsTracking();
  const onClick = () => trackEvent(...event);

  if (href.startsWith('/')) {
    return (
      <Link href={href} onClick={onClick} {...props}>
        {children}
      </Link>
    );
  }
  const external = !href.startsWith('#');
  return (
    <a
      href={href}
      onClick={onClick}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...props}
    >
      {children}
    </a>
  );
}
