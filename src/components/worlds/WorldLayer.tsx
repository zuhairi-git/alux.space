'use client';

import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import { Button } from '@/design-system';
import { LiveRegion } from '@/components/ui/LiveRegion';
import { useLanguage } from '@/context/LanguageContext';
import { useWorld } from '@/context/WorldContext';
import { useTranslations } from '@/hooks/useTranslations';
import { getLocaleConfig } from '@/i18n';
import { getTranslation } from '@/utils/translations';
import { getWorld } from '@/worlds/registry';
import {
  beginRouteTransition,
  dismissLanguageTransition,
  endRouteTransition,
  finishLanguageReveal,
  markLanguageCovered,
  retryLanguageTransition,
} from '@/worlds/transitions';
import WorldLoader from './WorldLoader';

// The Explorer is only needed once someone opens it.
const WorldExplorer = dynamic(() => import('./WorldExplorer'), { ssr: false });

/* ── Route progress ───────────────────────────────────────── */

const ROUTE_STALL_MS = 10000;

function RouteProgress({ label }: { label: string }) {
  const pathname = usePathname();
  const { transitions } = useWorld();

  useEffect(() => {
    endRouteTransition();
  }, [pathname]);

  useEffect(() => {
    // Capture phase: runs before Next's <Link> handler, which is what turns
    // the click into a client-side navigation.
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!anchor || anchor.target === '_blank' || anchor.hasAttribute('download')) return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname.replace(/\/$/, '') === window.location.pathname.replace(/\/$/, '')) return;
      beginRouteTransition();
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  // A navigation that never lands (blocked by a handler, offline) must not
  // leave the indicator running.
  useEffect(() => {
    if (!transitions.route.active) return;
    const timer = window.setTimeout(endRouteTransition, ROUTE_STALL_MS);
    return () => window.clearTimeout(timer);
  }, [transitions.route.active]);

  const visible =
    transitions.route.visible && transitions.world.phase === 'idle' && transitions.language.phase === 'idle';

  return (
    <div
      className="route-progress"
      data-visible={visible}
      role="progressbar"
      aria-label={label}
      aria-hidden={!visible}
      aria-busy={visible}
    >
      <span className="route-progress__bar" />
    </div>
  );
}

/* ── Language veil ────────────────────────────────────────── */

function LanguageVeil() {
  const { transitions } = useWorld();
  const { phase, target } = transitions.language;

  // If the exit animation never reports (no movement), lift anyway.
  useEffect(() => {
    if (phase !== 'revealing') return;
    const timer = window.setTimeout(finishLanguageReveal, 700);
    return () => window.clearTimeout(timer);
  }, [phase]);

  if (phase === 'idle' || !target) return null;
  const config = getLocaleConfig(target);
  const message = getTranslation(target, phase === 'failed' ? 'loading.languageSlow' : 'loading.language', {
    language: config.label,
  });

  return (
    <div
      className="language-veil"
      data-phase={phase}
      onAnimationEnd={(event) => {
        if (event.target !== event.currentTarget) return;
        if (phase === 'covering') markLanguageCovered();
        else if (phase === 'revealing') finishLanguageReveal();
      }}
    >
      <div className="language-veil__panel" lang={config.htmlLang} dir={config.dir} role="status" aria-live="polite">
        {phase !== 'failed' && <WorldLoader size="md" />}
        <p className="language-veil__language">{config.label}</p>
        <p className="language-veil__message">{message}</p>
        {phase === 'failed' && (
          <div className="flex flex-wrap justify-center gap-2">
            <Button variant="primary" size="sm" onClick={retryLanguageTransition}>
              {getTranslation(target, 'loading.retry')}
            </Button>
            <Button variant="tertiary" size="sm" onClick={dismissLanguageTransition}>
              {getTranslation(target, 'loading.dismiss')}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ── World travel status (when the Explorer is not open) ─── */

function TravelStatus({ t }: { t: (key: string, p?: Record<string, string>) => string }) {
  const { transitions, explorerOpen, cancelTravel } = useWorld();
  const { phase, target, slow } = transitions.world;
  if (phase !== 'preparing' || !slow || !target || explorerOpen) return null;
  const name = t(getWorld(target).nameKey);
  return (
    <div className="world-travel-status">
      <div className="world-travel-status__note surface-menu" role="status">
        <WorldLoader world={target} size="sm" />
        <span className="type-ui-label">{t('loading.world', { world: name })}</span>
        <Button variant="tertiary" size="sm" onClick={cancelTravel}>
          {t('loading.dismiss')}
        </Button>
      </div>
    </div>
  );
}

/* ── Undo (after a one-tap switch) ────────────────────────── */

const UNDO_MS = 8000;

/** "Now in Nebula · Undo". Stays while it is hovered or focused. */
function UndoTravel({ t }: { t: (key: string, p?: Record<string, string>) => string }) {
  const { world, undo, dismissUndo, travelTo, explorerOpen } = useWorld();
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (!undo) {
      setHeld(false);
      return;
    }
    if (held) return;
    const timer = window.setTimeout(dismissUndo, UNDO_MS);
    return () => window.clearTimeout(timer);
  }, [undo, held, dismissUndo]);

  // Another tab may have gone on to another world since.
  if (!undo || undo.to !== world || explorerOpen) return null;
  const name = (id: typeof undo.from) => t(getWorld(id).nameKey);
  return (
    <div className="world-travel-status">
      {/* Not a live region: WorldLayer already announces the new world. */}
      <div
        className="world-travel-status__note surface-menu"
        // Touch has no hover: a tap would otherwise hold the message open.
        onPointerEnter={(event) => event.pointerType === 'mouse' && setHeld(true)}
        onPointerLeave={() => setHeld(false)}
        onFocus={() => setHeld(true)}
        onBlur={() => setHeld(false)}
      >
        <span className="type-ui-label">{t('worldExplorer.entered', { world: name(undo.to) })}</span>
        <Button
          variant="secondary"
          size="sm"
          aria-label={t('worldExplorer.undoLabel', { world: name(undo.from) })}
          onClick={(event) => void travelTo(undo.from, { origin: event.currentTarget })}
        >
          {t('worldExplorer.undo')}
        </Button>
      </div>
    </div>
  );
}

/* ── Layer ────────────────────────────────────────────────── */

/**
 * Everything the World Engine renders above the page: the Explorer, the
 * route indicator, the language veil, the travel status and the screen
 * reader announcements. Mounted once in the root layout so it survives
 * navigation and language changes.
 */
export default function WorldLayer() {
  const { world, explorerOpen, transitions } = useWorld();
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const [announcement, setAnnouncement] = useState('');
  const previousWorld = useRef(world);

  useEffect(() => {
    if (previousWorld.current === world) return;
    previousWorld.current = world;
    setAnnouncement(t('worldExplorer.entered', { world: t(getWorld(world).nameKey) }));
    // Announce only on change, in the language current at that moment.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [world]);

  useEffect(() => {
    if (transitions.world.degraded) {
      setAnnouncement(t('worldExplorer.degraded', { world: t(getWorld(world).nameKey) }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [transitions.world.degraded]);

  return (
    <>
      <RouteProgress label={t('loading.page')} />
      <LanguageVeil />
      <TravelStatus t={t} />
      <UndoTravel t={t} />
      {explorerOpen && <WorldExplorer />}
      <LiveRegion message={announcement} priority="polite" />
    </>
  );
}
