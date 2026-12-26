import React from 'react';

interface CaseStudySectionProps {
  /** Stable key of the chapter, so a link to it works in every language. */
  id: string;
  title: string;
  /** The chapter opens with a large statement: its title steps back to let that speak. */
  opening?: boolean;
  children: React.ReactNode;
}

/** CaseStudySection — one chapter: a big plain heading, then its blocks. */
export default function CaseStudySection({ id, title, opening = false, children }: CaseStudySectionProps) {
  return (
    <section
      id={id}
      // Watched by <ChapterRail>, which marks the chapter being read.
      data-chapter
      className="pt-section"
    >
      <h2 className={opening ? 'type-h3 mb-5' : 'type-h1 mb-8 lg:mb-10 wrap-anywhere'}>{title}</h2>
      {children}
    </section>
  );
}
