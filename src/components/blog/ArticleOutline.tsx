import React from 'react';
import Icon from '@/components/ui/Icon';
import type { OutlineEntry } from '@/content/blog/markdown';
import './reading.css';

/**
 * ArticleOutline: the table of contents where there is no room beside the text. One closed
 * line, so the article starts with its text; a native <details>, so it works without
 * JavaScript.
 */
export default function ArticleOutline({ sections, label }: { sections: OutlineEntry[]; label: string }) {
  if (sections.length === 0) return null;

  return (
    <details className="reading-outline">
      <summary>
        {label}
        <Icon name="expand_more" size="sm" />
      </summary>
      <nav aria-label={label}>
        <ol>
          {sections.map((section) => (
            <li key={section.id}>
              <a href={`#${section.id}`}>
                <bdi>{section.title}</bdi>
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </details>
  );
}
