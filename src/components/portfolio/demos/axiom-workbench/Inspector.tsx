'use client';

import React from 'react';
import { Button, Icon } from '@/design-system';
import { formatRatio, type Rgba } from '@/utils/color-contrast';
import type { WorkbenchCopy } from '@/content/portfolio/axiom/demo';
import { MIN_TARGET, type PartReading, type Reading, type TokenUse } from './measure';
import type { PartId, PartSpec } from './model';
import { toCss, toValue } from './remedy';

/** Pass or fail, in a word, a shape and a colour. */
export function Verdict({ pass, copy }: { pass: boolean; copy: WorkbenchCopy }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1 type-ui-label ${
        pass ? 'text-[var(--color-success)]' : 'text-[var(--color-error)]'
      }`}
    >
      <Icon name={pass ? 'check_circle' : 'error'} size="xs" />
      {pass ? copy.pass : copy.fail}
    </span>
  );
}

export function Swatch({ colour }: { colour: string }) {
  return (
    <span
      aria-hidden="true"
      className="inline-block size-4 shrink-0 rounded border border-[var(--border-strong)]"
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
          <span className="type-ui-meta text-[var(--muted-foreground)]">{copy.seenAs}</span>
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
    <div className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-3 py-2 border-t border-[var(--border-subtle)]">
      <dt className="type-ui-label text-[var(--muted-foreground)]">{term}</dt>
      <dd className="min-w-0 type-ui-data wrap-anywhere">{children}</dd>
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
    <section aria-label={copy.inspector} className="surface-elevated rounded-2xl p-4 @2xl/demo:p-5 space-y-4">
      <div className="space-y-1">
        <h4 className="type-ui-heading">{copy.inspector}</h4>
        <p className="type-ui-meta text-[var(--muted-foreground)]">{copy.inspectorHint}</p>
      </div>

      <ul className="space-y-1.5">
        {specs.map((spec) => {
          const part = reading?.parts.find((entry) => entry.id === spec.id);
          const active = selected?.id === spec.id;
          return (
            <li key={spec.id}>
              <Button
                type="button"
                variant="tertiary"
                size="sm"
                aria-pressed={active}
                onClick={() => onSelect(spec.id)}
                className={`w-full h-auto! min-h-11 justify-between! gap-3! rounded-lg! border px-3! py-1.5 text-start text-[var(--foreground)]! ${
                  active
                    ? 'border-[var(--project-accent)] bg-[var(--project-tint)]!'
                    : 'border-[var(--border-subtle)] bg-[var(--surface-1)]!'
                }`}
              >
                <span className="min-w-0 type-ui-label">{copy.parts[spec.id]}</span>
                <span className="flex shrink-0 items-center gap-3">
                  <bdi dir="ltr" className="type-ui-data nums-tabular">
                    {part ? formatRatio(part.ratio) : EMPTY}
                  </bdi>
                  {part ? <Verdict pass={part.pass} copy={copy} /> : <span className="type-ui-meta">{copy.measuring}</span>}
                </span>
              </Button>
            </li>
          );
        })}
      </ul>

      <dl data-detail="">
        <Row term={copy.rows.needs}>
          {selected ? (
            <>
              <bdi dir="ltr" className="nums-tabular">
                {selected.required}:1
              </bdi>{' '}
              <span className="type-ui-meta text-[var(--muted-foreground)]">{rule(selected, copy)}</span>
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
                <code key={token.name} dir="ltr" className="block w-fit">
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
              <span className="basis-full type-ui-meta text-[var(--muted-foreground)]">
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
              <span className="basis-full type-ui-meta text-[var(--muted-foreground)]">
                {overflow <= 1 && reading.clipped === 0 ? copy.fits : copy.clips}
              </span>
            </span>
          ) : (
            EMPTY
          )}
        </Row>
        <Row term={copy.rows.direction}>
          {reading ? <span className="type-ui-label">{copy.directions[reading.direction]}</span> : EMPTY}
        </Row>
      </dl>
    </section>
  );
}
