import { Fragment, type ReactNode } from 'react';
import Mark from '@/components/ui/Mark';

const MARKED = /==(.+?)==/g;

/**
 * Sets `==phrase==` in a plain string in the accent colour:
 *
 *   marked('I turned ==11 roadmaps into one==.')
 *
 * A string without marks comes back as it is, so it is safe around any copy.
 * Translations mark their own phrase. `animate` lets the colour come up on arrival.
 */
export function marked(text: string, options: { animate?: boolean } = {}): ReactNode {
  if (!text.includes('==')) return text;
  // split() with a capture group alternates: plain, marked, plain, marked, …
  return text.split(MARKED).map((part, index) =>
    index % 2 === 1 ? (
      <Mark key={index} animate={options.animate}>
        {part}
      </Mark>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    ),
  );
}

/** The same string without the marks, for titles, metadata, aria labels and alt text. */
export function stripMarks(text: string): string {
  return text.replace(MARKED, '$1');
}
