'use client';

import React, { useEffect, useId, useRef, useState, useSyncExternalStore } from 'react';
import { flushSync } from 'react-dom';
import Mark from '@/components/ui/Mark';
import { longestWord } from '@/utils/title-size';
import { fold, splitMatch } from './find';

const GROUPS = ['flagship', 'strategy', 'games'] as const;
export type IndexGroup = (typeof GROUPS)[number];
type Filter = 'all' | IndexGroup;

export interface IndexRow {
  slug: string;
  group: IndexGroup;
  title: string;
  kind: string;
  /** The title and the kind are in English, on a page in another language. */
  untranslated: boolean;
  /** Where it runs, and what can be done with it. */
  facts: string[];
  /** The words Find looks in, already folded. */
  search: string;
  /** A strip of picture for the closed row. */
  slit?: React.ReactNode;
  panel: React.ReactNode;
}

interface WorkIndexListProps {
  rows: IndexRow[];
  words: {
    groups: Record<Filter, string>;
    filters: string;
    find: string;
    findHint: string;
    empty: string;
    viewAll: string;
  };
  /** Keep the filter and the search in the address, so a view can be shared. */
  syncAddress: boolean;
}

/** Links from before the two middle groups became one still work. */
const readFilter = (value: string | null): Filter =>
  value === 'ai-ux' ? 'strategy' : (GROUPS.find((group) => group === value) ?? 'all');

const noopSubscribe = () => () => {};

/** The letters that were typed, under the highlighter. */
function Found({ text, query }: { text: string; query: string }) {
  const parts = splitMatch(text, query);
  if (!parts) return text;
  return (
    <>
      {parts[0]}
      {/* No side bearing: it would pull the letters of an Arabic word apart. */}
      <Mark className="mx-0 px-0">{parts[1]}</Mark>
      {parts[2]}
    </>
  );
}

/**
 * Filters, finds and opens the rows of the index. Each row is a <details>, so
 * without this script the page is the whole list, every row opens, and the
 * browser keeps one open at a time.
 */
