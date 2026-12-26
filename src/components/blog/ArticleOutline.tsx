import React from 'react';
import Icon from '@/components/ui/Icon';
import type { OutlineEntry } from '@/content/blog/markdown';

/**
 * ArticleOutline — the table of contents below the wide breakpoint, where
 * there is no room beside the text. Closed by default so the article starts
 * with its text; a native <details>, so it works without JavaScript.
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
    <details className={`group/outline rule-t-strong rule-b ${className}`}>
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 type-lead [&::-webkit-details-marker]:hidden">
        <span className="mark-sweep">{label}</span>
        <Icon name="expand_more" size="sm" className="group-open/outline:rotate-180" />
      </summary>
      <nav aria-label={label} className="pb-3">
        <ol>
          {sections.map((section) => (
            <li key={section.id}>
              <a href={`#${section.id}`} className="flex min-h-11 items-center py-1 type-body-sm">
                <span>
                  <bdi className="mark-sweep">{section.title}</bdi>
                </span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </details>
  );
}
