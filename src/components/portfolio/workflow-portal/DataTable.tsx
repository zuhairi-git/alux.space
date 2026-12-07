'use client';

import React from 'react';
import { Button, Icon, Select } from '@/design-system';
import { Checkbox, SortButton } from './controls';
import { cx, SkeletonRows } from './parts';
import type { Selection, SortDir, SortState } from './hooks';

/**
 * DataTable — one definition, two arrangements.
 *
 * From the medium tier up it is a real table: sortable headers with
 * `aria-sort`, a select-all box, and a row header that opens the detail
 * drawer. Lower-priority columns appear as the table's own width allows
 * (container queries, so the rail and the docked Copilot are accounted for),
 * and it scrolls sideways inside its own region if it still does not fit,
 * never the page. On compact the same rows become cards, with sorting
 * moved to a "Sort by" field above the list (see SortSelect).
 */

export interface Column<T> {
  key: string;
  header: string;
  sortable?: boolean;
  numeric?: boolean;
  /** Width or visibility classes for the column's cells, e.g. `hidden @[50rem]:table-cell`. */
  className?: string;
  cell: (row: T) => React.ReactNode;
}

interface DataTableProps<T> {
  /** Names the table for assistive technology, e.g. "Workspaces". */
  caption: string;
  columns: Column<T>[];
  rows: T[];
  getId: (row: T) => string;
  /** The row's name: the row header, and the label on its checkbox. */
  getName: (row: T) => string;
  /** What sits beside the name in the row header (an icon tile, an avatar). */
  leading?: (row: T) => React.ReactNode;
  /** A second line under the name. */
  secondary?: (row: T) => React.ReactNode;
  nameHeader: string;
  nameSortKey?: string;
  sort: SortState;
  onSort: (key: string) => void;
  selection: Selection;
  onOpen: (row: T) => void;
  /** The body of the compact card, under the name. */
  card: (row: T) => React.ReactNode;
  loading?: boolean;
  empty: React.ReactNode;
  /**
   * For long names (prompts): width classes for the name column, which then
   * truncates to one line in the table and runs to two lines on the card.
   * Short names are left whole and set the column's width themselves.
   */
  longName?: string;
}

const ariaSort = (sort: SortState, key: string) =>
  sort.key === key ? (sort.dir === 'asc' ? 'ascending' : 'descending') : 'none';

