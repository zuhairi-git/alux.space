import React from 'react';
import Icon from '@/components/ui/Icon';
import type { OutlineEntry } from '@/content/blog/markdown';

/**
 * ArticleOutline — the table of contents below the wide breakpoint, where
 * there is no room for the rail. Closed by default so the article starts with
 * its text; a native <details>, so it works without JavaScript.
 */
export default function ArticleOutline({
  sections,
  label,
  className = '',
}: {
  sections: OutlineEntry[];
  label: string;
  className?: string;
}) {
  if (sections.length === 0) return null;

  return (
    <details className={`group surface-panel rounded-2xl ${className}`}>
      <summary className="flex items-center justify-between gap-3 min-h-11 px-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
        <span className="editorial-kicker">{label}</span>
        <span className="flex items-center gap-2 type-ui-data text-[var(--muted-foreground)]">
          {sections.length}
          <Icon name="expand_more" size="sm" className="transition-transform group-open:rotate-180" />
        </span>
      </summary>
      <nav aria-label={label} className="px-2 pb-2">
        <ol>
          {sections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className="flex items-center gap-3 min-h-11 px-2.5 rounded-xl type-ui-body text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--foreground)]/5"
              >
                <span aria-hidden="true" className="type-ui-data">
                  {String(section.number).padStart(2, '0')}
                </span>
                <span>{section.title}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </details>
  );
}
