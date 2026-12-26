'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

/** The path without its locale segment: /fi/blog/x → /blog/x. */
const withoutLocale = (path: string) => path.replace(/^\/[a-z]{2}(?=\/|$)/, '') || '/';

/**
 * New pages start at the top. Next.js only resets the scroll position when the
 * new page's first element is off screen, so some pages opened in the middle.
 * Every forward navigation to another page now starts at the top. Left alone:
 * back and forward (the browser restores the position), links to an #anchor,
 * and language switches (the same page). Renders nothing.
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

  return null;
}
