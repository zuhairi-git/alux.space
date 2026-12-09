'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

const RAMP_PX = 160;

/** The path without its locale segment: /fi/blog/x → /blog/x. */
const withoutLocale = (path: string) => path.replace(/^\/[a-z]{2}(?=\/|$)/, '') || '/';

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
 * 2. Publishes how far the page has started to scroll as `--sf-scrolled`
 *    on <html>: 0 at the very top, 1 after 160px. The scroll fade
 *    (src/design-system/scroll-fade.css) scales its fade-out by it so
 *    nothing near the top of a page is dimmed at load. It only writes while
 *    the value changes, so past the first 160px it costs nothing.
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
    const root = document.documentElement;
    let frame = 0;
    let last = -1;

    const update = () => {
      frame = 0;
      const value = Math.round(Math.min(1, Math.max(0, window.scrollY / RAMP_PX)) * 100) / 100;
      if (value !== last) {
        last = value;
        root.style.setProperty('--sf-scrolled', String(value));
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      root.style.removeProperty('--sf-scrolled');
    };
  }, []);

  return null;
}
