'use client';

import React, { Suspense, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import ThemeSwitch from '@/components/ThemeSwitch';
import Button, { ButtonIcon } from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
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
    <div className="h-dvh flex flex-col">
      <div className="lg:hidden shrink-0 flex items-center gap-2 px-3 py-2 border-b border-[var(--card-border)] bg-[var(--background)]">
        <Button
          ref={menuButton}
          type="button"
          variant="icon"
          size="lg"
          aria-label="Sections"
          aria-expanded={menuOpen}
          aria-controls={SIDEBAR_ID}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <ButtonIcon name={menuOpen ? 'close' : 'menu'} emphasis="icon-only" />
        </Button>
        {/* A label, not a heading: each design page has its own h1. */}
        <p className="type-ui-title flex-1">Design System</p>
        <Link
          href="/"
          aria-label="Back to site"
          className="grid place-items-center size-11 rounded-lg text-muted-foreground hover:text-foreground hover:bg-foreground/8 transition-colors focus-visible:outline-2 focus-visible:outline-[var(--primary)]"
        >
          <Icon name="home" size="md" />
        </Link>
        <ThemeSwitch />
      </div>

      <div className="relative flex flex-1 min-h-0 overflow-hidden">
        <Sidebar
          id={SIDEBAR_ID}
          open={menuOpen}
          onNavigate={closeMenu}
          previewDir={previewDir}
          onPreviewDirChange={setPreviewDir}
        />

        {menuOpen && <div aria-hidden="true" className="absolute inset-0 z-20 bg-black/30 lg:hidden" onClick={closeMenu} />}

        <main
          ref={main}
          id="main-content"
          tabIndex={-1}
          dir={previewDir}
          inert={menuOpen}
          className="flex-1 min-w-0 min-h-0 overflow-y-auto focus:outline-none"
        >
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-8">{children}</div>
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
