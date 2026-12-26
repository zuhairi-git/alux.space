'use client';

import React, { useEffect, useRef, useState } from 'react';
import { contrast, formatRatio, parseColor, tokenColor, type Rgba } from '@/utils/color-contrast';
import type { ResolvedAppearance } from '@/worlds/types';
import CopyName from '../../shared/CopyName';
import { Note, Part } from '../../shared/Samples';
import Usage from '../../shared/Usage';
import WorldScope from '../../shared/WorldScope';

interface ColorToken {
  token: string;
  name: string;
  use: string;
  /** The two tokens to measure, text first, and what to call the pair. */
  pair?: [text: string, ground: string, words: string];
}

const COLORS: ColorToken[] = [
  { token: '--background', name: 'Paper', use: 'Every page and every surface.' },
  { token: '--foreground', name: 'Ink', use: 'Text, rules, icons and solid buttons.', pair: ['--foreground', '--background', 'on paper'] },
  { token: '--muted-foreground', name: 'Quiet text', use: 'Facts beside something more important: a place, a year, a file path.', pair: ['--muted-foreground', '--background', 'on paper'] },
  { token: '--fill', name: 'Fill', use: 'Code, the empty part of a bar, and the place of a picture that is still loading.', pair: ['--foreground', '--fill', 'for ink on it'] },
  { token: '--mark', name: 'Highlighter', use: 'What matters: the outcome, the decision, the open row, the current item. Never decoration.', pair: ['--mark-ink', '--mark', 'for ink on it'] },
  { token: '--mark-ink', name: 'Ink on the highlighter', use: 'All text on yellow. It stays black in dark.', pair: ['--mark-ink', '--mark', 'on the highlighter'] },
  { token: '--color-error', name: 'Error', use: 'An error that would be missed without a colour. The word comes first.', pair: ['--color-error', '--background', 'on paper'] },
];

const SIDES: { appearance: ResolvedAppearance; label: string }[] = [
  { appearance: 'light', label: 'Light' },
  { appearance: 'dark', label: 'Dark' },
];

const hex = ({ r, g, b }: Rgba) =>
  `#${[r, g, b].map((channel) => Math.round(channel).toString(16).padStart(2, '0')).join('')}`.toUpperCase();

/** One colour in one appearance, with the value and contrast the browser computes. */
function Swatch({ color, appearance }: { color: ColorToken; appearance: ResolvedAppearance }) {
  const block = useRef<HTMLDivElement>(null);
  const [measured, setMeasured] = useState<{ value: string; ratio: string | null } | null>(null);

  useEffect(() => {
    const element = block.current;
    if (!element) return;
    const shown = parseColor(getComputedStyle(element).backgroundColor);
    const [text, ground] = (color.pair ?? []).slice(0, 2).map((token) => tokenColor(element, token));
    setMeasured({
      value: shown ? hex(shown) : '',
      ratio: text && ground ? formatRatio(contrast(text, ground)) : null,
    });
  }, [color]);

  return (
    <WorldScope world="original" appearance={appearance} className="bg-background p-4 text-foreground sm:px-6 sm:pb-6">
      <div ref={block} className="h-24 border border-foreground" style={{ backgroundColor: `var(${color.token})` }} />
      <p dir="ltr" className="type-ui-body mt-3 min-h-[3.2em] text-start">
        {measured && (
          <>
            <span className="font-semibold">{measured.value}</span>
            {measured.ratio && (
              <span className="block">
                {measured.ratio} {color.pair?.[2]}
              </span>
            )}
          </>
        )}
      </p>
    </WorldScope>
  );
}

const ROW = 'grid grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)]';

export default function ColorsSection() {
  return (
    <>
      <div aria-hidden="true" className={`${ROW} type-h4 max-lg:hidden`}>
        <span />
        {SIDES.map((side) => (
          <span key={side.appearance} className="px-6 pb-3">
            {side.label}
          </span>
        ))}
      </div>
      <ul className="ruled-list">
        {COLORS.map((color) => (
          <li key={color.token} className={ROW}>
            <div className="max-lg:col-span-2 max-lg:pb-4 pt-4 pe-6">
              <h2 className="type-h3">{color.name}</h2>
              <CopyName name={color.token} />
              <p className="type-ui-body measure-lead">{color.use}</p>
            </div>
            {SIDES.map((side) => (
              <Swatch key={side.appearance} color={color} appearance={side.appearance} />
            ))}
          </li>
        ))}
      </ul>

      <Part title="How to use them">
        <Note className="mb-10">
          <p>
            There is one colour. When two things on a screen are yellow, the reader has to work out which one matters, so
            mark one thing in a group.
          </p>
          <p>
            Say a status in words: passed, failed, at risk. Success, warning and info have no colour of their own here;
            their tokens are ink. No text is ever set in yellow, because yellow on paper cannot be read.
          </p>
          <p>
            Many older token names still exist, such as <code>--primary</code>, <code>--card-border</code> and{' '}
            <code>--gradient-start</code>. In this look they are ink, paper or the fill. The other worlds give them colours
            of their own, so shared components keep using them.
          </p>
        </Note>
        <Usage
          code={`<p className="text-foreground">Ink</p>
<p className="text-quiet">Helsinki, 2024</p>
<pre className="bg-fill">…</pre>
<p className="bg-mark text-mark-ink">The decision</p>
<p className="text-[var(--color-error)]">Failed: the address is not valid</p>`}
        />
      </Part>
    </>
  );
}
