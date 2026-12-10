'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

/** Cards, panels and articles. */
const CARD = '.theme-card-content, .theme-card-flex, .surface-panel, .surface-elevated, article';
/** A section's own text: headings, kickers, leads and paragraphs. */
const TEXT = 'section :is(h2, h3, p, .editorial-kicker, .type-lead)';
/** Buttons are never animated, and neither is text inside a control. */
const BUTTON = 'button, [role="button"], .ds-btn, .search-trigger';
const CONTROL = `${BUTTON}, a, label, input, select, textarea`;

/** How far an item sits below its place while it is still arriving or leaving. */
const RISE = 24;
/**
 * Scroll distance an item takes to arrive, as a share of the screen height:
 * its own height, but never less than MIN (so short lines of text visibly
 * rise instead of popping in) and never more than MAX.
 */
const ENTRY_MIN = 0.3;
const ENTRY_MAX = 0.6;

/**
 * One timeline per item, held paused and moved by the scroll:
 *   0 → 0.5  arriving  (from 25% opacity, 24px low, to its place)
 *   0.5      at rest   (the animation is cancelled, so the item's own
 *                       styles apply untouched)
 *   0.5 → 1  leaving   (fades out, sinking 24px)
 */
const KEYFRAMES: Keyframe[] = [
  { offset: 0, opacity: 0.25, translate: `0px ${RISE}px` },
  { offset: 0.5, opacity: 1, translate: '0px 0px' },
  { offset: 1, opacity: 0, translate: `0px ${RISE}px` },
];
const DURATION = 1000;
const REST = 0.5;

interface RevealItem {
  el: HTMLElement;
  /** This item's share of its row's sequence, 0–1 (see assignRanges). */
  start: number;
  end: number;
  anim: Animation | null;
  /** Timeline position last applied. */
  t: number;
}

/** The path without its locale segment: /fi/blog/x → /blog/x. */
const withoutLocale = (path: string) => path.replace(/^\/[a-z]{2}(?=\/|$)/, '') || '/';

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

/** How far below its place an item at timeline position `t` is drawn. */
const shiftAt = (t: number) => (t <= REST ? RISE * (1 - t / REST) : (RISE * (t - REST)) / (1 - REST));

/**
 * The items that reveal on scroll: every innermost card (one that holds no
 * other card, so cards inside a panel move one by one) and each section's
 * text that is not inside a card or a control. Text nested in another text
 * item (a <p> inside a lead) is left to its parent. Only on pages with the
 * site footer (not the full-screen studios).
 */
function collectItems(): HTMLElement[] {
  const main = document.querySelector('main');
  const footer = document.getElementById('footer');
  if (!main || !footer) return [];
  // Buttons can wear a card surface (.surface-elevated); they are not cards.
  const leafCards = [...main.querySelectorAll<HTMLElement>(CARD)].filter(
    (el) => !el.querySelector(CARD) && !el.matches(BUTTON),
  );
  const text = [...main.querySelectorAll<HTMLElement>(TEXT)].filter(
    (el) => !el.closest(CARD) && !el.closest(CONTROL) && !el.parentElement?.closest(TEXT),
  );
  return [...leafCards, ...text].filter((el) => !/\banimate-/.test(el.className));
}

/**
 * Splits each row's sequence between the items in it (same resting top
 * within 12px), left to right or right to left in RTL, as on the Responos
 * discovery page: a row of three arrives one card after another and leaves
 * in reverse. A lone item uses the first 75% of its arrival (and the last
 * 75% of its exit).
 */
function assignRanges(items: RevealItem[]) {
  const rtl = document.documentElement.dir === 'rtl';
  const placed = items
    .map((item) => {
      const rect = item.el.getBoundingClientRect();
      return { item, x: rect.left, y: rect.top + window.scrollY - shiftAt(item.t) };
    })
    .sort((a, b) => a.y - b.y);

  const rows: Array<typeof placed> = [];
  for (const entry of placed) {
    const row = rows[rows.length - 1];
    if (row && entry.y - row[0].y <= 12) row.push(entry);
    else rows.push([entry]);
  }
  for (const row of rows) {
    row.sort((a, b) => (rtl ? b.x - a.x : a.x - b.x));
    const share = row.length === 1 ? 0.75 : 1 / row.length;
    row.forEach(({ item }, index) => {
      item.start = index * share;
      item.end = (index + 1) * share;
    });
  }
}

