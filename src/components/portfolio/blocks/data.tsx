import React from 'react';
import type { StudyBlock } from '@/content/schema';
import MetricBlock, { SourceTag } from '../MetricBlock';
import { longestWord } from '@/utils/title-size';
import { rich } from './rich';

type Of<T extends StudyBlock['type']> = Extract<StudyBlock, { type: T }>;

/** The figures of a study, as large as the longest of them allows. */
export function MetricsBlock({ block }: { block: Of<'metrics'> }) {
  const { items } = block;
  // Three stand in one row. Four do as well where there is room, else two by two.
  const longest = Math.max(...items.map(({ value }) => longestWord(value.replace(/\s/g, '\u00A0'))));
  return (
    <div className="case-figures" data-count={items.length} style={{ '--longest': longest.toFixed(2) } as React.CSSProperties}>
      {items.map((metric) => (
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
      <span className="case-row-name">{struck ? <s>{rich(name)}</s> : rich(name)}</span>
      {code && (
        <span dir="ltr" className="case-row-code">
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
 * Light falls on the rows that decide, and their names take the accent.
 */
export function MatrixBlock({ block }: { block: Of<'matrix'> }) {
  return (
    <figure className="case-matrix">
      <table role="table">
        <caption>{block.caption}</caption>
        <thead role="rowgroup">
          <tr role="row">
            {block.columns.map((column) => (
              <th key={column} scope="col" role="columnheader">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup">
          {block.rows.map((row) => (
            <tr key={row.header} role="row" data-lit={row.marked || undefined}>
              <th scope="row" role="rowheader">
                <RowName text={row.header} struck={row.struck} />
              </th>
              {row.cells.map((cell, index) => (
                <td key={index} role="cell" data-figure={isFigure(cell) || undefined}>
                  <span aria-hidden="true">{block.columns[index + 1]}</span>
                  <span>{rich(cell)}</span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {block.note && <figcaption>{rich(block.note)}</figcaption>}
    </figure>
  );
}

/**
 * Parts of a whole, as one rod in pieces. The order of the list is the order in the rod, so a
 * part is found by position and by its name. The first part is the one the figure is about: it
 * has the accent. The numbers are the list; the rod only shows their proportion.
 */
export function SharesBlock({ block, locale }: { block: Of<'shares'>; locale: string }) {
  const total = block.items.reduce((sum, item) => sum + item.value, 0) || 1;
  const percent = new Intl.NumberFormat(`${locale}-u-nu-latn`, { style: 'percent', maximumFractionDigits: 0 });

  return (
    <figure className="case-shares">
      <figcaption>
        <span className="case-shares-name">{block.label}</span>
        <SourceTag source={block.source} />
      </figcaption>
      <div aria-hidden="true" className="case-rod">
        {block.items.map((item) => (
          <span key={item.label} style={{ flexGrow: item.value }} />
        ))}
      </div>
      <ul data-count={block.items.length}>
        {block.items.map((item) => (
          <li key={item.label}>
            <span dir="ltr" className="case-share">
              {percent.format(item.value / total)}
            </span>
            <span className="case-item-name">{item.label}</span>
            {item.text && <span className="case-small">{rich(item.text)}</span>}
          </li>
        ))}
      </ul>
    </figure>
  );
}
