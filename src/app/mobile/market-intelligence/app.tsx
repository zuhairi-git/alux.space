import React from 'react';
import type { DeviceOS, DevicePalette, DeviceTourContent, PlatformTab } from '../kit';
import type { TabKey } from './data';

/**
 * Meridian — the Market Intelligence mobile app (REDESIGN_STRATEGY.md §5.4).
 *
 * An institutional terminal that fits in a hand: amber on graphite, figures
 * set in tabular monospace, and a sparkline as its motif (§5.3). Inside the
 * frame it has its own name, mark, palette and people; nothing comes from the
 * site, whose author used to be the signed-in user.
 */

export const APP_ID = 'market-intelligence';
export const APP_NAME = 'Meridian';

/**
 * Amber, tuned per platform and scheme. As text it holds at least 5.5:1 on
 * every surface it can sit on; as a fill it carries near-black text on iOS
 * and follows Material's primary / on-primary pairing on Android.
 */
export const palette: DevicePalette = {
  ios: {
    light: { accent: '#8a5200', fill: '#f0a01c', onFill: '#231500' },
    dark: { accent: '#ffb84d', fill: '#f5a524', onFill: '#231500' },
  },
  android: {
    light: { accent: '#7d5200', fill: '#7d5200', onFill: '#ffffff' },
    dark: { accent: '#ffb95c', fill: '#ffb95c', onFill: '#452b00' },
  },
};

/** The signed-in user. Fictional, like everyone else in the app. */
export const user = {
  name: 'Dana Okafor',
  initials: 'DO',
  role: 'Portfolio Analyst',
  email: 'dana@meridian.example',
};

/** A price line that ends on a point: the project's motif (§5.3). */
export function MeridianMark({ size = 56 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 56 56" role="img" aria-label={APP_NAME}>
      <rect width="56" height="56" rx="14" style={{ fill: 'var(--d-accent-fill)' }} />
      <polyline
        points="11,36 19,29 25,33 33,20 39,25 45,16"
        fill="none"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ stroke: 'var(--d-on-accent)' }}
      />
      <circle cx="45" cy="16" r="4.5" style={{ fill: 'var(--d-on-accent)' }} />
    </svg>
  );
}

export const tabs: PlatformTab<TabKey>[] = [
  { key: 'dashboard', icon: 'space_dashboard', label: 'Home' },
  { key: 'markets', icon: 'candlestick_chart', label: 'Markets' },
  { key: 'copilot', icon: 'auto_awesome', label: 'Copilot' },
  { key: 'alerts', icon: 'notifications', label: 'Alerts' },
  { key: 'profile', icon: 'person', label: 'Profile' },
];

/** Screen titles. The two platforms name the same places slightly differently. */
export const titles: Record<DeviceOS, Record<TabKey, string>> = {
  ios: { dashboard: 'Today', markets: 'Markets', copilot: 'Copilot', alerts: 'Alerts', profile: 'My Space' },
  android: { dashboard: 'Today', markets: 'Markets', copilot: 'Copilot', alerts: 'Alerts', profile: 'My space' },
};

export const tour: DeviceTourContent = {
  name: APP_NAME,
  tagline: 'Live prices, a Copilot that cites what it read, and alerts for the moves you care about.',
  mark: <MeridianMark />,
  features: [
    { icon: 'space_dashboard', label: 'Home', desc: 'Your portfolio, a morning briefing, your watchlist and the day’s movers.' },
    { icon: 'candlestick_chart', label: 'Markets', desc: 'Indices, charts you can scrub, a sector heatmap and every ticker.' },
    { icon: 'auto_awesome', label: 'Copilot', desc: 'Research answers with the sources and a confidence figure attached.' },
    { icon: 'notifications', label: 'Alerts', desc: 'Market alerts by urgency, and price alerts you set yourself.' },
    { icon: 'person', label: 'Profile', desc: 'Performance, sentiment, notification settings and appearance.' },
  ],
  tips: [
    { icon: 'chat', title: 'Ask in plain English', body: '“Why did NVDA move today?” or “Summarise the last earnings call.”' },
    { icon: 'source', title: 'Check the sources', body: 'Every answer lists the filings and transcripts it was written from.' },
    { icon: 'notifications_active', title: 'Set a price alert', body: 'Open any ticker and choose Add alert to be told when it crosses a price.' },
  ],
};
