'use client';

import { useEffect, useRef, type RefObject } from 'react';
import { stepDownMotion, useMotionLevel, type MotionLevel } from './motion';

/** A point where a fraction of the element meets a fraction of the viewport. */
type Edge = readonly [element: number, viewport: number];

/** 0 when the element starts to hold the screen, 1 when it lets go. For sticky stages. */
export const PIN: readonly [Edge, Edge] = [[0, 0], [1, 1]];
/** 0 when the element enters from below, 1 when it has left at the top. */
export const PASS: readonly [Edge, Edge] = [[0, 1], [1, 0]];
/** 0 when the element enters from below, 1 when its middle reaches the middle of the screen. */
export const ARRIVE: readonly [Edge, Edge] = [[0, 1], [0.5, 0.5]];

type Follower = {
  element: HTMLElement;
  range: readonly [Edge, Edge];
  settle: number;
  start: number;
  length: number;
  value: number;
  near: boolean;
  render: (progress: number) => void;
};

const followers = new Set<Follower>();
let frame = 0;
let last = 0;
let slowFrames = 0;
let movingFrames = 0;

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

/** Layout position, unaffected by sticky offsets or transforms on ancestors that are at rest. */
function measure(follower: Follower) {
  const { element, range: [from, to] } = follower;
  const top = element.getBoundingClientRect().top + window.scrollY;
  const height = element.offsetHeight;
  const viewport = window.innerHeight;
  follower.start = top + height * from[0] - viewport * from[1];
  follower.length = Math.max(1, top + height * to[0] - viewport * to[1] - follower.start);
}

function tick(now: number) {
  frame = 0;
  const delta = last ? Math.min(100, now - last) : 16;
  let moving = false;
  for (const follower of followers) {
    const target = clamp01((window.scrollY - follower.start) / follower.length);
    if (!follower.near && (target === 0 || target === 1) && follower.value === target) continue;
    const gap = target - follower.value;
    // Movements shorter than half a pixel are finished.
    if (Math.abs(gap) * follower.length < 0.5) {
      if (gap !== 0) { follower.value = target; follower.render(target); }
      continue;
    }
    follower.value += gap * (follower.settle ? 1 - Math.exp(-delta / follower.settle) : 1);
    follower.render(follower.value);
    moving = true;
  }
  // Watch real frame times while walking and step down if the device can't keep up.
  if (moving && last) {
    movingFrames += 1;
    if (delta > 30) slowFrames += 1;
    if (movingFrames >= 90) {
      if (slowFrames > 45) stepDownMotion();
      movingFrames = 0;
      slowFrames = 0;
    }
  }
  if (moving) { last = now; frame = requestAnimationFrame(tick); } else { last = 0; }
}

function wake() {
  if (!frame) frame = requestAnimationFrame(tick);
}

function remeasure() {
  followers.forEach(measure);
  wake();
}

let bodyObserver: ResizeObserver | null = null;

function follow(follower: Follower) {
  measure(follower);
  follower.value = clamp01((window.scrollY - follower.start) / follower.length);
  follower.render(follower.value);
  followers.add(follower);
  if (followers.size === 1) {
    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('resize', remeasure);
    bodyObserver = new ResizeObserver(remeasure);
    bodyObserver.observe(document.body);
  }
  const visibility = new IntersectionObserver(([entry]) => { follower.near = entry.isIntersecting; wake(); }, { rootMargin: '50%' });
  visibility.observe(follower.element);
  return () => {
    followers.delete(follower);
    visibility.disconnect();
    if (!followers.size) {
      window.removeEventListener('scroll', wake);
      window.removeEventListener('resize', remeasure);
      bodyObserver?.disconnect();
      cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
    }
  };
}

/**
 * Calls `render` with 0…1 as the element moves through `range`. Scrolling stays the
 * browser's own; this only reads it. Nothing runs at the "still" level: `render` gets
 * null once, so the caller can clear whatever it set.
 *
 * Write transforms and custom properties directly from `render`. Don't set React state.
 */
export function useScrollProgress(
  ref: RefObject<HTMLElement | null>,
  render: (progress: number | null, level: MotionLevel) => void,
  { range = PIN, settle = 90, enabled = true }: { range?: readonly [Edge, Edge]; settle?: number; enabled?: boolean } = {},
) {
  const level = useMotionLevel();
  const latest = useRef(render);
  useEffect(() => { latest.current = render; });

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (level === 'still' || !enabled) {
      latest.current(null, level);
      return;
    }
    return follow({
      element, range, settle, start: 0, length: 1, value: 0, near: true,
      render: (progress) => latest.current(progress, level),
    });
  }, [ref, level, enabled, range, settle]);
}
