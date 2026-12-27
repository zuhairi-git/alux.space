'use client';

import { useSyncExternalStore } from 'react';
import { getAmbient, setAmbient, subscribeAmbient } from '@/worlds/store';
import { COARSE_QUERY, MOTION_STORAGE_KEY, REDUCED_QUERY } from './motion-script';

/**
 * Three levels of motion, published as <html data-motion="…"> before the first paint.
 *
 *   full   a desktop with a mouse
 *   light  phones, tablets, or a device that struggled to keep up
 *   still  reduced motion, or the visitor turned motion off
 *
 * Without JavaScript the attribute is absent and every page is laid out as "still".
 * The pause in the World Explorer (src/worlds/store.ts) is the same switch: turning
 * either one off or on does it for both.
 */
export type MotionLevel = 'full' | 'light' | 'still';

const listeners = new Set<() => void>();
let steppedDown = false;
let watching = false;
let sessionChoice: string | null = null;

function stored() {
  try {
    return localStorage.getItem(MOTION_STORAGE_KEY);
  } catch {
    return null;
  }
}

function remember(choice: 'on' | 'off') {
  sessionChoice = choice;
  try {
    localStorage.setItem(MOTION_STORAGE_KEY, choice);
  } catch {
    // Storage is off: the choice lasts for this page only.
  }
}

function resolve(): MotionLevel {
  const choice = getAmbient() === 'paused' ? 'off' : sessionChoice ?? stored();
  if (choice === 'off' || (choice !== 'on' && window.matchMedia(REDUCED_QUERY).matches)) return 'still';
  return steppedDown || window.matchMedia(COARSE_QUERY).matches ? 'light' : 'full';
}

function publish() {
  const next = resolve();
  const root = document.documentElement;
  if (root.getAttribute('data-motion') === next) return;
  root.setAttribute('data-motion', next);
  listeners.forEach((listener) => listener());
}

/** Follows the device and the World Explorer, from the first use on. */
function watch() {
  if (watching || typeof window === 'undefined') return;
  watching = true;
  window.matchMedia(COARSE_QUERY).addEventListener('change', publish);
  window.matchMedia(REDUCED_QUERY).addEventListener('change', publish);
  subscribeAmbient(() => {
    remember(getAmbient() === 'paused' ? 'off' : 'on');
    publish();
  });
  // Another tab switched it.
  window.addEventListener('storage', ({ key, newValue }) => {
    if (key === MOTION_STORAGE_KEY && (newValue === 'on' || newValue === 'off')) setMotionPreference(newValue === 'on');
  });
}
watch();

function subscribe(listener: () => void) {
  listeners.add(listener);
  // React may have dropped what the head script wrote, and a page without that script has nothing yet.
  if (!document.documentElement.hasAttribute('data-motion')) publish();
  return () => {
    listeners.delete(listener);
  };
}

export function getMotionLevel(): MotionLevel {
  const value = document.documentElement.getAttribute('data-motion');
  return value === 'full' || value === 'light' ? value : 'still';
}

/** "still" while rendering on the server and hydrating, then the real level. */
export function useMotionLevel(): MotionLevel {
  return useSyncExternalStore(subscribe, getMotionLevel, () => 'still');
}

/** The visitor's own choice. It wins over the device setting in both directions. */
export function setMotionPreference(on: boolean) {
  remember(on ? 'on' : 'off');
  setAmbient(on ? 'on' : 'paused');
  publish();
}

/** Called by the scroll loop when frames drop. Lasts until the page is reloaded. */
export function stepDownMotion() {
  if (steppedDown) return;
  steppedDown = true;
  publish();
}
