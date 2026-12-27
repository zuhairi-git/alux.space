import React from 'react';
import { longestWord } from '@/utils/title-size';

/**
 * How a chapter opens. `over`: a large title above everything. `beside`: a smaller one at the
 * start of the wall, with the text beside it. `quiet`: only a name, because the first words
 * are large themselves.
 */
export type ChapterOpening = 'over' | 'beside' | 'quiet';

interface CaseStudySectionProps {
  /** Stable key of the chapter, so a link to it works in every language. */
  id: string;
  title: string;
  opening?: ChapterOpening;
  children: React.ReactNode;
}

/** One chapter: its title, then its blocks. */
export default function CaseStudySection({ id, title, opening = 'over', children }: CaseStudySectionProps) {
  return (
    <section
      id={id}
      // Watched by <ChapterRail>, which marks the chapter being read, and by the header.
      data-chapter=""
      data-marker={title}
      data-indoors=""
      className={`case-chapter case-chapter--${opening}`}
    >
      <div className="case-chapter-head">
        <h2 className="case-chapter-title" style={{ '--longest': longestWord(title).toFixed(2) } as React.CSSProperties}>
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}
