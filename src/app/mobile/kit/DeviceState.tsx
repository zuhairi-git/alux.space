'use client';

import React, { useEffect, useState } from 'react';
import { Glyph } from './DeviceApp';
import { PlatformButton } from './PlatformControl';

/**
 * The states a screen is in when it is not simply showing its content:
 * waiting for it, having none, or having failed to get it.
 */

/**
 * Nothing to show. Says why in one line, and offers the one thing that would
 * change that. Announced, because it usually replaces a list after a search.
 */
export function DeviceEmpty({
  icon,
  title,
  body,
  action,
  onAction,
  tone = 'neutral',
}: {
  icon: string;
  title: string;
  body?: string;
  action?: string;
  onAction?: () => void;
  /** `error` when the content failed to arrive rather than not existing. */
  tone?: 'neutral' | 'error';
}) {
  return (
    <div className="dk-empty" data-tone={tone} role={tone === 'error' ? 'alert' : 'status'}>
      <span className="dk-empty-icon">
        <Glyph name={icon} size={28} />
      </span>
      <h3 className="dt-headline">{title}</h3>
      {body && <p className="dt-callout d-fg2">{body}</p>}
      {action && (
        <PlatformButton variant={tone === 'error' ? 'filled' : 'tinted'} onPress={onAction}>
          {action}
        </PlatformButton>
      )}
    </div>
  );
}

/**
 * A placeholder the shape of what is coming. Decorative: the region that is
 * loading carries `aria-busy`, and its content is announced when it lands.
 */
export function DeviceSkeleton({
  width = '100%',
  height = 16,
  radius,
  className = '',
}: {
  width?: number | string;
  height?: number | string;
  radius?: number;
  className?: string;
}) {
  return (
    <span
      className={`dk-skeleton ${className}`.trim()}
      style={{ inlineSize: width, blockSize: height, borderRadius: radius }}
      aria-hidden="true"
    />
  );
}

/**
 * A prototype has no network, so loading is staged: whenever `key` changes,
 * `true` for a moment, as it would be while a real app fetched. With reduced
 * motion the wait is skipped, since it exists only to show the state.
 */
export function useStagedLoad(key: string | number, ms = 520): boolean {
  const [loadedKey, setLoadedKey] = useState(key);

  useEffect(() => {
    if (loadedKey === key) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setLoadedKey(key);
      return;
    }
    const timer = setTimeout(() => setLoadedKey(key), ms);
    return () => clearTimeout(timer);
  }, [key, loadedKey, ms]);

  return loadedKey !== key;
}
