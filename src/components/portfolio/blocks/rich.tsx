import React from 'react';
import Mark from '@/components/ui/Mark';

const MARKS = /(==.+?==|\*\*[^*]+\*\*|`[^`]+`)/g;

/**
 * Text from a study with its three marks applied: ==the phrase that matters==,
 * **strong** and `code`. A marked phrase may hold the other two. Anything else
 * is shown as written.
 */
export function rich(text: string): React.ReactNode {
  const parts = text.split(MARKS);
  if (parts.length === 1) return text;
  return parts.map((part, index) => {
    // split() with a capture group alternates: plain, marked, plain, …
    if (index % 2 === 0) return part;
    if (part.startsWith('==')) return <Mark key={index}>{rich(part.slice(2, -2))}</Mark>;
    if (part.startsWith('**')) {
      return (
        <strong key={index} className="font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return (
      <code key={index} dir="ltr" className="case-code">
        {part.slice(1, -1)}
      </code>
    );
  });
}

/** What carries a marked phrase is what its block is about, so it is set large. */
export const isPoint = (text: string) => text.includes('==');

/** The class of a text that gets larger when it is the point of its block. */
export const sized = (text: string, plain: string, point = 'case-point') => (isPoint(text) ? point : plain);

/** A short list inside a row or a column. */
export function Points({ items }: { items: string[] }) {
  return (
    <ul className="case-points">
      {items.map((item) => (
        <li key={item}>{rich(item)}</li>
      ))}
    </ul>
  );
}

/**
 * The heading of an item in a block: under a subheading when the chapter has
 * had one, else straight under the chapter's title, so no level is skipped.
 */
export type ItemHeading = 'h3' | 'h4';
