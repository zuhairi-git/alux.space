import React from 'react';
import type { StudyBlock } from '@/content/schema';
import MetricBlock, { SourceTag } from '../MetricBlock';
import { rich } from './rich';

type Of<T extends StudyBlock['type']> = Extract<StudyBlock, { type: T }>;

export function MetricsBlock({ block }: { block: Of<'metrics'> }) {
  // Three figures fill a row of three; anything else fills rows of four.
  const columns = block.items.length === 3 ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-2 lg:grid-cols-4';
  return (
    <div className={`grid gap-4 ${columns}`}>
      {block.items.map((metric) => (
        <MetricBlock key={metric.label} value={metric.value} label={metric.label} source={metric.source} />
      ))}
    </div>
  );
}

/** A cell that is only a figure ("12", "−40%", "3.2×"). Words keep their own spacing. */
const isFigure = (cell: string) => /^[^\p{L}]*\d[^\p{L}]*$/u.test(cell);

/**
 * A table from the small breakpoint up. On a phone each row becomes its own
 * entry, with the column name beside every value, so nothing has to be found by
 * scrolling sideways. Changing `display` drops a table's meaning in some
 * browsers, which is why the roles are written out.
 */
export function MatrixBlock({ block }: { block: Of<'matrix'> }) {
  return (
    <figure className="space-y-2">
      <div className="surface-panel rounded-2xl overflow-x-auto">
        <table role="table" className="w-full text-start max-sm:block">
          <caption className="caption-top text-start type-h4 px-5 pt-5 pb-3 max-sm:block">{block.caption}</caption>
          <thead role="rowgroup" className="max-sm:sr-only">
            <tr role="row" className="border-b border-[var(--border-strong)]">
              {block.columns.map((column) => (
                <th
                  key={column}
                  scope="col"
                  role="columnheader"
                  className="px-5 py-3 text-start align-bottom type-ui-label font-semibold text-[var(--muted-foreground)]"
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody role="rowgroup" className="max-sm:block">
            {block.rows.map((row) => (
              <tr
                key={row.header}
                role="row"
                className="border-b border-[var(--border-subtle)] last:border-0 max-sm:block max-sm:px-5 max-sm:py-4"
              >
                <th
                  scope="row"
                  role="rowheader"
                  className="text-start align-top type-body-sm font-semibold sm:px-5 sm:py-3.5 max-sm:block max-sm:pb-1"
                >
                  {rich(row.header)}
                </th>
                {row.cells.map((cell, index) => (
                  <td
                    key={index}
                    role="cell"
                    className={`text-start align-top type-body-sm text-[var(--muted-foreground)] sm:px-5 sm:py-3.5 max-sm:grid max-sm:grid-cols-[6.5rem_minmax(0,1fr)] max-sm:gap-3 max-sm:pt-1.5 ${isFigure(cell) ? 'nums-tabular' : ''}`}
                  >
                    <span aria-hidden="true" className="sm:hidden type-ui-label">
                      {block.columns[index + 1]}
                    </span>
                    <span className="min-w-0 wrap-anywhere">{rich(cell)}</span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {block.note && (
        <figcaption className="type-caption text-[var(--muted-foreground)]">{rich(block.note)}</figcaption>
      )}
    </figure>
  );
}

/**
 * Parts of a whole. One hue, darkest first: the order of the list is the order
 * in the bar, so a part is found by position and by its name, never by colour
 * alone. The numbers are the list; the bar only shows their proportion.
 */
export function SharesBlock({ block, locale }: { block: Of<'shares'>; locale: string }) {
  const total = block.items.reduce((sum, item) => sum + item.value, 0) || 1;
  const percent = new Intl.NumberFormat(`${locale}-u-nu-latn`, { style: 'percent', maximumFractionDigits: 0 });
  const strength = (index: number) =>
    `color-mix(in oklab, var(--project-accent) ${Math.round(100 - (index * 72) / Math.max(1, block.items.length - 1))}%, var(--surface-1))`;

  return (
    <figure className="surface-panel rounded-2xl p-6 space-y-5">
      <figcaption className="flex flex-wrap items-center justify-between gap-2">
        <span className="type-h4">{block.label}</span>
        <SourceTag source={block.source} className="text-[var(--muted-foreground)]" />
      </figcaption>
      <div aria-hidden="true" className="flex gap-0.5 h-6 rounded-md overflow-hidden">
        {block.items.map((item, index) => (
          <span
            key={item.label}
            title={`${item.label}: ${percent.format(item.value / total)}`}
            style={{ flexGrow: item.value, flexBasis: 0, background: strength(index) }}
          />
        ))}
      </div>
      <ul className={`grid grid-cols-1 gap-x-8 gap-y-3 ${block.items.length % 3 === 0 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`}>
        {block.items.map((item, index) => (
          <li key={item.label} className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className="mt-1 size-3 shrink-0 rounded-[3px]"
              style={{ background: strength(index) }}
            />
            <span className="min-w-0 flex-1">
              <span className="flex items-baseline justify-between gap-3 type-body-sm font-semibold">
                <span>{item.label}</span>
                <span className="nums-tabular" dir="ltr">
                  {percent.format(item.value / total)}
                </span>
              </span>
              {item.text && (
                <span className="block type-body-sm text-[var(--muted-foreground)]">{rich(item.text)}</span>
              )}
            </span>
          </li>
        ))}
      </ul>
    </figure>
  );
}
