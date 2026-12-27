import React from 'react';
import { marked } from '@/utils/marked';

export interface SlideProps<Slide> {
  slide: Slide;
  /** Position in the deck, from 1. */
  number: number;
  /** Id of the element that names the slide. */
  titleId: string;
}

interface SlideFrameProps {
  number: number;
  total: number;
  name: string;
  titleId: string;
  /** `mark` is a page of highlighter, for the slides that say the one thing to remember. */
  tone?: 'plain' | 'mark';
  children: React.ReactNode;
}

/**
 * One slide. The first is marked as current in the HTML, so it shows before
 * any script runs; after that the player moves the mark (use-deck-slide.ts),
 * which is why a difference on this element is expected while hydrating.
 */
export function SlideFrame({ number, total, name, titleId, tone = 'plain', children }: SlideFrameProps) {
  return (
    <section
      id={`slide-${number}`}
      data-slide={number}
      data-current={number === 1 ? '' : undefined}
      data-tone={tone}
      aria-labelledby={titleId}
      className="deck-slide"
      suppressHydrationWarning
    >
      {children}
      <p className="deck-folio type-micro" aria-hidden="true">
        <span>{name}</span>
        <span dir="ltr" className="nums-tabular">
          {number} / {total}
        </span>
      </p>
    </section>
  );
}

/** The part of the agenda a slide belongs to, and the statement it makes. */
export function SlideHeading({
  id,
  part,
  size = 'type-h1',
  className = '',
  style,
  children,
}: {
  id: string;
  part?: string;
  size?: string;
  className?: string;
  /** Of the heading itself. */
  style?: React.CSSProperties;
  children: string;
}) {
  return (
    <div className={`flex flex-col gap-[0.5em] ${className}`}>
      {part && <p className="type-body text-[var(--muted-foreground)]">{part}</p>}
      <h2 id={id} className={size} style={style}>
        {marked(children)}
      </h2>
    </div>
  );
}
