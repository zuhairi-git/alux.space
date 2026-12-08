'use client';

import { useCallback, useSyncExternalStore } from 'react';

/**
 * Prototype state lives in the address (`?tab=…&theme=…`).
 *
 * That gives three things for the price of one: a view can be linked to,
 * switching between iOS and Android keeps the visitor's place, and two devices
 * shown side by side can follow each other.
 *
 * The address is the single source of truth. Writing replaces the current
 * history entry, so moving around inside a prototype does not fill up Back.
 */

const CHANGE = 'alux:device-state';

type Patch = Record<string, string | null>;

function post(patch: Patch) {
  const message = { type: CHANGE, patch };
  const origin = window.location.origin;
  // Up, when this app runs inside a frame of the studio.
  if (window.parent !== window) window.parent.postMessage(message, origin);
  // Down, to a second device the studio is showing beside this one.
  document
    .querySelectorAll<HTMLIFrameElement>('iframe[data-device-sync]')
    .forEach((frame) => frame.contentWindow?.postMessage(message, origin));
}

/** Write one or more parameters. `null` removes a parameter. */
export function writeDeviceParams(patch: Patch, options: { broadcast?: boolean } = {}) {
  const url = new URL(window.location.href);
  let changed = false;
  for (const [key, value] of Object.entries(patch)) {
    if (url.searchParams.get(key) === value) continue;
    if (value === null) url.searchParams.delete(key);
    else url.searchParams.set(key, value);
    changed = true;
  }
  if (!changed) return;
  window.history.replaceState(null, '', url);
  window.dispatchEvent(new Event(CHANGE));
  if (options.broadcast !== false) post(patch);
}

let listening = false;

function listenForOtherDevices() {
  if (listening) return;
  listening = true;
  window.addEventListener('message', (event) => {
    if (event.origin !== window.location.origin) return;
    const data = event.data as { type?: string; patch?: Patch } | null;
    if (!data || data.type !== CHANGE || !data.patch) return;
    // Apply without echoing it back, or two devices would talk forever.
    writeDeviceParams(data.patch, { broadcast: false });
  });
}

function subscribe(onChange: () => void) {
  listenForOtherDevices();
  window.addEventListener(CHANGE, onChange);
  window.addEventListener('popstate', onChange);
  return () => {
    window.removeEventListener(CHANGE, onChange);
    window.removeEventListener('popstate', onChange);
  };
}

/**
 * One parameter of the address, limited to a known set of values.
 * Anything else in the address (a typo, an old link) falls back to `fallback`.
 */
export function useDeviceParam<T extends string>(
  key: string,
  allowed: readonly T[],
  fallback: T | (() => T)
): [T, (value: T) => void] {
  const resolveFallback = () => (typeof fallback === 'function' ? fallback() : fallback);

  const value = useSyncExternalStore(
    subscribe,
    () => {
      const raw = new URLSearchParams(window.location.search).get(key);
      return raw !== null && (allowed as readonly string[]).includes(raw) ? (raw as T) : resolveFallback();
    },
    () => (typeof fallback === 'function' ? allowed[0] : fallback)
  );

  const set = useCallback((next: T) => writeDeviceParams({ [key]: next }), [key]);

  return [value, set];
}

/** The parameters that describe a prototype's state, without `embed`. */
export function currentDeviceQuery(): string {
  const params = new URLSearchParams(window.location.search);
  params.delete('embed');
  params.delete('chrome');
  const query = params.toString();
  return query ? `?${query}` : '';
}

// ── Light and dark ───────────────────────────────────────────────────────────

export type DeviceScheme = 'light' | 'dark';
export const DEVICE_SCHEMES: readonly DeviceScheme[] = ['light', 'dark'];

const SCHEME_KEY = 'alux:device-scheme';

/**
 * Where a prototype starts when the address does not say: the visitor's last
 * choice, otherwise whichever of light and dark the site around it is using.
 */
function initialScheme(): DeviceScheme {
  try {
    const stored = window.localStorage.getItem(SCHEME_KEY);
    if (stored === 'light' || stored === 'dark') return stored;
  } catch {
    // Storage can be unavailable (private mode, embedded contexts).
  }
  return document.documentElement.classList.contains('theme-light') ? 'light' : 'dark';
}

