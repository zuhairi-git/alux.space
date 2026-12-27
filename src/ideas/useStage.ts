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
      const step = last ? Math.min(Math.max((now - last) / 1000, 0.001), 0.05) : 0.016;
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

    let dense = 0;
    const fit = () => {
      const now = Math.min(window.devicePixelRatio || 1, 2);
      if (width === element.clientWidth && height === element.clientHeight && dense === now) return;
      [width, height, dense] = [element.clientWidth, element.clientHeight, now];
      element.width = Math.round(width * dense);
      element.height = Math.round(height * dense);
      ctx.setTransform(dense, 0, 0, dense, 0, 0);
      // A new size empties the canvas, so it is drawn at once: the next frame would come after an empty one.
      cancelAnimationFrame(frame);
      tick(performance.now());
    };
    const size = new ResizeObserver(fit);
    size.observe(element);
    // Another screen can be sharper while the canvas keeps its size.
    let screen: MediaQueryList;
    const onScreen = () => {
      screen = window.matchMedia(`(resolution: ${window.devicePixelRatio || 1}dppx)`);
      screen.addEventListener('change', onScreen, { once: true });
      fit();
    };
    onScreen();
    const seen = new IntersectionObserver((entries) => {
      // After a quick look away and back there are two at once: the last one is true.
      near = entries[entries.length - 1].isIntersecting;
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
      screen.removeEventListener('change', onScreen);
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
