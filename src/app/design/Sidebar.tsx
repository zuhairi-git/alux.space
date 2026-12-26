'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import ThemeSwitch from '@/components/ThemeSwitch';
import Icon from '@/components/ui/Icon';
import Input from '@/components/ui/Input';
import Segmented from '@/components/ui/Segmented';
import { designGroups, pageHref, type DesignEntry } from './registry';

type Direction = 'ltr' | 'rtl';

/** Tells whether an entry is the page being shown. */
function useIsCurrent() {
  const path = usePathname().replace(/\/$/, '');
  const section = useSearchParams().get('s');
  return (entry: DesignEntry) =>
    path.endsWith('/design') ? section === entry.id && Boolean(entry.Body) : Boolean(entry.href && path.endsWith(entry.href));
}

function SidebarNav({ query, onNavigate }: { query: string; onNavigate: () => void }) {
  const isCurrent = useIsCurrent();
  const groups = designGroups
    .map((group) => ({ ...group, entries: group.entries.filter((entry) => entry.label.toLowerCase().includes(query)) }))
    .filter((group) => group.entries.length > 0);
  const matches = groups.reduce((sum, group) => sum + group.entries.length, 0);

  const nav = useRef<HTMLElement>(null);
  const section = useSearchParams().get('s');
  useEffect(() => {
    const list = nav.current;
    const link = list?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!list || !link) return;
    const top = link.offsetTop - list.offsetTop;
    const visible = top >= list.scrollTop && top + link.offsetHeight <= list.scrollTop + list.clientHeight;
    if (!visible) list.scrollTop = top - list.clientHeight / 2;
  }, [section]);

  return (
    <>
      <p role="status" className={query ? 'type-ui-body px-page pb-2 lg:px-6' : 'sr-only'}>
        {query && `${matches} result${matches === 1 ? '' : 's'}`}
      </p>
      <nav
        ref={nav}
        id="navigation"
        aria-label="Design system"
        className="px-page min-h-0 flex-1 space-y-6 overflow-y-auto overscroll-contain py-2 lg:px-6"
      >
        {groups.map((group) => (
          <div key={group.title}>
            <p className="type-ui-body rule-t pt-2 pb-1 font-semibold">{group.title}</p>
            <ul>
              {group.entries.map((entry) => (
                <li key={entry.id}>
                  <Link
                    href={pageHref(entry)}
                    onClick={onNavigate}
                    aria-current={isCurrent(entry) ? 'page' : undefined}
                    className="type-ui-body flex items-center py-1 focus-visible:-outline-offset-2 max-lg:min-h-11"
                  >
                    <span className="mark-sweep">{entry.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </>
  );
}

/**
 * The section list. From 1024px up it stands beside the page; below that it
 * covers the page while it is open, and `hidden` keeps it out of the tab order
 * while it is closed.
 */
export default function Sidebar({
  id,
  open,
  onNavigate,
  previewDir,
  onPreviewDirChange,
}: {
  id: string;
  open: boolean;
  onNavigate: () => void;
  previewDir: Direction;
  onPreviewDirChange: (dir: Direction) => void;
}) {
  const [query, setQuery] = useState('');

  return (
    <aside
      id={id}
      className={`inset-0 z-30 flex-col bg-background max-lg:absolute lg:flex lg:w-72 lg:shrink-0 lg:border-e lg:border-foreground ${
        open ? 'flex' : 'hidden'
      }`}
    >
      <div className="hidden shrink-0 px-6 pt-8 pb-5 lg:block">
        <Link href="/design" onClick={onNavigate} className="type-ui-title">
          <span className="mark-sweep">ALUX design system</span>
        </Link>
      </div>

      <Input
        type="search"
        aria-label="Search design system sections"
        placeholder="Search sections"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        leftIcon={<Icon name="search" size="sm" />}
        className="px-page shrink-0 pb-4 max-lg:pt-4 lg:px-6"
      />

      <SidebarNav query={query.trim().toLowerCase()} onNavigate={onNavigate} />

      {/* No id="footer" here: it switches on ScrollState, which follows the window, and this page scrolls inside <main>. */}
      <div className="px-page rule-t shrink-0 pt-2 pb-4 lg:px-6">
        <Segmented
          label="Page direction"
          options={[
            { value: 'ltr', label: 'Left to right' },
            { value: 'rtl', label: 'Right to left' },
          ]}
          value={previewDir}
          onChange={onPreviewDirChange}
        />
        <p className="type-ui-body flex flex-wrap gap-x-5">
          <Link href="/" className="inline-flex min-h-11 items-center">
            <span className="link">Back to site</span>
          </Link>
          <Link href="/en/portfolio/axiom" className="inline-flex min-h-11 items-center">
            <span className="link">Axiom study</span>
          </Link>
        </p>
        <ThemeSwitch />
      </div>
    </aside>
  );
}
