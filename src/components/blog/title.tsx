import React from 'react';
import Mark from '@/components/ui/Mark';

/**
 * Many titles are a name and a claim: "Sharpened by the Machine: How Challenging
 * AI Makes Us More Human". They are set in two voices, so this splits them at
 * the colon. The two sizes do its work; `Colon` keeps it in the text.
 */
export function splitTitle(title: string): { name: string; claim: string | null } {
  const colon = title.indexOf(': ');
  if (colon === -1) return { name: title, claim: null };
  return { name: title.slice(0, colon), claim: title.slice(colon + 2) };
}

/** The colon between a name and its claim, for copying and for screen readers. */
export function Colon() {
  return <span className="sr-only">: </span>;
}

/** `text` with `phrase` in the accent, when the phrase is in it. */
export function withMark(text: string, phrase?: string): React.ReactNode {
  const at = phrase ? text.indexOf(phrase) : -1;
  if (!phrase || at === -1) return text;
  return (
    <>
      {text.slice(0, at)}
      <Mark animate>{phrase}</Mark>
      {text.slice(at + phrase.length)}
    </>
  );
}
