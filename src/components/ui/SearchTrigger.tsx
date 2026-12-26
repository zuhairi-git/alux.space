'use client';

import React, { useSyncExternalStore } from 'react';
import Icon from './Icon';
import { triggerCommandMenu } from './command-menu-event';

type SearchTriggerVariant = 'compact' | 'field';

interface SearchTriggerProps {
  /** `compact` for toolbars, `field` for a full-width omnibar that reads as an input. */
  variant?: SearchTriggerVariant;
  /** The compact variant's label, and part of the field's accessible name. */
  label: string;
  /** The field variant's visible prompt. */
  placeholder?: string;
  /** Extra classes for the compact label. Hide it with `sr-only`, not `hidden`: it names the button. */
  labelClassName?: string;
  className?: string;
  onClick?: () => void;
}

const noopSubscribe = () => () => {};

function isApplePlatform() {
  const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
  const platform = nav.userAgentData?.platform || nav.platform || nav.userAgent;
  return /mac|iphone|ipad|ipod/i.test(platform);
}

/**
 * The command menu opens with ⌘K on Apple platforms and Ctrl+K elsewhere;
 * show the one that works on this device. The server render (and hydration)
 * uses ⌘K, then the client corrects it.
 */
export function useCommandShortcutLabel() {
  return useSyncExternalStore(
    noopSubscribe,
    () => (isApplePlatform() ? '⌘K' : 'Ctrl K'),
    () => '⌘K',
  );
}

/**
 * Opens the command menu. Every world restyles it through the
 * `.search-trigger` hook (base styles in src/design-system/controls.css).
 */
export default function SearchTrigger({
  variant = 'compact',
  label,
  placeholder,
  labelClassName = '',
  className = '',
  onClick,
}: SearchTriggerProps) {
  const shortcut = useCommandShortcutLabel();
  const isField = variant === 'field';

  return (
    <button
      type="button"
      onClick={onClick ?? triggerCommandMenu}
      aria-keyshortcuts="Meta+K Control+K"
      className={`search-trigger search-trigger--${variant} ${className}`.trim()}
    >
      <Icon name="search" size={isField ? 'sm' : 'xs'} className="search-trigger__icon" />
      {isField ? (
        <span className="search-trigger__placeholder">
          <span className="sr-only">{label}: </span>
          {placeholder ?? label}
        </span>
      ) : (
        <span className={`search-trigger__label ${labelClassName}`.trim()}>{label}</span>
      )}
      <kbd aria-hidden="true" className="search-trigger__kbd">
        {shortcut}
      </kbd>
    </button>
  );
}
