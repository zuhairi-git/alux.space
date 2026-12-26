'use client';

import { useEffect, type RefObject } from 'react';

interface DeckInput {
  root: RefObject<HTMLElement | null>;
  shown: RefObject<number>;
  total: number;
  go: (slide: number) => void;
  toggleFullscreen: () => void;
}

const isRtl = (element: Element) => getComputedStyle(element).direction === 'rtl';

function isOnScreen(element: Element) {
  const { top, bottom } = element.getBoundingClientRect();
  return bottom > 0 && top < window.innerHeight;
}

/** Keyboard and touch for the deck. The buttons do not depend on either. */
export function useDeckInput({ root, shown, total, go, toggleFullscreen }: DeckInput) {
  useEffect(() => {
    const deck = root.current;
    if (!deck) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      const target = event.target as HTMLElement;
      if (target.closest('input, textarea, select, [contenteditable], [data-deck-panel]')) return;

      // Before anything has focus the deck still answers the arrow and page
      // keys, which is what a presentation remote sends.
      const inside = deck.contains(target);
      const idle = target === document.body && isOnScreen(deck);
      if (!inside && !idle) return;

      if (inside && event.key.toLowerCase() === 'f') {
        event.preventDefault();
        toggleFullscreen();
        return;
      }

      // A slide taller than the screen has to be scrolled first.
      const slide = deck.querySelector('[data-current]');
      const fits = !slide || slide.getBoundingClientRect().height <= window.innerHeight;
      const step = isRtl(deck) ? -1 : 1;
      const targets: Record<string, number | undefined> = {
        ArrowRight: shown.current + step,
        ArrowLeft: shown.current - step,
        PageDown: fits ? shown.current + 1 : undefined,
        PageUp: fits ? shown.current - 1 : undefined,
        Home: inside ? 1 : undefined,
        End: inside ? total : undefined,
      };
      const next = targets[event.key];
      if (next === undefined) return;
      event.preventDefault();
      if (idle) deck.focus({ preventScroll: true });
      go(next);
    };

    let start: { x: number; y: number } | null = null;
    const onPointerDown = (event: PointerEvent) => {
      start = event.isPrimary && event.pointerType !== 'mouse' ? { x: event.clientX, y: event.clientY } : null;
    };
    const onPointerUp = (event: PointerEvent) => {
      if (!start || !event.isPrimary) return;
      const x = event.clientX - start.x;
      const y = event.clientY - start.y;
      start = null;
      if (Math.abs(x) < 48 || Math.abs(x) < Math.abs(y) * 1.5) return;
      if (!window.getSelection()?.isCollapsed) return;
      go(shown.current + (x < 0 === isRtl(deck) ? -1 : 1));
    };
    const onPointerCancel = () => {
      start = null;
    };

    const stage = deck.querySelector<HTMLElement>('.deck-stage');
    document.addEventListener('keydown', onKeyDown);
    stage?.addEventListener('pointerdown', onPointerDown);
    stage?.addEventListener('pointerup', onPointerUp);
    stage?.addEventListener('pointercancel', onPointerCancel);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      stage?.removeEventListener('pointerdown', onPointerDown);
      stage?.removeEventListener('pointerup', onPointerUp);
      stage?.removeEventListener('pointercancel', onPointerCancel);
    };
  }, [root, shown, total, go, toggleFullscreen]);
}
