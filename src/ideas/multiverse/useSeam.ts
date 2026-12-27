'use client';

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, type KeyboardEvent, type PointerEvent } from 'react';
import { useMotionLevel } from '@/design-system/space/motion';
import type { Sample } from '../types';
import { alignAt } from './align';
import { place, takeOver, wordBoxes, type Placed, type WordBox } from './place';

/** As in seam.css: boxes and words must travel together. */
const TRAVEL = { duration: 620, easing: 'cubic-bezier(0.3, 0, 0.1, 1)' };
/** The seam goes this far past the screen on both sides, to show all of the look or all of the structure. */
const PAST = 6;
export const START = 0.38;
const between = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));

/** Puts the two layers on the plan, moves the seam, and carries every part over when the look changes. */
export function useSeam(look: string, sample: Sample, direction: 1 | -1) {
  const still = useMotionLevel() === 'still';
  const frame = useRef<HTMLDivElement>(null);
  const grip = useRef<HTMLDivElement>(null);
  /** How much of the screen shows its structure, from 0 to 1. */
  const share = useRef(START);
  const placed = useRef<Placed | null>(null);
  const before = useRef<WordBox[] | null>(null);
  const drag = useRef<{ id: number; x: number; from: number; share: number } | null>(null);
  const hint = useRef(0);

  const show = useCallback((next: number) => {
    share.current = between(next, 0, 1);
    const [element, now] = [frame.current, placed.current];
    if (!element || !now) return;
    const { x, width } = now.panel;
    const along = direction > 0 ? share.current : 1 - share.current;
    const cut = x - PAST + along * (width + 2 * PAST);
    element.style.setProperty('--cut', `${cut.toFixed(2)}px`);
    alignAt(now.pairs, cut);
    grip.current?.setAttribute('aria-valuenow', String(Math.round(share.current * 100)));
  }, [direction]);

  /** Puts both layers on the plan. A hand that holds the seam goes on from where it is now. */
  const settle = useCallback((element: HTMLElement) => {
    placed.current = place(element);
    show(share.current);
    const held = drag.current;
    if (held) drag.current = { ...held, from: held.x, share: share.current };
  }, [show]);

  useLayoutEffect(() => {
    const element = frame.current;
    if (!element) return;
    const words = Array.from(element.querySelectorAll<HTMLElement>('.layer .word'));
    words.forEach((word) => word.getAnimations().forEach((animation) => animation.cancel()));
    const from = before.current;
    before.current = null;
    const travels = Boolean(from) && !still;
    element.toggleAttribute('data-moving', travels);
    element.toggleAttribute('data-carried', travels);
    settle(element);
    if (!from || !travels) return;

    // Each word starts at the size and place of the word it takes over from. The structure has the same words.
    const to = wordBoxes(element);
    const old = takeOver(from, to);
    words.forEach((word, index) => {
      const order = index % to.length;
      const [a, b] = [old[order], to[order].box];
      const size = a.height / b.height;
      const [x, y] = [a.left + a.width / 2 - b.left - b.width / 2, a.top + a.height / 2 - b.top - b.height / 2];
      word.animate([{ transform: `translate(${x}px, ${y}px) scale(${size})` }, { transform: 'none' }], TRAVEL);
    });
    const end = window.setTimeout(() => {
      element.removeAttribute('data-moving');
      element.removeAttribute('data-carried');
      // The room may have changed on the way, or the typeface of this look arrived.
      settle(element);
    }, TRAVEL.duration + 60);
    return () => window.clearTimeout(end);
  }, [look, sample, still, settle]);

  // The plan changes with the room there is, and when a typeface arrives.
  useEffect(() => {
    const element = frame.current;
    if (!element) return;
    let size = '';
    const again = () => {
      if (!element.hasAttribute('data-moving')) settle(element);
    };
    const room = new ResizeObserver(() => {
      const next = `${element.clientWidth} ${element.clientHeight}`;
      if (next === size) return;
      size = next;
      again();
    });
    room.observe(element);
    document.fonts?.addEventListener?.('loadingdone', again);
    return () => {
      room.disconnect();
      document.fonts?.removeEventListener?.('loadingdone', again);
    };
  }, [settle]);

  const stopHint = useCallback(() => {
    cancelAnimationFrame(hint.current);
    hint.current = -1;
  }, []);

  // Once, when the screen is first seen, the seam moves a little by itself: it can be dragged.
  useEffect(() => {
    const element = frame.current;
    if (!element || still || hint.current < 0) return;
    let begin = 0;
    const step = (now: number) => {
      begin ||= now;
      const t = (now - begin - 500) / 1500;
      if (t > 0) show(START + 0.14 * Math.sin(Math.PI * between(t, 0, 1)) ** 2);
      hint.current = t < 1 ? requestAnimationFrame(step) : -1;
    };
    const seen = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      seen.disconnect();
      if (hint.current === 0) hint.current = requestAnimationFrame(step);
    }, { threshold: 0.6 });
    seen.observe(element);
    return () => {
      seen.disconnect();
      if (hint.current > 0) {
        cancelAnimationFrame(hint.current);
        hint.current = 0;
      }
    };
  }, [still, show]);

  const remember = useCallback(() => {
    stopHint();
    if (frame.current) before.current = wordBoxes(frame.current);
  }, [stopHint]);

  /** The seam can be taken anywhere on the screen. It moves with the hand and never jumps to it. */
  const hold = useMemo(() => {
    const move = (next: number) => {
      stopHint();
      frame.current?.removeAttribute('data-carried');
      show(next);
    };
    const release = (event: PointerEvent<HTMLElement>) => {
      if (drag.current?.id !== event.pointerId) return;
      drag.current = null;
      frame.current?.removeAttribute('data-held');
    };
    return {
      onPointerDown(event: PointerEvent<HTMLElement>) {
        if (event.button !== 0 || drag.current) return;
        stopHint();
        drag.current = { id: event.pointerId, x: event.clientX, from: event.clientX, share: share.current };
        event.currentTarget.setPointerCapture(event.pointerId);
        event.currentTarget.toggleAttribute('data-held', true);
      },
      onPointerMove(event: PointerEvent<HTMLElement>) {
        const [held, now] = [drag.current, placed.current];
        if (!now || held?.id !== event.pointerId || event.clientX === held.x) return;
        held.x = event.clientX;
        move(held.share + ((event.clientX - held.from) * direction) / (now.panel.width + 2 * PAST));
      },
      onPointerUp: release,
      onPointerCancel: release,
      onKeyDown(event: KeyboardEvent<HTMLElement>) {
        if (event.target !== grip.current || event.altKey || event.ctrlKey || event.metaKey) return;
        const by = event.shiftKey ? 0.1 : 0.02;
        const next = {
          ArrowRight: share.current + by * direction, ArrowLeft: share.current - by * direction,
          ArrowUp: share.current + by, ArrowDown: share.current - by,
          PageUp: share.current + 0.1, PageDown: share.current - 0.1, Home: 0, End: 1,
        }[event.key];
        if (next === undefined) return;
        event.preventDefault();
        move(next);
      },
    };
  }, [direction, show, stopHint]);

  return { frame, grip, remember, hold };
}
