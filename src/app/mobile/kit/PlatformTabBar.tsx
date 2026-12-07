'use client';

import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Glyph, useDevice } from './DeviceApp';

export interface PlatformTab<T extends string = string> {
  key: T;
  icon: string;
  label: string;
  /** A count shown on the tab, such as unread alerts. */
  badge?: number;
}

interface PlatformTabBarProps<T extends string> {
  tabs: PlatformTab<T>[];
  active: T;
  onSelect: (tab: T) => void;
  /** Names the tab list for assistive technology. */
  label: string;
  /** Prefix shared with the panel: tab ids are `${idBase}-tab-${key}`. */
  idBase: string;
}

export const tabId = (idBase: string, key: string) => `${idBase}-tab-${key}`;
export const tabPanelId = (idBase: string) => `${idBase}-panel`;

/**
 * The app's main navigation.
 *
 * iOS: a floating glass capsule above the home indicator; the selected tab
 * sits in a lens that slides between tabs.
 *
 * Android: a full-width navigation bar; the selected tab's icon sits in a
 * 64 × 32 pill and its label is set heavier.
 *
 * Both are a tab list: one stop in the Tab order, Left and Right move between
 * tabs, Home and End jump to the ends, and the current tab is announced.
 */
export function PlatformTabBar<T extends string>({ tabs, active, onSelect, label, idBase }: PlatformTabBarProps<T>) {
  const { os } = useDevice();
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});

  const move = (event: React.KeyboardEvent, index: number) => {
    const last = tabs.length - 1;
    const rtl = getComputedStyle(event.currentTarget).direction === 'rtl';
    let next = -1;
    if (event.key === 'ArrowRight') next = rtl ? index - 1 : index + 1;
    else if (event.key === 'ArrowLeft') next = rtl ? index + 1 : index - 1;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = last;
    else return;
    event.preventDefault();
    if (next < 0) next = last;
    if (next > last) next = 0;
    const tab = tabs[next];
    onSelect(tab.key);
    refs.current[tab.key]?.focus();
  };

  const lensSpring =
    os === 'ios'
      ? { type: 'spring' as const, stiffness: 420, damping: 32, mass: 0.8 }
      : { type: 'spring' as const, stiffness: 440, damping: 26, mass: 0.7 };

  return (
    <div className="dk-tabbar" role="tablist" aria-label={label}>
      {tabs.map((tab, index) => {
        const selected = tab.key === active;
        const lens = selected && (
          <motion.span className="dk-tab-lens" layoutId={`${idBase}-lens`} transition={lensSpring} aria-hidden="true" />
        );
        return (
          <button
            key={tab.key}
            ref={(node) => {
              refs.current[tab.key] = node;
            }}
            type="button"
            role="tab"
            id={tabId(idBase, tab.key)}
            aria-selected={selected}
            aria-controls={tabPanelId(idBase)}
            tabIndex={selected ? 0 : -1}
            className="dk-tab"
            onClick={() => onSelect(tab.key)}
            onKeyDown={(event) => move(event, index)}
          >
            {os === 'ios' && lens}
            <span className="dk-tab-icon">
              {os === 'android' && lens}
              <span className="relative inline-flex">
                <Glyph name={tab.icon} size={os === 'ios' ? 22 : 24} className={selected ? 'fa-swap-opacity' : ''} />
                {tab.badge ? (
                  <span className="dk-tab-badge dt-micro dt-num" aria-hidden="true">
                    {tab.badge}
                  </span>
                ) : null}
              </span>
            </span>
            <span className={`dk-tab-label ${os === 'ios' ? 'dt-micro' : 'dt-caption'}`}>{tab.label}</span>
            {tab.badge ? <span className="d-sr">, {tab.badge} new</span> : null}
          </button>
        );
      })}
    </div>
  );
}
