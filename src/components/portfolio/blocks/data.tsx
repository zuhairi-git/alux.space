import React from 'react';
import Mark from '@/components/ui/Mark';
import type { StudyBlock } from '@/content/schema';
import MetricBlock, { SourceTag } from '../MetricBlock';
import { rich, GROUP } from './rich';

type Of<T extends StudyBlock['type']> = Extract<StudyBlock, { type: T }>;

export function MetricsBlock({ block }: { block: Of<'metrics'> }) {
  // Three figures fill a row of three; anything else fills rows of four.
  const columns = block.items.length === 3 ? '@2xl:grid-cols-3' : 'grid-cols-2 @5xl:grid-cols-4';
  return (
    <div className={`grid gap-x-6 gap-y-10 @2xl:gap-x-8 ${columns}`}>
      {block.items.map((metric) => (
        <MetricBlock key={metric.label} value={metric.value} label={metric.label} source={metric.source} />
      ))}
    </div>
  );
}

/** A cell that is only a figure ("12", "−40%", "3.2×"). Words keep their own spacing. */
const isFigure = (cell: string) => /^[^\p{L}]*\d[^\p{L}]*$/u.test(cell);

/** The name of a row. A code at its end ("Nurse UX `HC-142`") goes on a line of its own. */
function RowName({ text, struck }: { text: string; struck?: boolean }) {
  const [, name, code] = text.match(/^(.+?)\s*`([^`]+)`$/) ?? [null, text, null];
  return (
    <>
      <span className="block type-h4 break-words">
        {struck ? <s className="decoration-[0.12em]">{rich(name)}</s> : rich(name)}
      </span>
      {code && (
        <span dir="ltr" className="inline-block type-body-sm font-normal">
          {code}
        </span>
      )}
    </>
  );
}

/**
 * A table. In a narrow column each row becomes its own entry, with the column
 * name beside every value, so nothing has to be found by scrolling sideways.
 * Changing `display` drops a table's meaning in some browsers, which is why
 * the roles are written out.
 *
 * The highlighter fills the rows that decide. It reaches a little past the
 * text on both sides, so the words in a marked row stay in line with the rest.
 */
export function MatrixBlock({ block }: { block: Of<'matrix'> }) {
  return (
    <figure>
      <table role="table" className="w-full text-start @max-2xl:block">
        <caption className="caption-top pb-5 text-start type-h3 @max-2xl:block">{block.caption}</caption>
        <thead role="rowgroup" className="@max-2xl:sr-only">
          <tr role="row" className="rule-b-strong">
            {block.columns.map((column, index) => (
              <th
                key={column}
                scope="col"
                role="columnheader"
                className={`pb-2.5 pe-6 text-start align-bottom type-body-sm text-[var(--muted-foreground)] last:pe-0 ${
                  index === 0 ? 'w-[32%]' : ''
                }`}
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup" className="@max-2xl:block @max-2xl:rule-t-strong">
          {block.rows.map((row) => (
            <tr
              key={row.header}
              role="row"
              data-marked={row.marked || undefined}
              className={`rule-b @max-2xl:grid @max-2xl:grid-cols-[fit-content(45%)_minmax(0,1fr)] @max-2xl:gap-x-4 @max-2xl:py-4 ${
                row.marked ? 'case-row--marked mark-fill @max-2xl:-mx-3 @max-2xl:px-3' : ''
              }`}
            >
              <th
                scope="row"
                role="rowheader"
                className="text-start align-top font-normal @2xl:py-4 @2xl:pe-6 @max-2xl:col-span-2 @max-2xl:pb-2"
              >
                <RowName text={row.header} struck={row.struck} />
              </th>
              {row.cells.map((cell, index) => (
                <td
                  key={index}
                  role="cell"
                  className={`text-start align-top type-body-sm @2xl:py-[1.15rem] @2xl:pe-6 @2xl:last:pe-0 @max-2xl:col-span-2 @max-2xl:grid @max-2xl:grid-cols-subgrid @max-2xl:pt-1.5 ${isFigure(cell) ? 'nums-tabular' : ''}`}
                >
                  <span aria-hidden="true" className="text-[var(--muted-foreground)] @2xl:hidden">
                    {block.columns[index + 1]}
                  </span>
                  <span className="min-w-0 break-words">{rich(cell)}</span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {block.note && (
        <figcaption className="mt-4 max-w-[46rem] type-body-sm text-[var(--muted-foreground)]">
          {rich(block.note)}
        </figcaption>
      )}
    </figure>
  );
}

/**
 * Parts of a whole. The order of the list is the order in the bar, so a part
 * is found by position and by its name. The first part is the one the figure
 * is about: it is the highlighted one. The numbers are the list; the bar only
 * shows their proportion.
 */
export function SharesBlock({ block, locale }: { block: Of<'shares'>; locale: string }) {
  const total = block.items.reduce((sum, item) => sum + item.value, 0) || 1;
  const percent = new Intl.NumberFormat(`${locale}-u-nu-latn`, { style: 'percent', maximumFractionDigits: 0 });

  return (
    <figure className={GROUP}>
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
        <span className="type-h3">{block.label}</span>
        <SourceTag source={block.source} />
      </figcaption>
      <div
        aria-hidden="true"
        className="mt-5 flex h-11 divide-x-2 divide-[var(--border-strong)] border-2 border-[var(--border-strong)] rtl:divide-x-reverse"
      >
        {block.items.map((item, index) => (
          <span
            key={item.label}
            className={index === 0 ? 'bg-[var(--mark)]' : undefined}
            style={{ flexGrow: item.value, flexBasis: 0 }}
          />
        ))}
      </div>
      <ul className="mt-2">
        {block.items.map((item, index) => {
          const share = percent.format(item.value / total);
          return (
            <li
              key={item.label}
              className="grid grid-cols-[4.5rem_minmax(0,1fr)] items-baseline gap-x-6 gap-y-1 py-4 rule-b @3xl:grid-cols-[6rem_minmax(0,5fr)_minmax(0,7fr)]"
            >
              <span dir="ltr" className="type-h3 nums-tabular justify-self-start">
                {index === 0 ? <Mark>{share}</Mark> : share}
              </span>
              <span className="type-h4">{item.label}</span>
              {item.text && (
                <span className="type-body-sm @max-3xl:col-start-2">{rich(item.text)}</span>
              )}
            </li>
          );
        })}
      </ul>
    </figure>
  );
}
