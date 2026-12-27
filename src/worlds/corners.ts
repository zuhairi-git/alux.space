'use client';

import { useSyncExternalStore } from 'react';
import { CORNERS_STORAGE_KEY, DEFAULT_CORNERS } from './corners-script';

const listeners = new Set<() => void>();

const publish = (value: number) => {
  document.documentElement.style.setProperty('--corners', String(value / 100));
  listeners.forEach((listener) => listener());
};

export function setCorners(value: number) {
  const next = Math.min(100, Math.max(0, Math.round(value) || 0));
  try {
    localStorage.setItem(CORNERS_STORAGE_KEY, String(next));
  } catch {
    // Storage is off: the choice lasts for this page only.
  }
  publish(next);
}

const getCorners = () => {
  const chosen = document.documentElement.style.getPropertyValue('--corners');
  return chosen ? Math.round(Number(chosen) * 100) : DEFAULT_CORNERS;
};

function subscribe(listener: () => void) {
  // Another tab changed it.
  const onStorage = ({ key, newValue }: StorageEvent) => {
    if (key === CORNERS_STORAGE_KEY) publish(newValue === null ? DEFAULT_CORNERS : Math.min(100, Math.max(0, Number(newValue) || 0)));
  };
  listeners.add(listener);
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

export const useCorners = () => useSyncExternalStore(subscribe, getCorners, () => DEFAULT_CORNERS);
