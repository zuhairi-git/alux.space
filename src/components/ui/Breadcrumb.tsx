'use client';

import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/Icon';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  separator?: React.ReactNode;
  className?: string;
}

export default function Breadcrumb({
  items,
  separator,
  className = '',
}: BreadcrumbProps) {
  const separatorEl = separator || (
    <Icon name="chevron_right" className="text-[length:var(--icon-size-xs)] text-[var(--muted-foreground)]" />
  );

  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-x-2 type-ui-label">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="inline-flex items-center gap-2">
              {index > 0 && separatorEl}
              {isLast || !item.href ? (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={isLast ? 'text-[var(--foreground)]' : 'text-[var(--muted-foreground)]'}
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className="link"
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