/**
 * Where an item is on its timeline, from where it is on screen.
 *   Arriving: once its top passes the bottom of the screen, it rises over
 *     `reach` pixels of scrolling (its row slot of that distance).
 *   Leaving (as on /ed): the share of it that has crossed the top of the
 *     screen, its row slot taken in reverse.
 */
function timelineAt(item: RevealItem, viewport: number, remaining: number): number {
  const el = item.el;
  if (el.matches(':focus-within') || el.querySelector('[aria-expanded="true"]')) return REST;
  const rect = el.getBoundingClientRect();
  if (rect.height <= 0) return REST;
  const top = rect.top - shiftAt(item.t);
  const span = item.end - item.start;

  const exited = -top / rect.height;
  if (exited > 0) return REST + (1 - REST) * clamp01((exited - (1 - item.end)) / span);

  // Never ask for more scrolling than the page has left, so the last items
  // above the footer still arrive fully.
  const room = viewport - (top - remaining);
  const reach = Math.max(1, Math.min(Math.max(rect.height, viewport * ENTRY_MIN), viewport * ENTRY_MAX, room));
  const risen = (viewport - top) / reach;
  return REST * clamp01((risen - item.start) / span);
}

function apply(item: RevealItem, t: number) {
  if (t === item.t) return;
  item.t = t;
  if (t === REST) {
    item.anim?.cancel();
    return;
  }
  if (!item.anim) {
    item.anim = item.el.animate(KEYFRAMES, { duration: DURATION, fill: 'both', easing: 'linear' });
    item.anim.pause();
  }
  item.anim.currentTime = t * DURATION;
  if (item.anim.playState !== 'paused') item.anim.pause();
}

/**
 * Scroll reveal, modelled on the Responos event discovery page (respondly,
 * modules/event-discovery/components/DiscoveryMotion). Every frame the page
 * scrolls, each card and line of text is placed on its timeline from where
 * it is on screen, so the motion follows the scroll exactly and plays in
 * reverse when scrolling back. Works in every browser; does nothing with
 * reduced motion or on the full-screen studios.
 */
function startReveal(): () => void {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const allowed = () => !reduced.matches && !document.documentElement.hasAttribute('data-reduce-motion');
  let items: RevealItem[] = [];
  let frame = 0;

  const update = () => {
    frame = 0;
    const viewport = window.innerHeight;
    const remaining = document.documentElement.scrollHeight - viewport - window.scrollY;
    const on = allowed();
    // Read every position first, then write, so the page lays out once.
    const next = items.map((item) => (on && item.el.isConnected ? timelineAt(item, viewport, remaining) : REST));
    items.forEach((item, index) => apply(item, next[index]));
  };
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };

  const release = () => {
    items.forEach((item) => item.anim?.cancel());
    items = [];
  };
  const setup = () => {
    const kept = new Map(items.map((item) => [item.el, item]));
    items = collectItems().map(
      (el) => kept.get(el) ?? { el, start: 0, end: 0.75, anim: null, t: REST },
    );
    kept.forEach((item, el) => {
      if (!items.some((next) => next.el === el)) item.anim?.cancel();
    });
    assignRanges(items);
    update();
  };

  // New cards or text rendered later (tabs, loaded lists) join in.
  let collectTimer = 0;
  const relevant = (node: Node) =>
    node instanceof Element && (node.matches(`${CARD}, ${TEXT}`) || !!node.querySelector(`${CARD}, ${TEXT}`));
  const mutations = new MutationObserver((records) => {
    if (!records.some((record) => [...record.addedNodes, ...record.removedNodes].some(relevant))) return;
    window.clearTimeout(collectTimer);
    collectTimer = window.setTimeout(setup, 150);
  });
  let resizeTimer = 0;
  const resizeObserver = new ResizeObserver(() => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      assignRanges(items);
      update();
    }, 150);
  });

  let startFrame = requestAnimationFrame(() => {
    startFrame = requestAnimationFrame(() => {
      setup();
      const main = document.querySelector('main');
      if (main) mutations.observe(main, { childList: true, subtree: true });
      resizeObserver.observe(document.body);
    });
  });
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  reduced.addEventListener('change', schedule);

  return () => {
    cancelAnimationFrame(startFrame);
    cancelAnimationFrame(frame);
    window.clearTimeout(collectTimer);
    window.clearTimeout(resizeTimer);
    mutations.disconnect();
    resizeObserver.disconnect();
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
    reduced.removeEventListener('change', schedule);
    release();
  };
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
 * 2. Scroll reveal for cards and text (startReveal above).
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

  useEffect(() => startReveal(), [pathname]);

  return null;
}
