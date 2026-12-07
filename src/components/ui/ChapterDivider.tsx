import React from 'react';
import Icon from '@/components/ui/Icon';

interface ChapterDividerProps {
  /** The section heading. Inline markup (emphasis, code) is allowed. */
  title: React.ReactNode;
  /** Shown in the tile, zero-padded. Ignored when `icon` is given. */
  number?: number;
  /** Semantic icon name, shown in the tile instead of a number. */
  icon?: string;
  /** The heading's id: the address a table of contents links to. */
  id?: string;
  /** Text of the link back to the top of the page. Omit to leave the link out. */
  backToTop?: string;
  /** Where the link back to the top goes. */
  topHref?: string;
}

/**
 * ChapterDivider — the break between the sections of an article.
 *
 * Two rules meeting at three dots, a tile with the section number (or an
 * icon), the heading centred under it with a short accent rule, and a quiet
 * link back to the top.
 *
 * A server component with no entrance animation: the heading is in the HTML
 * and visible before any script runs. The dots breathe through CSS only, and
 * stop for visitors who ask for reduced motion (see .chapter-divider in
 * globals.css).
 */
export default function ChapterDivider({
  title,
  number,
  icon,
  id,
  backToTop,
  topHref = '#main-content',
}: ChapterDividerProps) {
  return (
    <div className="chapter-divider">
      <div className="chapter-divider__wash" aria-hidden="true" />

      <div className="chapter-divider__rule" aria-hidden="true">
        <span className="chapter-divider__line" />
        <span className="chapter-divider__dots">
          <span />
          <span />
          <span />
        </span>
        <span className="chapter-divider__line chapter-divider__line--end" />
      </div>

      <div className="chapter-divider__tile" aria-hidden="true">
        {icon ? (
          <Icon name={icon} size="xl" tone="primary" />
        ) : (
          <span className="type-h1 nums-tabular">{String(number ?? '').padStart(2, '0')}</span>
        )}
      </div>

      <h2 id={id} tabIndex={id ? -1 : undefined} className="chapter-divider__title type-h2">
        {title}
      </h2>
      <span className="chapter-divider__accent" aria-hidden="true" />

      {backToTop && (
        <a href={topHref} className="chapter-divider__top type-ui-meta">
          <Icon name="arrow_upward" size="xs" />
          <span>{backToTop}</span>
        </a>
      )}
    </div>
  );
}
