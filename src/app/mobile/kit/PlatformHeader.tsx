'use client';

import React from 'react';
import { Glyph, useDevice } from './DeviceApp';

export interface HeaderAction {
  icon: string;
  /** What the button does, read by assistive technology. */
  label: string;
  onPress: () => void;
  /** A dot on the button: something is waiting behind it. */
  dot?: boolean;
}

interface PlatformHeaderProps {
  title: string;
  /** Leading control: on both platforms, usually the account avatar. */
  leading?: React.ReactNode;
  actions?: HeaderAction[];
}

/**
 * The bar at the top of a screen.
 *
 * iOS: a 44pt navigation bar with glass buttons and a large title beneath it.
 * When content scrolls under the bar, the large title gives way to a centred
 * inline title and the bar takes on its translucent material.
 *
 * Android: a 64dp top app bar. The title sits beside the leading control and
 * stays there; the bar changes tone when content scrolls under it.
 *
 * The title is the screen's one `h1` on both.
 */
export function PlatformHeader({ title, leading, actions = [] }: PlatformHeaderProps) {
  const { os, scrolled } = useDevice();

  const buttons = actions.length > 0 && (
    <div className="dk-header-actions">
      {actions.map((action) => (
        <button
          key={action.label}
          type="button"
          className="dk-header-btn"
          aria-label={action.label}
          onClick={action.onPress}
        >
          <Glyph name={action.icon} size={os === 'ios' ? 18 : 24} />
          {action.dot && <span className="dk-header-dot" aria-hidden="true" />}
        </button>
      ))}
    </div>
  );

  if (os === 'ios') {
    return (
      <header className="dk-header" data-scrolled={scrolled}>
        <div className="dk-header-bar">
          {leading}
          <span className="dk-header-inline dt-headline" aria-hidden="true">
            {title}
          </span>
          {buttons}
        </div>
        <h1 className="dk-header-large dt-display">{title}</h1>
      </header>
    );
  }

  return (
    <header className="dk-header" data-scrolled={scrolled}>
      <div className="dk-header-bar">
        {leading}
        <h1 className="dk-header-title dt-title">{title}</h1>
        {buttons}
      </div>
    </header>
  );
}
