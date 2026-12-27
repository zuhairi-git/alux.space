'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { Button, Icon, Input } from '@/design-system';
import { useLanguage } from '@/context/LanguageContext';
import { localizePath } from '@/i18n';
import { AccountMenu } from './AccountMenu';
import { AuditTab } from './AuditTab';
import { AutomationsTab } from './AutomationsTab';
import { CopilotDock, CopilotSheet } from './CopilotPanel';
import { NAV, PRODUCT_NAME, type PortalTab } from './data';
import { DetailDrawers } from './details';
import { usePrefersReducedMotion } from './hooks';
import { Navigation } from './Navigation';
import { OverviewTab } from './OverviewTab';
import { LanesMark, Wordmark, cx } from './parts';
import { SettingsTab } from './SettingsTab';
import { usePortal } from './store';
import { PORTAL_CSS } from './styles';
import { TeamTab } from './TeamTab';
import { Toaster } from './Toaster';
import { WorkspacesTab } from './WorkspacesTab';

const VIEWS: Record<PortalTab, React.ComponentType> = {
  overview: OverviewTab,
  workspaces: WorkspacesTab,
  team: TeamTab,
  'copilot-logs': AuditTab,
  automations: AutomationsTab,
  settings: SettingsTab,
};

/**
 * The header search. It filters the view on screen (its label says which),
 * and the query is kept in the URL. Typing is debounced so the list shows a
 * brief loading state instead of jumping on every key; with reduced motion
 * the filter applies at once.
 */
function Search() {
  const { route, navigate, setSearchPending } = usePortal();
  const reduced = usePrefersReducedMotion();
  const [draft, setDraft] = useState(route.query);
  const committed = useRef(route.query);
  const timer = useRef<number | undefined>(undefined);
  const label = NAV.find((item) => item.key === route.tab)?.searchLabel ?? 'Search';

  // Follow the URL when it changes from outside: Back, a new view, "Clear search".
  useEffect(() => {
    if (route.query === committed.current) return;
    committed.current = route.query;
    window.clearTimeout(timer.current);
    setDraft(route.query);
    setSearchPending(false);
  }, [route.query, setSearchPending]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const commit = (value: string) => {
    committed.current = value;
    navigate({ query: value }, 'replace');
    setSearchPending(false);
  };

  const onChange = (value: string) => {
    setDraft(value);
    window.clearTimeout(timer.current);
    if (reduced) {
      commit(value);
      return;
    }
    setSearchPending(true);
    timer.current = window.setTimeout(() => commit(value), 260);
  };

  return (
    <div role="search" className="min-w-0 flex-1 sm:max-w-md">
      <Input
        type="search"
        value={draft}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === 'Escape' && draft) {
            event.preventDefault();
            window.clearTimeout(timer.current);
            setDraft('');
            commit('');
          }
        }}
        placeholder={label}
        aria-label={label}
        autoComplete="off"
        enterKeyHint="search"
        leftIcon={<Icon name="search" size="sm" />}
      />
    </div>
  );
}

