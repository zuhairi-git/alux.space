'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

/** Cards, panels and articles. */
const CARD = '.theme-card-content, .theme-card-flex, .surface-panel, .surface-elevated, article';
const BUTTON = '.ds-btn, .search-trigger';
const HEADING = 'section h2, section .editorial-kicker, section .type-lead';
const MAX_STAGGER = 5;

/** The path without its locale segment: /fi/blog/x → /blog/x. */
const withoutLocale = (path: string) => path.replace(/^\/[a-z]{2}(?=\/|$)/, '') || '/';

const motionAllowed = () =>
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
  !document.documentElement.hasAttribute('data-reduce-motion');

/**
 * The items that reveal on scroll, each one on its own: every innermost card
 * (one that holds no other card, so cards inside a panel move one by one),
 * every button not inside such a card, and each section's own heading,
 * kicker and lead. Only on pages with the site footer (not the studios).
 */
function collectItems(): HTMLElement[] {
  const main = document.querySelector('main');
  const footer = document.getElementById('footer');
  if (!main || !footer) return [];
  const leafCards = [...main.querySelectorAll<HTMLElement>(CARD)].filter((el) => !el.querySelector(CARD));
  const inLeafCard = (el: HTMLElement) => leafCards.some((card) => card !== el && card.contains(el));
  const buttons = [...main.querySelectorAll<HTMLElement>(BUTTON), ...footer.querySelectorAll<HTMLElement>(BUTTON)].filter(
    (el) => !inLeafCard(el),
  );
  const headings = [...main.querySelectorAll<HTMLElement>(HEADING)].filter((el) => !el.closest(CARD));
  return [...leafCards, ...buttons, ...headings].filter((el) => !/\banimate-/.test(el.className));
}

/**
 * Numbers items by their place across their row (same top within 12px):
 * left to right, right to left in RTL. Neighbouring cards then reveal a
 * beat apart, one by one.
 */
function assignStagger(items: HTMLElement[]) {
  const rtl = document.documentElement.dir === 'rtl';
  const rows = new Map<number, Array<{ el: HTMLElement; x: number }>>();
  for (const el of items) {
    const rect = el.getBoundingClientRect();
    const key = Math.round((rect.top + window.scrollY) / 12);
    const row = rows.get(key) ?? [];
    row.push({ el, x: rect.left });
    rows.set(key, row);
  }
  for (const row of rows.values()) {
    row.sort((a, b) => (rtl ? b.x - a.x : a.x - b.x));
    row.forEach(({ el }, index) => el.style.setProperty('--sf-stagger', String(Math.min(index, MAX_STAGGER))));
  }
}

/**
 * Page-level scroll behaviour. Renders nothing.
 *
 * 1. New pages start at the top. Next.js only resets scroll when the new
 *    page's first element is off screen, so some pages opened mid-scroll
 *    (e.g. from the home page to a case study). Every forward navigation to
 *    a different page now starts at the top. Left alone: back/forward
 *    (the browser restores the position), links to an #anchor, and
 *    language switches (same page, another language).
 *
 * 2. Scroll reveal. Each item gets `data-sf` = below | in | above from an
 *    IntersectionObserver watching the visible area (the screen minus 20%
 *    at the top, clear of the floating navigation, and 6% at the bottom).
 *    It is "in" once 10% of it is inside that area and turns "above" once
 *    10% of it has crossed the top line. The motion itself is timed CSS
 *    (src/design-system/scroll-fade.css), with a short delay per place in
 *    the row, so cards reveal one by one a beat apart.
 */
export default function ScrollState() {
  const pathname = usePathname();
  const previousPath = useRef(pathname);
  const fromHistory = useRef(false);

  useEffect(() => {
    const onPopState = () => {
      fromHistory.current = true;
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const previous = previousPath.current;
    previousPath.current = pathname;
    const historyNavigation = fromHistory.current;
    fromHistory.current = false;
    if (previous === pathname || historyNavigation || window.location.hash) return;
    if (withoutLocale(previous) === withoutLocale(pathname)) return;
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  useEffect(() => {
    if (!motionAllowed() || typeof IntersectionObserver === 'undefined') return;

    let items: HTMLElement[] = [];
    const thresholds = Array.from({ length: 21 }, (_, i) => i / 20);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          const rootTop = entry.rootBounds?.top ?? 0;
          const rect = entry.boundingClientRect;
          // "above" once 10% of the item has crossed the top line. Items
          // that already start inside the top band (the hero, near the
          // navigation) use the real top of the screen instead, so nothing
          // is hidden at load.
          const line = rect.top + window.scrollY < rootTop ? 0 : rootTop;
          const crossedTop = rect.top + rect.height * 0.1 < line;
          const state = crossedTop ? 'above' : entry.intersectionRatio >= 0.1 ? 'in' : 'below';
          if (el.dataset.sf !== state) el.dataset.sf = state;
        }
      },
      { rootMargin: '-20% 0px -6% 0px', threshold: thresholds },
    );

    const setup = () => {
      observer.disconnect();
      for (const el of items) {
        delete el.dataset.sf;
        el.style.removeProperty('--sf-stagger');
      }
      items = collectItems();
      assignStagger(items);
      // Items already on screen at load simply stay; the rest are hidden
      // off screen until they are revealed.
      for (const el of items) {
        const rect = el.getBoundingClientRect();
        if (rect.top > window.innerHeight) el.dataset.sf = 'below';
        else if (rect.bottom < 0) el.dataset.sf = 'above';
        else el.dataset.sf = 'in';
        observer.observe(el);
      }
    };

    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(setup);
    });
    let timer = 0;
    const resizeObserver = new ResizeObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => assignStagger(items), 200);
    });
    resizeObserver.observe(document.body);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      resizeObserver.disconnect();
      observer.disconnect();
      for (const el of items) {
        delete el.dataset.sf;
        el.style.removeProperty('--sf-stagger');
      }
    };
  }, [pathname]);

  return null;
}
