'use client';

import { useCallback, useEffect, useRef, type RefObject } from 'react';
import { useMotionLevel } from '@/design-system/space/motion';
import type { Colours, Draw } from './types';

function coloursOf(element: Element): Colours {
  const style = getComputedStyle(element);
  const read = (name: string) => style.getPropertyValue(`--sc-${name}`).trim();
  return {
    ink: read('ink'), soft: read('ink-soft'), accent: read('accent'), onAccent: read('on-accent'), paper: read('wall'), shade: read('wall-shade'),
    trim: [read('trim-1'), read('trim-2'), read('trim-3')],
  };
}

/**
 * Looks after a canvas: its size and sharpness, the colours of the world, and when to draw.
 * It only draws while the canvas is on the screen and something moves, so an idea at rest costs nothing.
 * Call `wake` when something changed outside a frame. Everything `draw` needs lives in refs.
 */
export function useStage(canvas: RefObject<HTMLCanvasElement | null>, draw: Draw): () => void {
  const level = useMotionLevel();
  const latest = useRef(draw);
  const ask = useRef<() => void>(() => {});
  useEffect(() => {
    latest.current = draw;
    ask.current();
  });

  useEffect(() => {
    const element = canvas.current;
    // The processor draws: a canvas on a weak graphics card can lose its picture.
    const ctx = element?.getContext('2d', { willReadFrequently: true });
    if (!element || !ctx) return;
    let [width, height, frame, last, time, near] = [0, 0, 0, 0, 0, false];
    let colours = coloursOf(element);

    const tick = (now: number) => {
      frame = 0;
      if (!near || !width || !height || document.hidden) return;
      const step = last ? Math.min((now - last) / 1000, 0.05) : 0.016;
      time += step;
      ctx.clearRect(0, 0, width, height);
      const more = latest.current({ ctx, width, height, time, step, still: level === 'still', colours });
      last = more ? now : 0;
      if (more && !frame) frame = requestAnimationFrame(tick);
    };
    const wake = () => {
      frame ||= requestAnimationFrame(tick);
    };
    ask.current = wake;

    const size = new ResizeObserver(() => {
      width = element.clientWidth;
      height = element.clientHeight;
      const dense = Math.min(window.devicePixelRatio || 1, 2);
      element.width = Math.round(width * dense);
      element.height = Math.round(height * dense);
      ctx.setTransform(dense, 0, 0, dense, 0, 0);
      wake();
    });
    size.observe(element);
    const seen = new IntersectionObserver(([entry]) => {
      near = entry.isIntersecting;
      if (near) wake();
    }, { rootMargin: '10%' });
    seen.observe(element);
    const look = new MutationObserver(() => {
      colours = coloursOf(element);
      wake();
    });
    look.observe(document.documentElement, { attributes: true, attributeFilter: ['data-world', 'data-appearance', 'class'] });
    document.addEventListener('visibilitychange', wake);
    // Words on the canvas are measured again when their typeface has arrived.
    document.fonts?.ready.then(wake);
    document.fonts?.addEventListener?.('loadingdone', wake);
    return () => {
      ask.current = () => {};
      cancelAnimationFrame(frame);
      size.disconnect();
      seen.disconnect();
      look.disconnect();
      document.removeEventListener('visibilitychange', wake);
      document.fonts?.removeEventListener?.('loadingdone', wake);
    };
  }, [canvas, level]);

  return useCallback(() => ask.current(), []);
}

/** The typefaces of the page, for words on a canvas. */
export function faceOf(element: Element, role: 'heading' | 'body'): string {
  return getComputedStyle(element).getPropertyValue(`--font-${role}`).trim() || 'system-ui, sans-serif';
}
