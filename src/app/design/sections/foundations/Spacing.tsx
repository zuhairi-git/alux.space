'use client';

import React, { useEffect, useRef, useState } from 'react';
import CopyName from '../../shared/CopyName';
import { Note, Part, Terms } from '../../shared/Samples';
import Usage from '../../shared/Usage';

const STEPS = [1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24];

const PAGE_SPACES = [
  { token: '--page-gutter', use: 'The margin at both sides. On very wide windows it grows, so a page is never wider than 1408 pixels. Utilities: px-page and -mx-page.' },
  { token: '--section-gap', use: 'The room above a section. Utility: pt-section.' },
  { token: '--header-height', use: 'The header lies over the page and keeps this much room at the top.' },
];

const SHAPES = [
  { token: '--btn-height-sm', use: 'The smallest button. Everything you can press is at least this high on a touch screen.' },
  { token: '--btn-height-md', use: 'The usual button and every field.' },
  { token: '--btn-height-lg', use: 'The one button of a page.' },
  { token: '--radius-md', use: 'Corners are cut, not round. Only a bead, a dot and a ring are full circles.' },
  { token: '--rule-width', use: 'Every line on the wall.' },
];

/** Lengths as this window has them, in pixels. */
function useLengths(tokens: string[]) {
  const scope = useRef<HTMLUListElement>(null);
  const [lengths, setLengths] = useState<Record<string, number>>({});
  const names = tokens.join(' ');
  useEffect(() => {
    const read = () => {
      if (!scope.current) return;
      const probe = document.createElement('li');
      probe.style.cssText = 'position:absolute;visibility:hidden;border:0;padding:0';
      scope.current.append(probe);
      const next: Record<string, number> = {};
      for (const token of names.split(' ')) {
        probe.style.inlineSize = `var(${token})`;
        next[token] = Math.round(probe.getBoundingClientRect().width * 10) / 10;
      }
      probe.remove();
      setLengths(next);
    };
    read();
    window.addEventListener('resize', read);
    return () => window.removeEventListener('resize', read);
  }, [names]);
  return { scope, lengths };
}

function Lengths({ tokens }: { tokens: { token: string; use: string }[] }) {
  const { scope, lengths } = useLengths(tokens.map(({ token }) => token));
  return (
    <ul ref={scope} className="guide-lengths">
      {tokens.map(({ token, use }) => (
        <li key={token}>
          <span className="type-h2 nums-tabular" dir="ltr">
            {lengths[token] ?? '…'}
          </span>
          <span>
            <CopyName name={token} />
            <span className="type-body measure-lead block text-quiet">{use}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function SpacingSection() {
  return (
    <>
      <ul className="guide-steps">
        {STEPS.map((step) => (
          <li key={step}>
            <span style={{ inlineSize: `var(--space-${step})` }} aria-hidden="true" />
            <span className="type-h4 nums-tabular">{step * 4}</span>
            <CopyName name={`--space-${step}`} />
          </li>
        ))}
      </ul>
      <Note className="mt-10">
        <p>
          Twelve steps, in pixels, each the gap between two posts on the same floor. What belongs together stands close. What
          does not has at least twice as much room between it.
        </p>
      </Note>

      <Part title="A page">
        <Lengths tokens={PAGE_SPACES} />
        <Note className="mt-10">
          <p>These follow the window. The numbers are the ones you have now, in pixels.</p>
        </Note>
      </Part>

      <Part title="Hairlines" id="hairlines">
        <div className="guide-hairlines">
          <div>
            <h3 className="type-h4">Between rows</h3>
            <ul className="ruled-list type-body mt-4">
              <li className="py-3">The first line is a little stronger</li>
              <li className="py-3">The others are quiet</li>
              <li className="py-3">Nothing closes the list</li>
            </ul>
          </div>
          <div>
            <h3 className="type-h4">Above a group</h3>
            <div className="rule-t-strong mt-4 pt-4">
              <p className="type-body">One line at the top, and nothing at the sides. The width of the column is the width of the group.</p>
            </div>
          </div>
          <div>
            <h3 className="type-h4">None at all</h3>
            <p className="type-body mt-4">
              Most things need no line. If two parts can be told apart by the room between them, leave it out.
            </p>
          </div>
        </div>
      </Part>

      <Part title="Shape">
        <Lengths tokens={SHAPES} />
        <div className="mt-16">
          <Terms
            terms={[
              { name: 'Shadows are real', text: 'Something that hangs on the wall or stands on a board throws one shadow, away from the light. A card that floats for no reason does not exist here.' },
              { name: 'Nothing in a box', text: 'No panels, tiles, pills or tinted grounds. The phone and browser frames of the prototypes are the exception, because they show products.' },
            ]}
          />
        </div>
        <Usage
          code={`<div className="px-page pt-section">…</div>      // the margins, and the room above a section
<ul className="ruled-list">…</ul>                // rows with a hairline between them
<section className="rule-t-strong pt-4">…</section>

gap: var(--space-8);                             /* in CSS, never 32px */`}
        />
      </Part>
    </>
  );
}
