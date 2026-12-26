'use client';

import React, { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import Input from '@/components/ui/Input';
import Segmented from '@/components/ui/Segmented';
import Opening from '@/design-system/space/Opening';
import { fold } from './find';
import type { Hanging } from './hang';
import Wall from './Wall';
import WorkList from './WorkList';

const GROUPS = ['flagship', 'strategy', 'games'] as const;
export type Group = (typeof GROUPS)[number];
type Filter = 'all' | Group;
type View = 'pictures' | 'list';

export interface Work extends Hanging {
  slug: string;
  group: Group;
  /** One of the four that hang first. */
  featured: boolean;
  href: string;
  title: string;
  /** What it is, in one line. */
  line: string;
  kind: string;
  /** Only where the study says when it was made. */
  year?: string;
  /** The title and the kind are in English, on a page in another language. */
  untranslated: boolean;
  /** The words Find looks in, already folded. */
  search: string;
  picture: React.ReactNode;
  /** What the opened label says. */
  label: React.ReactNode;
}

export interface GalleryCopy {
  view: string;
  pictures: string;
  list: string;
  more: string;
  featured: string;
  groups: Record<Filter, string>;
  filters: string;
  find: string;
  findHint: string;
  empty: string;
  viewAll: string;
}

/** A stretch of wall: works that hang together, under a title or without one. */
export interface Stretch {
  id: string;
  title: string;
  /** The title is there for those who listen; the eye doesn't need it. */
  quiet?: boolean;
  works: Work[];
}

/** Links from before the two middle groups became one still work. */
const readFilter = (value: string | null): Filter => (value === 'ai-ux' ? 'strategy' : (GROUPS.find((group) => group === value) ?? 'all'));

/**
 * Finds, hangs and opens the works. Without this script the page is the whole
 * wall, and every label opens: it is a <details>.
 *
 * What you chose is in the address, so it can be shared: ?tier, ?q, ?view=list
 * and, for an open label, #name-of-the-work.
 */
export default function Gallery({ works, words }: { works: Work[]; words: GalleryCopy }) {
  const [filter, setFilter] = useState<Filter>('all');
  const [query, setQuery] = useState('');
  const [view, setView] = useState<View>('pictures');
  const [open, setOpen] = useState<string | null>(null);
  const [restored, setRestored] = useState(false);
  const filters = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setFilter(readFilter(params.get('tier')));
    setQuery(params.get('q') ?? '');
    if (params.get('view') === 'list') setView('list');

    const goTo = () => {
      const slug = decodeURIComponent(window.location.hash.slice(1));
      if (!works.some((work) => work.slug === slug)) return;
      flushSync(() => {
        setView('pictures');
        setOpen(slug);
      });
      if (!document.getElementById(slug)) flushSync(() => (setFilter('all'), setQuery('')));
      document.getElementById(slug)?.scrollIntoView();
    };
    const wake = window.setTimeout(goTo);
    setRestored(true);
    window.addEventListener('hashchange', goTo);
    return () => {
      window.clearTimeout(wake);
      window.removeEventListener('hashchange', goTo);
    };
  }, [works]);

  useEffect(() => {
    if (!restored) return;
    const url = new URL(window.location.href);
    const set = (name: string, value: string) => (value ? url.searchParams.set(name, value) : url.searchParams.delete(name));
    set('tier', filter === 'all' ? '' : filter);
    set('q', query.trim());
    set('view', view === 'list' ? view : '');
    window.history.replaceState(window.history.state, '', `${url.pathname}${url.search}${url.hash}`);
  }, [restored, filter, query, view]);

  /** Opens or closes a label and keeps it where it was, whatever closed above it. */
  const toggle = (event: React.MouseEvent<HTMLElement>, slug: string) => {
    event.preventDefault();
    const label = event.currentTarget;
    const before = label.getBoundingClientRect().top;
    const next = open === slug ? null : slug;
    flushSync(() => setOpen(next));
    const moved = label.getBoundingClientRect().top - before;
    if (Math.abs(moved) > 1) window.scrollBy({ top: moved, behavior: 'instant' });
    const { pathname, search } = window.location;
    window.history.replaceState(window.history.state, '', `${pathname}${search}${next ? `#${next}` : ''}`);
  };

  const typed = fold(query.trim());
  const inGroup = filter === 'all' ? works : works.filter(({ group }) => group === filter);
  const shown = inGroup.filter(({ search }) => search.includes(typed));

  const whole: Stretch[] = [
    { id: 'featured', title: words.featured, quiet: true, works: shown.filter(({ featured }) => featured) },
    ...GROUPS.map((group) => ({ id: group, title: words.groups[group], works: shown.filter((work) => work.group === group && (view === 'list' || !work.featured)) })),
  ];
  const stretches: Stretch[] = typed
    ? [{ id: 'found', title: words.groups[filter], quiet: true, works: shown }]
    : filter === 'all'
      ? whole.filter(({ id }) => view === 'pictures' || id !== 'featured')
      : [{ id: filter, title: words.groups[filter], works: shown }];

  return (
    <div className="gallery">
      <div className="gallery-tools">
        <div ref={filters} className="gallery-filters">
          <Segmented
            label={words.filters}
            size="lg"
            value={filter}
            onChange={setFilter}
            options={(['all', ...GROUPS] as const).map((group) => ({
              value: group,
              label: `${words.groups[group]} ${group === 'all' ? works.length : works.filter((work) => work.group === group).length}`,
            }))}
          />
        </div>
        <Input
          type="search"
          variant="line"
          aria-label={words.find}
          placeholder={`${words.find}: ${words.findHint}`}
          autoComplete="off"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(null);
          }}
          className="gallery-find"
        />
        <Segmented
          label={words.view}
          size="lg"
          value={view}
          onChange={setView}
          options={[
            { value: 'pictures', label: words.pictures },
            { value: 'list', label: words.list },
          ]}
        />
      </div>

      {shown.length > 0 &&
        (view === 'list' ? (
          <WorkList stretches={stretches} query={typed} />
        ) : (
          stretches.map((stretch) => (
            <React.Fragment key={stretch.id}>
              {stretch.id === 'games' && filter === 'all' && (
                <div className="gallery-rest">
                  <Opening />
                </div>
              )}
              {stretch.works.length > 0 && <Wall stretch={stretch} words={words} query={typed} open={open} setOpen={setOpen} toggle={toggle} />}
            </React.Fragment>
          ))
        ))}

      <div role="status" className={shown.length ? 'sr-only' : 'gallery-empty'}>
        {typed && shown.length > 0 && `${words.groups[filter]}: ${shown.length}`}
        {shown.length === 0 && (
          <>
            <p className="type-h2">{words.empty}</p>
            {/* eslint-disable-next-line design-system/no-raw-html-elements -- reads as a link in the sentence */}
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setFilter('all');
                // This button goes; the keyboard stays on the filters.
                filters.current?.querySelector('button')?.focus();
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
