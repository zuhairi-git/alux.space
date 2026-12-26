'use client';

import React, { Suspense, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import Button from '@/components/ui/Button';
import Sidebar from './Sidebar';

const SIDEBAR_ID = 'design-sidebar';

function DesignFrame({ children }: { children: React.ReactNode }) {
  const address = `${usePathname()}?${useSearchParams().get('s') ?? ''}`;
  const [menuOpen, setMenuOpen] = useState(false);
  const [previewDir, setPreviewDir] = useState<'ltr' | 'rtl'>('ltr');
  const menuButton = useRef<HTMLButtonElement>(null);
  const main = useRef<HTMLElement>(null);
  const shownAddress = useRef(address);

  const closeMenu = () => {
    if (!menuOpen) return;
    setMenuOpen(false);
    menuButton.current?.focus();
  };

  // The page is drawn after the browser has looked for the #anchor in the address.
  useEffect(() => {
    if (window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
  }, []);

  // The page scrolls inside <main>, so the router does not return it to the top.
  useEffect(() => {
    if (shownAddress.current === address) return;
    shownAddress.current = address;
    main.current?.scrollTo({ top: 0, behavior: 'instant' });
  }, [address]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      menuButton.current?.focus();
    };
    // From this width up the sidebar is part of the page and there is no menu.
    const wide = window.matchMedia('(min-width: 1024px)');
    const onWiden = () => setMenuOpen(false);
    document.addEventListener('keydown', onKeyDown);
    wide.addEventListener('change', onWiden);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      wide.removeEventListener('change', onWiden);
    };
  }, [menuOpen]);

  return (
    <div className="flex h-dvh flex-col">
      <header className="px-page rule-b flex shrink-0 items-center justify-between gap-4 py-1 lg:hidden">
        {/* A label, not a heading: each design page has its own h1. */}
        <Link href="/design" onClick={closeMenu} className="type-ui-heading inline-flex min-h-11 items-center">
          <span className="mark-sweep">ALUX design system</span>
        </Link>
        <Button
          ref={menuButton}
          type="button"
          variant="tertiary"
          size="sm"
          aria-expanded={menuOpen}
          aria-controls={SIDEBAR_ID}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? 'Close' : 'Sections'}
        </Button>
      </header>

      <div className="relative flex min-h-0 flex-1 overflow-hidden">
        <Sidebar
          id={SIDEBAR_ID}
          open={menuOpen}
          onNavigate={closeMenu}
          previewDir={previewDir}
          onPreviewDirChange={setPreviewDir}
        />

        <main
          ref={main}
          id="main-content"
          tabIndex={-1}
          dir={previewDir}
          inert={menuOpen}
          className="min-h-0 min-w-0 flex-1 overflow-x-hidden overflow-y-auto focus:outline-none"
        >
          <div className="px-page pt-8 pb-24 lg:pt-12">{children}</div>
        </main>
      </div>
    </div>
  );
}

/** The frame of every page under /design: the section list beside the page. */
export default function DesignShell({ children }: { children: React.ReactNode }) {
  return (
    <Suspense>
      <DesignFrame>{children}</DesignFrame>
    </Suspense>
  );
}