export default function WorkIndexList({ rows, words, syncAddress }: WorkIndexListProps) {
  const [filter, setFilter] = useState<Filter>('all');
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState<string | null>(rows[0]?.slug ?? null);
  const [restored, setRestored] = useState(false);
  // aria-expanded only where this script keeps it true to the row.
  const running = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const findId = useId();
  const filtersRef = useRef<HTMLDivElement>(null);

  const firstOf = (group: Filter) => rows.find((row) => group === 'all' || row.group === group)?.slug ?? null;

  useEffect(() => {
    if (!syncAddress) return;
    const params = new URLSearchParams(window.location.search);
    const group = readFilter(params.get('tier'));
    const typed = params.get('q') ?? '';
    if (group !== 'all') setFilter(group);
    if (group !== 'all' || typed) {
      setOpen(typed ? null : (rows.find((row) => row.group === group)?.slug ?? null));
      setQuery(typed);
    }
    setRestored(true);
  }, [syncAddress, rows]);

  useEffect(() => {
    if (!restored) return;
    const params = new URLSearchParams(window.location.search);
    if (filter === 'all') params.delete('tier');
    else params.set('tier', filter);
    if (query.trim()) params.set('q', query.trim());
    else params.delete('q');
    const search = params.toString();
    window.history.replaceState(
      window.history.state,
      '',
      `${window.location.pathname}${search ? `?${search}` : ''}${window.location.hash}`
    );
  }, [restored, filter, query]);

  const typed = fold(query.trim());
  const shown = rows.filter((row) => (filter === 'all' || row.group === filter) && row.search.includes(typed));

  /** Opens or closes a row and keeps it where it was, whatever closed above it. */
  const toggle = (event: React.MouseEvent<HTMLElement>, slug: string) => {
    event.preventDefault();
    const row = event.currentTarget;
    const before = row.getBoundingClientRect().top;
    flushSync(() => setOpen((current) => (current === slug ? null : slug)));
    const moved = row.getBoundingClientRect().top - before;
    if (Math.abs(moved) > 1) window.scrollBy({ top: moved, behavior: 'instant' });
  };

  const pick = (group: Filter) => {
    setFilter(group);
    setOpen(firstOf(group));
  };

  return (
    <div className="index">
      <div className="index-tools flex flex-wrap items-end justify-between gap-x-10 gap-y-4 px-page pb-6">
        <div ref={filtersRef} role="group" aria-label={words.filters} className="index-filters flex flex-wrap">
          {(['all', ...GROUPS] as const).map((group) => (
            // eslint-disable-next-line design-system/no-raw-html-elements -- a plain word, marked while it is chosen
            <button
              key={group}
              type="button"
              aria-pressed={filter === group}
              onClick={() => pick(group)}
              className="min-h-11 cursor-pointer aria-pressed:font-semibold"
            >
              <span className="mark-sweep">
                {words.groups[group]} {group === 'all' ? rows.length : rows.filter((row) => row.group === group).length}
              </span>
            </button>
          ))}
        </div>
        <div className="index-find">
          <label htmlFor={findId} className="type-body font-semibold">
            {words.find}
          </label>
          {/* eslint-disable-next-line design-system/no-raw-html-elements -- a ruled line, drawn by .index-find */}
          <input
            id={findId}
            type="search"
            value={query}
            placeholder={words.findHint}
            autoComplete="off"
            onChange={(event) => {
              setQuery(event.target.value);
              setOpen(null);
            }}
            className="type-body"
          />
        </div>
      </div>

      <ul className="rule-b">
        {shown.map((row, index) => (
          <li key={row.slug} className={row.group === shown[index - 1]?.group ? 'rule-t' : 'rule-t-strong'}>
            <details
              name="works"
              open={open === row.slug}
              // The browser opens a row by itself for "find in page" and for links into it.
              onToggle={(event) => {
                if (event.currentTarget.open) setOpen(row.slug);
              }}
            >
              <summary
                aria-expanded={running ? open === row.slug : undefined}
                onClick={(event) => toggle(event, row.slug)}
                className={`index-grid index-row mark-fill ${row.slit ? '' : 'index-row--plain'} ${
                  row.title.split(/\s/).some((word) => word.length > 13) ? 'index-row--long' : ''
                }`}
              >
                <h2
                  className="index-name type-h2"
                  style={{ '--longest': longestWord(row.title).toFixed(2) } as React.CSSProperties}
                >
                  <span className="mark-sweep" lang={row.untranslated ? 'en' : undefined}>
                    <Found text={row.title} query={typed} />
                  </span>
                </h2>
                {row.slit && (
                  <span aria-hidden="true" className="index-slit">
                    {row.slit}
                  </span>
                )}
                <span className="index-kind" lang={row.untranslated ? 'en' : undefined}>
                  <Found text={row.kind} query={typed} />
                </span>
                <span className="index-facts">
                  {row.facts.map((fact) => (
                    <span key={fact} className="block">
                      {fact}
                    </span>
                  ))}
                </span>
                <svg viewBox="0 0 26 26" aria-hidden="true" className="index-sign">
                  <path d="M2 13h22" />
                  <path d="M13 2v22" className="index-sign__plus" />
                </svg>
              </summary>
              {row.panel}
            </details>
          </li>
        ))}
      </ul>

      <div role="status" className={shown.length ? 'sr-only' : 'px-page py-10'}>
        {typed && shown.length > 0 && `${words.groups[filter]}: ${shown.length}`}
        {shown.length === 0 && (
          <>
            <p className="type-lead">{words.empty}</p>
            {/* eslint-disable-next-line design-system/no-raw-html-elements -- reads as a link in the sentence */}
            <button
              type="button"
              onClick={() => {
                setQuery('');
                pick('all');
                // This button goes; the keyboard stays on the filters.
                filtersRef.current?.querySelector('button')?.focus();
              }}
              className="link mt-3 min-h-11 cursor-pointer type-lead"
            >
              {words.viewAll}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