export function DataTable<T>({
  caption,
  columns,
  rows,
  getId,
  getName,
  leading,
  secondary,
  nameHeader,
  nameSortKey,
  sort,
  onSort,
  selection,
  onOpen,
  card,
  loading = false,
  empty,
  longName,
}: DataTableProps<T>) {
  if (loading) {
    return (
      <div className="surface-panel rounded-2xl">
        <SkeletonRows rows={5} label={`Loading ${caption.toLowerCase()}`} />
      </div>
    );
  }
  if (rows.length === 0) return <div className="surface-panel rounded-2xl">{empty}</div>;

  const allState = selection.state === 'all' ? true : selection.state === 'some' ? 'mixed' : false;

  // A click anywhere on a row opens it, as a pointer convenience; the row
  // header button is the keyboard and screen-reader path. Focus is parked on
  // that button first so it is where focus returns when the drawer closes.
  const openFromRow = (event: React.MouseEvent<HTMLElement>, row: T) => {
    if ((event.target as HTMLElement).closest('button, a, input, [role="checkbox"]')) return;
    event.currentTarget.querySelector<HTMLElement>('[data-row-open]')?.focus({ preventScroll: true });
    onOpen(row);
  };

  return (
    <>
      <div
        role="region"
        aria-label={`${caption} table`}
        tabIndex={0}
        className="surface-panel @container hidden overflow-x-auto rounded-2xl sm:block"
      >
        <table className="w-full border-collapse">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr className="border-b border-[var(--border-strong)] text-left rtl:text-right">
              <th scope="col" className="w-12 py-1.5 ps-2">
                <Checkbox checked={allState} onChange={selection.toggleAll} label={`Select all ${caption.toLowerCase()}`} />
              </th>
              <th scope="col" aria-sort={nameSortKey ? ariaSort(sort, nameSortKey) : undefined} className="px-3 py-1.5">
                {nameSortKey ? (
                  <SortButton label={nameHeader} active={sort.key === nameSortKey} dir={sort.dir} onClick={() => onSort(nameSortKey)} />
                ) : (
                  <span className="type-ui-label text-[var(--muted-foreground)]">{nameHeader}</span>
                )}
              </th>
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  aria-sort={column.sortable ? ariaSort(sort, column.key) : undefined}
                  className={cx('whitespace-nowrap px-3 py-1.5', column.numeric && 'lanes-num', column.className)}
                >
                  {column.sortable ? (
                    <SortButton
                      label={column.header}
                      active={sort.key === column.key}
                      dir={sort.dir}
                      numeric={column.numeric}
                      onClick={() => onSort(column.key)}
                    />
                  ) : (
                    <span className="type-ui-label text-[var(--muted-foreground)]">{column.header}</span>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const id = getId(row);
              const name = getName(row);
              const picked = selection.has(id);
              return (
                <tr
                  key={id}
                  data-selected={picked || undefined}
                  onClick={(event) => openFromRow(event, row)}
                  className={cx(
                    'cursor-pointer border-b border-[var(--border-subtle)] transition-colors duration-150 last:border-b-0',
                    picked ? 'bg-[var(--lanes-tint)]' : 'hover:bg-[var(--lanes-hover)]'
                  )}
                >
                  <td className="py-1.5 ps-2">
                    <Checkbox checked={picked} onChange={() => selection.toggle(id)} label={`Select ${name}`} />
                  </td>
                  <th scope="row" className="px-3 py-2 text-left font-normal rtl:text-right">
                    <span className={cx('flex items-center gap-3', longName)}>
                      {leading?.(row)}
                      <span className="flex min-w-0 flex-col items-start">
                        <Button
                          type="button"
                          variant="tertiary"
                          size="sm"
                          data-row-open
                          aria-haspopup="dialog"
                          onClick={() => onOpen(row)}
                          className={cx(
                            '-mx-2 h-auto! min-h-8 justify-start! rounded-lg! px-2! py-1 text-[var(--foreground)]! font-semibold!',
                            longName && 'max-w-[calc(100%+1rem)]'
                          )}
                        >
                          <span className={longName ? 'truncate' : 'whitespace-nowrap'}>{name}</span>
                        </Button>
                        {secondary && (
                          <span className={cx('type-ui-meta text-[var(--muted-foreground)]', longName ? 'max-w-full truncate' : 'whitespace-nowrap')}>
                            {secondary(row)}
                          </span>
                        )}
                      </span>
                    </span>
                  </th>
                  {columns.map((column) => (
                    <td
                      key={column.key}
                      className={cx('whitespace-nowrap px-3 py-2 type-ui-body text-[var(--foreground)]', column.numeric && 'lanes-num', column.className)}
                    >
                      {column.cell(row)}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col gap-3 sm:hidden">
        <div className="flex items-center gap-1">
          <Checkbox checked={allState} onChange={selection.toggleAll} label={`Select all ${caption.toLowerCase()}`} />
          <span aria-hidden="true" className="type-ui-label text-[var(--muted-foreground)]">
            Select all
          </span>
        </div>
        <ul aria-label={caption} className="flex flex-col gap-3">
          {rows.map((row) => {
            const id = getId(row);
            const name = getName(row);
            const picked = selection.has(id);
            return (
              <li
                key={id}
                data-selected={picked || undefined}
                className={cx(
                  'surface-panel rounded-2xl transition-colors duration-150',
                  picked && 'border-[var(--project-accent)]! bg-[var(--lanes-tint)]!'
                )}
              >
                <div className="flex items-start gap-1 p-2 pb-0">
                  <Checkbox checked={picked} onChange={() => selection.toggle(id)} label={`Select ${name}`} />
                  <Button
                    type="button"
                    variant="tertiary"
                    size="sm"
                    data-row-open
                    aria-haspopup="dialog"
                    onClick={() => onOpen(row)}
                    className="h-auto! min-h-11 min-w-0 flex-1 justify-start! gap-3! rounded-xl! px-2! py-1.5 text-left text-[var(--foreground)]! rtl:text-right"
                  >
                    {leading?.(row)}
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className={cx('type-ui-body font-semibold', longName ? 'line-clamp-2 whitespace-normal' : 'truncate')}>{name}</span>
                      {secondary && (
                        <span className="truncate type-ui-meta text-[var(--muted-foreground)]">{secondary(row)}</span>
                      )}
                    </span>
                    <Icon name="chevron_right" size="sm" className="rtl-mirror text-[var(--muted-foreground)]" />
                  </Button>
                </div>
                <div className="px-4 pb-4 pt-2">{card(row)}</div>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}

/** The selection bar: how many rows are picked, and what can be done to them. */
export function BulkBar({
  count,
  noun,
  onClear,
  children,
}: {
  count: number;
  noun: string;
  onClear: () => void;
  children: React.ReactNode;
}) {
  if (count === 0) return null;
  return (
    <div
      role="region"
      aria-label="Bulk actions"
      className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-2xl border border-[var(--project-accent)] bg-[var(--lanes-tint)] px-3 py-2 sm:px-4"
    >
      <p role="status" className="me-auto type-ui-body font-medium text-[var(--foreground)]">
        {count} {noun} selected
      </p>
      {children}
      <Button type="button" variant="tertiary" size="sm" onClick={onClear}>
        Clear selection
      </Button>
    </div>
  );
}

/** Sorting for the compact card list, where there are no column headers. */
export function SortSelect({
  options,
  sort,
  onChange,
}: {
  options: { key: string; label: string }[];
  sort: SortState;
  onChange: (sort: SortState) => void;
}) {
  const choices = options.flatMap((option) => [
    { value: `${option.key}:asc`, label: `${option.label}, ascending` },
    { value: `${option.key}:desc`, label: `${option.label}, descending` },
  ]);
  return (
    <Select
      label="Sort by"
      className="w-full sm:hidden"
      options={choices}
      value={`${sort.key}:${sort.dir}`}
      onChange={(value) => {
        const [key, dir] = value.split(':');
        onChange({ key, dir: dir as SortDir });
      }}
    />
  );
}
