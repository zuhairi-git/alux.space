'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useMotionLevel } from './motion';
import { currentStop, markGround, pathPosition, readStops, type PathStop } from './stops';
import './space.css';

/**
 * The path through this page at the outer edge of the view: a jetty seen from above, with a
 * plank for every stop, and a lantern where you are. It is built from what the page marks as
 * stops (an id and data-marker), after the page is there, so no words appear twice in the
 * HTML. It shows on wide screens only; the page itself has every link that it has.
 * It also tells the header whether a wall or the sky is behind it (markGround).
 */
export default function PathMarker({ label }: { label: string }) {
  const pathname = usePathname();
  const level = useMotionLevel();
  const [stops, setStops] = useState<PathStop[]>([]);
  const [current, setCurrent] = useState(0);
  const root = useRef<HTMLElement>(null);
  const last = stops.length - 1;

  // The page decides where its stops are, and again whenever its size or its layout changes.
  useLayoutEffect(() => {
    const read = () =>
      setStops((known) => {
        const next = readStops();
        return JSON.stringify(next) === JSON.stringify(known) ? known : next;
      });
    read();
    const observer = new ResizeObserver(read);
    observer.observe(document.body);
    window.addEventListener('resize', read);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', read);
    };
  }, [pathname, level]);

  useEffect(() => {
    if (last < 1) return;
    let frame = 0;
    const follow = () => {
      frame = 0;
      const now = currentStop(stops);
      const at = level === 'still' ? now : pathPosition(stops);
      root.current?.style.setProperty('--at', (at / last).toFixed(4));
      setCurrent(now);
      markGround();
    };
    const scroll = () => {
      frame ||= requestAnimationFrame(follow);
    };
    // Words that wait behind a curtain are on the screen, as far as the browser knows.
    const focus = ({ target }: FocusEvent) => {
      const words = (target as HTMLElement).closest<HTMLElement>('.home-closing > *');
      const stop = words && stops.find(({ id }) => id === words.parentElement!.id);
      if (stop && getComputedStyle(words).position === 'sticky' && window.scrollY < stop.at - 8) window.scrollTo(0, stop.at);
    };
    follow();
    window.addEventListener('scroll', scroll, { passive: true });
    document.addEventListener('focusin', focus);
    return () => {
      document.removeEventListener('focusin', focus);
      window.removeEventListener('scroll', scroll);
      cancelAnimationFrame(frame);
      for (const name of ['data-walking', 'data-at-wall']) document.documentElement.removeAttribute(name);
    };
  }, [stops, last, level]);

  if (last < 1) return null;
  return (
    <nav ref={root} className="path-marker" aria-label={label}>
      <ol>
        {stops.map(({ id, name }, index) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={index === current ? 'location' : undefined}>
              <span className="path-name">{name}</span>
            </a>
          </li>
        ))}
      </ol>
      <span className="path-walked" aria-hidden="true" />
      <span className="path-lantern" aria-hidden="true">
        <span />
      </span>
    </nav>
  );
}
