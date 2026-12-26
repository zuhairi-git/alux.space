'use client';

import React from 'react';
import { formatRatio, type Rgba } from '@/utils/color-contrast';
import type { WorkbenchCopy } from '@/content/portfolio/axiom/demo';
import { MIN_TARGET, type PartReading, type Reading, type TokenUse } from './measure';
import type { PartId, PartSpec } from './model';
import { toCss, toValue } from './remedy';

/** Pass or fail, in a word. A failure is red as well, except on the highlighter, where all text is ink. */
export function Verdict({ pass, copy }: { pass: boolean; copy: WorkbenchCopy }) {
  return (
    <span className={`shrink-0 type-body-sm font-semibold ${pass ? '' : 'text-[var(--color-error)] group-aria-pressed:text-mark-ink'}`}>
      {pass ? copy.pass : copy.fail}
    </span>
  );
}

export function Swatch({ colour }: { colour: string }) {
  return (
    <span
      aria-hidden="true"
      className="inline-block size-4 shrink-0 self-center border border-[var(--foreground)]"
      style={{ background: colour }}
    />
  );
}

function Colour({ painted, seen, copy }: { painted: Rgba; seen: Rgba; copy: WorkbenchCopy }) {
  const same = toValue(painted) === toValue(seen);
  return (
    <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
      <Swatch colour={toCss(painted)} />
      <bdi dir="ltr">{toValue(painted)}</bdi>
      {!same && (
        <>
          <span className="type-micro text-quiet">{copy.seenAs}</span>
          <Swatch colour={toCss(seen)} />
          <bdi dir="ltr">{toValue(seen)}</bdi>
        </>
      )}
    </span>
  );
}

const tokenText = ({ name, share }: TokenUse) => (share === 100 ? name : `${name} (${share}%)`);

function Row({ term, children }: { term: string; children: React.ReactNode }) {
  return (
    <div className="rule-t grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 py-2">
      <dt className="type-body-sm text-quiet">{term}</dt>
      <dd className="min-w-0 type-body-sm nums-tabular wrap-anywhere">{children}</dd>
    </div>
  );
}

const EMPTY = '–';

function rule(part: PartReading, copy: WorkbenchCopy) {
  if (part.kind === 'ui') return copy.needs.ui;
  return part.large ? copy.needs.large : copy.needs.text;
}

interface InspectorProps {
  copy: WorkbenchCopy;
  specs: PartSpec[];
  /** Null until the preview has been measured, which the server cannot do. */
  reading: Reading | null;
  selected: PartReading | null;
  onSelect: (part: PartId) => void;
}

/** What the rendered component measures: every pair of colours, then one of them in full. */
export default function Inspector({ copy, specs, reading, selected, onSelect }: InspectorProps) {
  const overflow = reading ? reading.content - reading.box : 0;

  return (
    <section aria-label={copy.inspector} className="rule-t-strong min-w-0 pt-4">
      <h4 className="type-h3">{copy.inspector}</h4>
      <p className="pb-4 type-body-sm text-quiet">{copy.inspectorHint}</p>

      <ul>
        {specs.map((spec) => {
          const part = reading?.parts.find((entry) => entry.id === spec.id);
          return (
            <li key={spec.id} className="rule-t">
              {/* eslint-disable-next-line design-system/no-raw-html-elements -- a full-width row, not a button shape */}
              <button
                type="button"
                aria-pressed={selected?.id === spec.id}
                onClick={() => onSelect(spec.id)}
                className="mark-fill group flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 px-3 py-1.5 text-start"
              >
                <span className="min-w-0 type-lead">
                  <span className="mark-sweep">{copy.parts[spec.id]}</span>
                </span>
                <span className="flex shrink-0 items-baseline gap-4">
                  <bdi dir="ltr" className="type-lead font-semibold nums-tabular">
                    {part ? formatRatio(part.ratio) : EMPTY}
                  </bdi>
                  {part ? (
                    <Verdict pass={part.pass} copy={copy} />
                  ) : (
                    <span className="type-body-sm">{copy.measuring}</span>
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <dl data-detail="" className="rule-b">
        <Row term={copy.rows.needs}>
          {selected ? (
            <>
              <bdi dir="ltr" className="nums-tabular">
                {selected.required}:1
              </bdi>{' '}
              <span className="type-micro text-quiet">{rule(selected, copy)}</span>
            </>
          ) : (
            EMPTY
          )}
        </Row>
        <Row term={copy.rows.ink}>
          {selected ? <Colour painted={selected.ink} seen={selected.seenInk} copy={copy} /> : EMPTY}
        </Row>
        <Row term={copy.rows.surface}>
          {selected ? <Colour painted={selected.surface} seen={selected.seenSurface} copy={copy} /> : EMPTY}
        </Row>
        <Row term={copy.rows.tokens}>
          {selected ? (
            [selected.inkToken, selected.surfaceToken]
              .filter((token): token is TokenUse => token !== null)
              .map((token) => (
                <code key={token.name} dir="ltr" className="block w-fit type-ui-data">
                  {tokenText(token)}
                </code>
              ))
          ) : (
            EMPTY
          )}
        </Row>
        <Row term={copy.rows.size}>
          {!selected || selected.kind === 'ui' ? (
            EMPTY
          ) : (
            <bdi dir="ltr">
              {Math.round(selected.fontSize * 10) / 10} px / {selected.fontWeight}
            </bdi>
          )}
        </Row>
        <Row term={copy.rows.target}>
          {selected?.target ? (
            <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <bdi dir="ltr">
                {Math.round(selected.target.width)} × {Math.round(selected.target.height)} px
              </bdi>
              <Verdict pass={selected.target.pass} copy={copy} />
              <span className="basis-full type-micro text-quiet">
                {copy.minimum}{' '}
                <bdi dir="ltr">
                  {MIN_TARGET} × {MIN_TARGET} px
                </bdi>
              </span>
            </span>
          ) : (
            EMPTY
          )}
        </Row>
        <Row term={copy.rows.overflow}>
          {reading ? (
            <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <bdi dir="ltr">
                {reading.content} / {reading.box} px
              </bdi>
              <Verdict pass={overflow <= 1 && reading.clipped === 0} copy={copy} />
              <span className="basis-full type-micro text-quiet">
                {overflow <= 1 && reading.clipped === 0 ? copy.fits : copy.clips}
              </span>
            </span>
          ) : (
            EMPTY
          )}
        </Row>
        <Row term={copy.rows.direction}>
          {reading ? copy.directions[reading.direction] : EMPTY}
        </Row>
      </dl>
    </section>
  );
}
