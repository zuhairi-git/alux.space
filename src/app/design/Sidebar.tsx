'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import ThemeSwitch from '@/components/ThemeSwitch';
import Icon from '@/components/ui/Icon';
import Input from '@/components/ui/Input';
import { designGroups, pageHref, type DesignEntry } from './registry';

type Direction = 'ltr' | 'rtl';

const FOCUS = 'focus-visible:outline-2 focus-visible:outline-[var(--primary)]';

/** Tells whether an entry is the page being shown. */
function useIsCurrent() {
  const path = usePathname().replace(/\/$/, '');
  const section = useSearchParams().get('s');
  return (entry: DesignEntry) =>
    path.endsWith('/design') ? section === entry.id && Boolean(entry.Body) : Boolean(entry.href && path.endsWith(entry.href));
}

function SidebarHeader({
  onNavigate,
  previewDir,
  onPreviewDirChange,
}: {
  onNavigate: () => void;
  previewDir: Direction;
  onPreviewDirChange: (dir: Direction) => void;
}) {
  return (
    <div className="hidden lg:block shrink-0 px-5 pt-6 pb-3">
      <Link href="/design" className={`block rounded-md ${FOCUS}`} onClick={onNavigate}>
        <span className="editorial-kicker">ALUX FOUNDATIONS 2.0</span>
        <p className="type-ui-title font-heading font-bold mt-0.5">Design System Studio</p>
        <p className="type-ui-meta text-muted-foreground mt-1">Paper · Obsidian · Cosmic · RTL</p>
      </Link>
      <div className="mt-3 flex items-center gap-1.5">
        <button
          type="button"
          aria-label={`Page direction: ${previewDir === 'ltr' ? 'left to right' : 'right to left'}`}
          onClick={() => onPreviewDirChange(previewDir === 'ltr' ? 'rtl' : 'ltr')}
          className={`font-mono-tabular type-ui-meta px-2.5 py-1 rounded-lg bg-foreground/[0.06] border border-[var(--card-border)] hover:border-primary/50 transition-colors cursor-pointer ${FOCUS}`}
        >
          Dir: {previewDir.toUpperCase()}
        </button>
        <Link
          href="/en/portfolio/axiom"
          className={`type-ui-meta px-2.5 py-1 rounded-lg bg-primary/10 text-primary font-semibold hover:bg-primary/20 transition-colors ${FOCUS}`}
        >
          Axiom Study →
        </Link>
      </div>
    </div>
  );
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
      <p role="status" className={query ? 'type-ui-meta text-muted-foreground px-4 pb-2' : 'sr-only'}>
        {query && `${matches} result${matches === 1 ? '' : 's'}`}
      </p>
      <nav
        ref={nav}
        id="navigation"
        aria-label="Design system"
        className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-3 py-1 space-y-5"
      >
        {groups.map((group) => (
          <div key={group.title}>
            <p className="px-2 type-ui-meta font-semibold uppercase tracking-wider text-muted-foreground">{group.title}</p>
            <ul className="mt-1.5 space-y-0.5">
              {group.entries.map((entry) => {
                const current = isCurrent(entry);
                return (
                  <li key={entry.id}>
                    <Link
                      href={pageHref(entry)}
                      onClick={onNavigate}
                      aria-current={current ? 'page' : undefined}
                      className={`flex items-center gap-2.5 px-2.5 py-1.5 max-lg:min-h-11 rounded-lg type-ui-body transition-colors focus-visible:-outline-offset-2 ${FOCUS} ${
                        current
                          ? 'bg-primary/10 text-primary font-medium'
                          : 'text-muted-foreground hover:text-foreground hover:bg-foreground/8'
                      }`}
                    >
                      <Icon name={entry.icon} size="md" />
                      {entry.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </>
  );
}

/**
 * The section list. From 1024px up it stands beside the page; below that it is
 * a drawer, and `invisible` keeps a closed drawer out of the tab order.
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
      className={`absolute inset-y-0 start-0 z-30 w-64 flex flex-col border-e border-[var(--card-border)] bg-[var(--background)] transition-[translate,visibility] duration-200 ease-out motion-reduce:transition-none lg:relative lg:z-auto lg:shrink-0 lg:visible lg:translate-x-0! ${
        open ? '' : 'invisible -translate-x-full rtl:translate-x-full'
      }`}
    >
      <SidebarHeader onNavigate={onNavigate} previewDir={previewDir} onPreviewDirChange={onPreviewDirChange} />

      <Input
        type="search"
        aria-label="Search design system sections"
        placeholder="Search components…"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        leftIcon={<Icon name="search" size="sm" />}
        className="shrink-0 px-3 pb-3 max-lg:pt-3"
      />

      <SidebarNav query={query.trim().toLowerCase()} onNavigate={onNavigate} />

      {/* No id="footer" here: it switches on ScrollState, which follows the window, and this page scrolls inside <main>. */}
      <div className="shrink-0 px-4 py-4 border-t border-[var(--card-border)]">
        <div className="flex items-center justify-between px-2.5">
          <Link
            href="/"
            aria-label="Back to site"
            className={`grid place-items-center size-9 max-lg:size-11 rounded-lg text-muted-foreground hover:text-foreground hover:bg-foreground/8 transition-colors ${FOCUS}`}
          >
            <Icon name="home" size="md" />
          </Link>
          <ThemeSwitch />
        </div>
        <p className="type-ui-meta text-muted-foreground px-2.5 mt-3">
          Tokens in <code>design-system/tokens.css</code>
        </p>
      </div>
    </aside>
  );
}
