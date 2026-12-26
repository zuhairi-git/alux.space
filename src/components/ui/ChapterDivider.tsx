import React from 'react';

interface ChapterDividerProps {
  /** The section heading. Inline markup (emphasis, code) is allowed. */
  title: React.ReactNode;
  /** The heading's id: the address a table of contents links to. */
  id?: string;
  /** Text of the link back to the top of the page. Omit to leave the link out. */
  backToTop?: string;
  /** Where the link back to the top goes. */
  topHref?: string;
  /** `lg` sets the heading at chapter size, for a page with room for it. */
  size?: 'md' | 'lg';
}

/**
 * ChapterDivider — the break between the sections of an article: a thick
 * rule, the heading under it, and a quiet link back to the top at the far end
 * of the same line.
 */
export default function ChapterDivider({ title, id, backToTop, topHref = '#main-content', size = 'md' }: ChapterDividerProps) {
  return (
    <div className="chapter-divider rule-t-strong flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 pt-4">
      <h2 id={id} tabIndex={id ? -1 : undefined} className={`${size === 'lg' ? 'type-h1' : 'type-h2'} scroll-mt-24 text-[var(--foreground)]`}>
        {title}
      </h2>
      {backToTop && (
        <a href={topHref} className="inline-flex min-h-11 items-center type-ui-meta text-[var(--muted-foreground)] underline underline-offset-4 hover:text-[var(--foreground)]">
          {backToTop}
        </a>
      )}
    </div>
  );
}
