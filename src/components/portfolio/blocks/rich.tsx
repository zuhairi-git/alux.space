import React from 'react';
import Mark from '@/components/ui/Mark';

const MARKS = /(==.+?==|\*\*[^*]+\*\*|`[^`]+`)/g;

/**
 * Text from a study with its three marks applied: ==highlighted==, **strong**
 * and `code`. A highlighted phrase may hold the other two. Anything else is
 * shown as written.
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

/**
 * The type of a text: what carries a highlighted phrase is what its block is
 * about, so it is set large. Anything else gets the size it is given.
 */
export const textSize = (text: string, size: string, marked = 'case-statement') =>
  text.includes('==') ? marked : size;

/** The start of a group of rows, or of one column. */
export const GROUP = 'rule-t-strong pt-4';

/** One row of a group: its name at the start, what there is to say about it beside it. */
export const ROW = 'grid gap-x-10 gap-y-2 py-5 @3xl:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]';

/** A short list inside a row or a column. */
export function Points({ items, className = '' }: { items: string[]; className?: string }) {
  return (
    <ul className={`list-disc space-y-1.5 ps-[1.15em] type-body marker:text-[var(--muted-foreground)] ${className}`}>
      {items.map((item) => (
        <li key={item} className="wrap-anywhere">
          {rich(item)}
        </li>
      ))}
    </ul>
  );
}

/**
 * The heading of an item in a block: under a subheading when the chapter has
 * had one, else straight under the chapter's title, so no level is skipped.
 */
export type ItemHeading = 'h3' | 'h4';
