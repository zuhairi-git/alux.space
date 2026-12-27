'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Navigation from '@/components/Navigation';
import SectionList, { type Direction } from './SectionList';
import { PageDirection } from './shared/page-direction';
import './design.css';

const LIST_ID = 'design-sections';

/**
 * What every page under /design has: the site's own header, and the list of
 * sections beside the page. On narrow screens the list covers the page, behind
 * "Sections".
 */
export default function DesignShell({ children }: { children: React.ReactNode }) {
  const path = usePathname().replace(/\/$/, '');
  // The list belongs to the page it was opened on, so it is gone once the next one is there.
  const [openedAt, setOpenedAt] = useState<string | null>(null);
  const open = openedAt === path;
  const [direction, setDirection] = useState<Direction>('ltr');
  const toggle = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setOpenedAt(null);
    toggle.current?.focus();
  }, []);

  // The whole document turns, so the header turns with it.
  useEffect(() => {
    document.documentElement.dir = direction;
    return () => {
      document.documentElement.dir = 'ltr';
    };
  }, [direction]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };
    // From this width up the list is part of the page and nothing is open or closed.
    const wide = window.matchMedia('(min-width: 1024px)');
    const onWiden = () => setOpenedAt(null);
    document.addEventListener('keydown', onKeyDown);
    wide.addEventListener('change', onWiden);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      wide.removeEventListener('change', onWiden);
    };
  }, [open, close]);

  return (
    <>
      <Navigation />
      <div className="guide">
        <div className="guide-bar">
          {/* A label, not a heading: every page here has its own h1. */}
          <Link href="/design">Design system</Link>
          <button
            ref={toggle}
            type="button"
            aria-expanded={open}
            aria-controls={LIST_ID}
            onClick={() => (open ? close() : setOpenedAt(path))}
          >
            {open ? 'Close' : 'Sections'}
          </button>
        </div>
        <SectionList id={LIST_ID} open={open} path={path} onNavigate={close} direction={direction} onDirection={setDirection} />
        <main id="main-content" tabIndex={-1} inert={open} className="guide-page">
          <PageDirection.Provider value={direction}>{children}</PageDirection.Provider>
        </main>
      </div>
    </>
  );
}
