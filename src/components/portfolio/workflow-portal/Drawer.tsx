'use client';

import React, { useEffect, useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useIsPresent } from 'framer-motion';
import { Button, Heading, Icon } from '@/design-system';
import { useLanguage } from '@/context/LanguageContext';
import { useMediaQuery } from './hooks';
import { usePortal } from './store';

/**
 * Drawer — the portal's one modal surface.
 *
 * From the medium tier up it is a panel on the trailing edge; on compact it is
 * a full-height sheet that rises from the bottom. Either way it is a dialog:
 * focus moves in when it opens, Tab stays inside, Escape and the scrim close
 * it, the page behind is inert, and focus goes back to whatever opened it.
 */

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

const tabbable = (root: HTMLElement) =>
  Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
    (el) => el.tabIndex >= 0 && el.getClientRects().length > 0
  );

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  /** A line under the title: an id, a role, a count. */
  subtitle?: React.ReactNode;
  icon?: string;
  children: React.ReactNode;
  /** Actions pinned to the bottom edge. */
  footer?: React.ReactNode;
  /** Receives focus on close when the element that opened the drawer is gone. */
  fallbackFocus?: React.RefObject<HTMLElement | null>;
  /** Let the body manage its own scrolling (the Copilot conversation). */
  bare?: boolean;
}

export function Drawer({ open, onClose, fallbackFocus, ...surface }: DrawerProps) {
  const { overlayHost, registerModal } = usePortal();

  // What had focus when the drawer was asked to open. Read during render: by
  // the time this component's effect runs, the surface (a child) has already
  // moved focus into itself.
  const opener = useRef<HTMLElement | null>(null);
  const wasOpen = useRef(false);
  if (open && !wasOpen.current && typeof document !== 'undefined') {
    opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  }
  wasOpen.current = open;

  // Modality and focus return follow `open`, not the exit animation, so the
  // page is usable again the moment the drawer starts to leave.
  useEffect(() => {
    if (!open) return;
    const release = registerModal();
    // The store runs this once no modal layer is left and the page is no
    // longer inert. If another drawer took over, that one owns focus instead.
    return () =>
      release(() => {
        const from = opener.current;
        const usable = from && from.isConnected && from !== document.body && !from.closest('[role="dialog"]') && from.getClientRects().length > 0;
        // Read at close time on purpose: the fallback may have mounted after this drawer opened.
        // eslint-disable-next-line react-hooks/exhaustive-deps
        const target = usable ? from : (fallbackFocus?.current ?? document.getElementById('main-content'));
        target?.focus({ preventScroll: true });
      });
  }, [open, registerModal, fallbackFocus]);

  if (!overlayHost) return null;
  return createPortal(
    <AnimatePresence>{open && <DrawerSurface key="drawer" onClose={onClose} {...surface} />}</AnimatePresence>,
    overlayHost
  );
}

function DrawerSurface({ onClose, title, subtitle, icon, children, footer, bare }: Omit<DrawerProps, 'open' | 'fallbackFocus'>) {
  const { isRtl } = useLanguage();
  const sideways = useMediaQuery('(min-width: 640px)');
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  // While it animates out, the drawer must not catch clicks meant for the page.
  const present = useIsPresent();

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    const preferred = panel.querySelector<HTMLElement>('[data-autofocus]');
    (preferred ?? tabbable(panel)[0] ?? panel).focus({ preventScroll: true });
  }, []);

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      // An open listbox inside the drawer takes the first Escape.
      if ((event.target as HTMLElement).getAttribute('aria-expanded') === 'true') return;
      event.stopPropagation();
      onClose();
      return;
    }
    if (event.key !== 'Tab' || !panelRef.current) return;
    const items = tabbable(panelRef.current);
    if (items.length === 0) {
      event.preventDefault();
      return;
    }
    const first = items[0];
    const last = items[items.length - 1];
    const active = document.activeElement;
    if (event.shiftKey && (active === first || active === panelRef.current)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const hidden = sideways ? { x: isRtl ? '-100%' : '100%', y: 0 } : { x: 0, y: '100%' };

  return (
    <div className={`fixed inset-0 z-50 flex justify-end ${present ? '' : 'pointer-events-none'}`}>
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 bg-[var(--lanes-scrim)]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
      />
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        onKeyDown={onKeyDown}
        className="relative flex h-full w-full flex-col border-[var(--border-strong)] bg-[var(--surface-1)] shadow-[var(--surface-shadow-lg)] sm:w-[26rem] sm:max-w-[calc(100vw-4rem)] sm:border-s"
        initial={hidden}
        animate={{ x: 0, y: 0 }}
        exit={hidden}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      >
        <header className="flex items-start gap-3 border-b border-[var(--border-subtle)] px-4 py-3 sm:px-5">
          {icon && (
            <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-[var(--lanes-tint)] text-[var(--primary)]">
              <Icon name={icon} size="sm" />
            </span>
          )}
          <div className="min-w-0 flex-1 py-1">
            <Heading level={2} size="ui-heading" id={titleId} className="break-words">
              {title}
            </Heading>
            {subtitle && <div className="type-ui-label font-normal text-[var(--muted-foreground)]">{subtitle}</div>}
          </div>
          <Button type="button" variant="icon" size="sm" aria-label={`Close ${title}`} onClick={onClose} className="-me-1">
            <Icon name="close" size="sm" />
          </Button>
        </header>
        {bare ? (
          <div className="flex min-h-0 flex-1 flex-col">{children}</div>
        ) : (
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4 sm:px-5">{children}</div>
        )}
        {footer && (
          // A div, not <footer>: the route's layout hides every footer element to remove the site's own.
          <div className="flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-5">
            {footer}
          </div>
        )}
      </motion.div>
    </div>
  );
}

/** A labelled value in a drawer's fact grid. */
export function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-2)] p-3">
      <dt className="type-ui-meta text-[var(--muted-foreground)]">{label}</dt>
      <dd className="type-ui-body font-medium text-[var(--foreground)]">{children}</dd>
    </div>
  );
}