export function Shell() {
  const { route, copilot, modalCount, setOverlayHost } = usePortal();
  const { locale } = useLanguage();
  const [railCollapsed, setRailCollapsed] = useState(false);
  const [announcement, setAnnouncement] = useState('');
  const copilotButton = useRef<HTMLButtonElement>(null);
  const firstView = useRef(true);
  const view = NAV.find((item) => item.key === route.tab) ?? NAV[0];
  const View = VIEWS[route.tab];
  const modal = modalCount > 0;

  // Name the view in the tab title, and tell assistive technology when it changes.
  // (In development Next streams its own <title> in after hydration, hence the second pass.)
  useEffect(() => {
    const title = `${view.label} · ${PRODUCT_NAME}`;
    document.title = title;
    const again = window.setTimeout(() => {
      if (document.title !== title) document.title = title;
    }, 1500);
    if (firstView.current) firstView.current = false;
    else setAnnouncement(`${view.label} view`);
    return () => window.clearTimeout(again);
  }, [view.label]);

  // A modal layer locks page scroll; the scrollbar's width is held so nothing shifts.
  useEffect(() => {
    if (!modal) return;
    const { body } = document;
    const gap = window.innerWidth - document.documentElement.clientWidth;
    const previous = { overflow: body.style.overflow, padding: body.style.paddingInlineEnd };
    body.style.overflow = 'hidden';
    if (gap > 0) body.style.paddingInlineEnd = `${gap}px`;
    return () => {
      body.style.overflow = previous.overflow;
      body.style.paddingInlineEnd = previous.padding;
    };
  }, [modal]);

  const copilotOpen = copilot.open === true;
  const showDock = copilot.open === null || (copilot.docked && copilotOpen);

  return (
    <div data-project="workflow" data-prototype="" lang="en" className="lanes-portal">
      <style dangerouslySetInnerHTML={{ __html: PORTAL_CSS }} />
      <div className="lanes-scope min-h-dvh bg-[var(--background)] type-ui-body text-[var(--foreground)]">
        <div inert={modal} className="flex min-h-dvh flex-col">
          <header className="lanes-header sticky top-0 z-40 flex h-14 shrink-0 items-center gap-2 border-b border-[var(--border-subtle)] bg-[var(--surface-1)] px-3 sm:gap-3 sm:px-4">
            {!route.embedded && (
              <Link
                href={localizePath('/portfolio/workflow', locale)}
                aria-label="Back to the case study"
                className="hidden h-9 shrink-0 items-center gap-1.5 rounded-lg border border-[var(--border-strong)] px-2.5 type-ui-label text-[var(--muted-foreground)] transition-colors duration-150 hover:bg-[var(--lanes-hover)] hover:text-[var(--foreground)] md:inline-flex"
              >
                <Icon name="arrow_back" size="xs" className="rtl-mirror" />
                <span aria-hidden="true">Case study</span>
              </Link>
            )}

            <div className="flex shrink-0 items-center gap-2 sm:w-auto lg:min-w-40">
              <LanesMark size={32} title={PRODUCT_NAME} />
              <Wordmark className="hidden sm:inline" />
              <span className="hidden rounded-full border border-[var(--border-strong)] px-2 py-0.5 type-ui-meta text-[var(--muted-foreground)] lg:inline">
                Admin
              </span>
            </div>

            <Search />

            <div className="ms-auto flex shrink-0 items-center gap-1 sm:gap-2">
              <Button
                ref={copilotButton}
                type="button"
                variant={copilotOpen ? 'primary' : 'secondary'}
                size="sm"
                aria-label="Copilot"
                aria-expanded={copilotOpen}
                aria-haspopup={copilot.docked ? undefined : 'dialog'}
                onClick={() => copilot.setOpen(!copilotOpen)}
                className="max-sm:w-11 max-sm:px-0!"
              >
                <Icon name="auto_awesome" size="sm" />
                <span aria-hidden="true" className="max-sm:hidden">
                  Copilot
                </span>
              </Button>
              <AccountMenu embedded={route.embedded} />
            </div>
          </header>

          <div className="flex min-w-0 flex-1 flex-col sm:flex-row">
            <Navigation collapsed={railCollapsed} onToggleCollapsed={() => setRailCollapsed((current) => !current)} />

            <main
              id="main-content"
              tabIndex={-1}
              aria-labelledby="lanes-view-title"
              className="lanes-main min-w-0 flex-1 px-4 pb-24 pt-5 sm:px-6 sm:pb-10 sm:pt-6 lg:px-8"
            >
              <div className="mx-auto w-full max-w-[80rem]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={route.tab}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <View />
                  </motion.div>
                </AnimatePresence>
              </div>
            </main>

            {showDock && <CopilotDock undecided={copilot.open === null} />}
          </div>
        </div>

        <p role="status" className="sr-only">
          {announcement}
        </p>
        <div ref={setOverlayHost} className={cx(modal && 'relative z-50')}>
          <DetailDrawers />
          <CopilotSheet fallbackFocus={copilotButton} />
        </div>
        <Toaster />
      </div>
    </div>
  );
}