export function useDeviceScheme(): [DeviceScheme, (scheme: DeviceScheme) => void] {
  const [scheme, setParam] = useDeviceParam<DeviceScheme>('theme', DEVICE_SCHEMES, initialScheme);
  const set = useCallback(
    (next: DeviceScheme) => {
      try {
        window.localStorage.setItem(SCHEME_KEY, next);
      } catch {
        // Not remembered; the address still carries it.
      }
      setParam(next);
    },
    [setParam]
  );
  return [scheme, set];
}

export const DEVICE_GLASS_EFFECTS = ['frosted', 'clear', 'solid'] as const;
export type DeviceGlassEffect = (typeof DEVICE_GLASS_EFFECTS)[number];

export const NAVBAR_TRANSPARENCIES = ['auto', '0', '10', '20', '30'] as const;
export type NavbarTransparency = (typeof NAVBAR_TRANSPARENCIES)[number];

function useRememberedAppearanceParam<T extends string>(
  param: string,
  storageKey: string,
  options: readonly [T, ...T[]],
) {
  const [value, setParam] = useDeviceParam(param, options, () => {
    try {
      const stored = window.localStorage.getItem(storageKey);
      return options.find((option) => option === stored) ?? options[0];
    } catch {
      return options[0];
    }
  });
  const set = useCallback(
    (next: T) => {
      try {
        window.localStorage.setItem(storageKey, next);
      } catch {
        // The address still carries the setting.
      }
      setParam(next);
    },
    [setParam, storageKey]
  );
  return [value, set] as const;
}

export function useDeviceGlassEffect() {
  return useRememberedAppearanceParam('glass', 'alux:device-glass', DEVICE_GLASS_EFFECTS);
}

export function useNavbarTransparency() {
  return useRememberedAppearanceParam('navTransparency', 'alux:device-navbar-transparency', NAVBAR_TRANSPARENCIES);
}

export function navbarOpacity(transparency: NavbarTransparency) {
  return transparency === 'auto' ? undefined : `${100 - Number(transparency)}%`;
}

// ── Text size ────────────────────────────────────────────────────────────────

/**
 * The app's text size: Dynamic Type on iOS, Font size on Android. Three steps
 * are enough to show that every screen reflows; the platform type scale is
 * multiplied, so the roles keep their relationships.
 */
export type DeviceTextSize = 'default' | 'large' | 'xlarge';
export const DEVICE_TEXT_SIZES: readonly DeviceTextSize[] = ['default', 'large', 'xlarge'];
export const DEVICE_TEXT_SCALE: Record<DeviceTextSize, number> = { default: 1, large: 1.12, xlarge: 1.24 };

const TEXT_KEY = 'alux:device-text';

/**
 * Where a prototype starts when the address does not say: the visitor's last
 * choice, otherwise the text size their browser is set to. Someone who reads
 * the web at 20px gets the larger step without asking for it.
 */
function initialTextSize(): DeviceTextSize {
  try {
    const stored = window.localStorage.getItem(TEXT_KEY);
    if (stored === 'default' || stored === 'large' || stored === 'xlarge') return stored;
  } catch {
    // Storage can be unavailable (private mode, embedded contexts).
  }
  const probe = document.createElement('span');
  probe.style.cssText = 'position:absolute;visibility:hidden;font-size:medium';
  document.body.appendChild(probe);
  const system = parseFloat(getComputedStyle(probe).fontSize) / 16;
  probe.remove();
  if (system >= 1.2) return 'xlarge';
  if (system >= 1.08) return 'large';
  return 'default';
}

let cachedInitialTextSize: DeviceTextSize | null = null;

export function useDeviceTextSize(): [DeviceTextSize, (size: DeviceTextSize) => void] {
  const [size, setParam] = useDeviceParam<DeviceTextSize>('text', DEVICE_TEXT_SIZES, () => {
    // Measured once: the fallback is read on every render.
    if (cachedInitialTextSize === null) cachedInitialTextSize = initialTextSize();
    return cachedInitialTextSize;
  });
  const set = useCallback(
    (next: DeviceTextSize) => {
      try {
        window.localStorage.setItem(TEXT_KEY, next);
      } catch {
        // Not remembered; the address still carries it.
      }
      cachedInitialTextSize = next;
      setParam(next);
    },
    [setParam]
  );
  return [size, set];
}
