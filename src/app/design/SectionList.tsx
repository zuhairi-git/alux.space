'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/Icon';
import Input from '@/components/ui/Input';
import Segmented from '@/components/ui/Segmented';
import { groups, pageHref, type DesignEntry } from './sections';

export type Direction = 'ltr' | 'rtl';

const DIRECTIONS: { value: Direction; label: string }[] = [
  { value: 'ltr', label: 'Left to right' },
  { value: 'rtl', label: 'Right to left' },
];

/**
 * The list of sections. It stands on the wall like the path marker on Home: a
 * line, a notch for every group, and a light where you are. The group you are
 * in is open; a search opens every group that has a match.
 */
export default function SectionList({
  id,
  open,
  path,
  onNavigate,
  direction,
  onDirection,
}: {
  id: string;
  /** Narrow screens: the list covers the page. */
  open: boolean;
  path: string;
  onNavigate: () => void;
  direction: Direction;
  onDirection: (direction: Direction) => void;
}) {
  const [query, setQuery] = useState('');
  const words = query.trim().toLowerCase();
  const isHere = (entry: DesignEntry) => path === pageHref(entry);
  const here = groups.find(({ entries }) => entries.some(isHere))?.title ?? groups[0].title;
  // Opening another group lasts until you go to another section.
  const [chosen, setChosen] = useState<{ path: string; title: string | null }>({ path, title: here });
  const unfolded = chosen.path === path ? chosen.title : here;

  const found = groups
    .map(({ title, entries }) => ({
      title,
      entries: words ? entries.filter(({ label, summary }) => `${label} ${summary}`.toLowerCase().includes(words)) : entries,
    }))
    .filter(({ entries }) => entries.length > 0);
  const count = found.reduce((sum, { entries }) => sum + entries.length, 0);

  // A long group can reach past the lower edge of the list.
  const list = useRef<HTMLElement>(null);
  useEffect(() => {
    const box = list.current;
    const link = box?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!box || !link) return;
    const [outer, inner] = [box.getBoundingClientRect(), link.getBoundingClientRect()];
    if (inner.top < outer.top || inner.bottom > outer.bottom) box.scrollTop += inner.top - outer.top - outer.height / 2;
  }, [path, open]);

  return (
    <aside id={id} className="guide-rail" data-open={open || undefined}>
      <Link href="/design" onClick={onNavigate} className="guide-rail__name" aria-current={path === '/design' ? 'page' : undefined}>
        Design system
      </Link>
      <Input
        type="search"
        variant="line"
        aria-label="Search the sections"
        placeholder="Search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        leftIcon={<Icon name="search" size="sm" />}
      />
      <p role="status" className={words ? 'type-ui-meta text-quiet' : 'sr-only'}>
        {words && (count ? `${count} ${count === 1 ? 'section' : 'sections'}` : 'Nothing by that name')}
      </p>
      <nav ref={list} aria-label="Design system" className="guide-list">
        <ul>
          {found.map(({ title, entries }) => {
            const unfold = open || Boolean(words) || unfolded === title;
            const listId = `${id}-${title.toLowerCase().replace(/\s/g, '-')}`;
            return (
              <li key={title} className="guide-group" data-here={title === here || undefined}>
                {open || words ? (
                  <p>{title}</p>
                ) : (
                  <button
                    type="button"
                    aria-expanded={unfold}
                    aria-controls={listId}
                    onClick={() => setChosen({ path, title: unfold ? null : title })}
                  >
                    {title}
                  </button>
                )}
                <ul id={listId} hidden={!unfold}>
                  {entries.map((entry) => (
                    <li key={entry.id}>
                      <Link href={pageHref(entry)} onClick={onNavigate} aria-current={isHere(entry) ? 'page' : undefined}>
                        {entry.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
      </nav>
      <Segmented label="Reading direction" options={DIRECTIONS} value={direction} onChange={onDirection} />
    </aside>
  );
}
