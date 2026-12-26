'use client';

import { useCallback, useLayoutEffect, useRef, useState, type RefObject } from 'react';

const PARAMETER = 'slide';

function slideInAddress(total: number): number {
  const value = Number(new URLSearchParams(window.location.search).get(PARAMETER));
  return Number.isInteger(value) && value >= 1 && value <= total ? value : 1;
}

/**
 * Which slide is showing. The slides are server markup, so the current one is
 * marked on its element rather than rendered again; the stylesheet shows only
 * that one, which also keeps the others out of the accessibility tree.
 */
export function useDeckSlide(root: RefObject<HTMLElement | null>, total: number) {
  const [current, setCurrent] = useState(1);
  const shown = useRef(1);

  const mark = useCallback(
    (next: number) => {
      root.current?.querySelectorAll<HTMLElement>('[data-slide]').forEach((slide) => {
        slide.toggleAttribute('data-current', Number(slide.dataset.slide) === next);
      });
      shown.current = next;
      setCurrent(next);
    },
    [root],
  );

  // A shared address opens on its slide, before the first paint.
  useLayoutEffect(() => mark(slideInAddress(total)), [mark, total]);

  const go = useCallback(
    (target: number) => {
      const deck = root.current;
      const next = Math.min(Math.max(target, 1), total);
      if (!deck || next === shown.current) return;

      // Focus inside the slide that is about to disappear moves to the deck.
      const leaving = deck.querySelector('[data-current]');
      if (leaving?.contains(document.activeElement)) deck.focus({ preventScroll: true });

      deck.dataset.direction = next > shown.current ? 'forward' : 'back';
      mark(next);

      // Replaced, not pushed: Back leaves the deck instead of rewinding it.
      const address = new URL(window.location.href);
      if (next === 1) address.searchParams.delete(PARAMETER);
      else address.searchParams.set(PARAMETER, String(next));
      address.hash = '';
      window.history.replaceState(null, '', address);

      // On a phone the last slide may have been read to its end.
      const scroller = document.fullscreenElement === deck ? deck : window;
      const top = deck.getBoundingClientRect().top;
      if (scroller === deck) deck.scrollTo({ top: 0 });
      else if (top < 0) window.scrollBy({ top: top - 8, behavior: 'instant' });
    },
    [mark, root, total],
  );

  return { current, go, shown };
}
