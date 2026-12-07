import React from 'react';
import type { DeviceOS, DevicePalette, DeviceTourContent, PlatformTab } from '../kit';
import type { TabKey } from './data';

/**
 * Lanes — the Workflow Platform's mobile app (REDESIGN_STRATEGY.md §5.4).
 *
 * Inside the frame the product has its own name, mark, palette and people.
 * Nothing here comes from the site: not its accent, not its themes, and not
 * its author, who used to appear as the signed-in user.
 */

export const APP_ID = 'workflow';
export const APP_NAME = 'Lanes';

/** Cobalt, the project's accent family (§5.3), tuned for each platform and scheme. */
export const palette: DevicePalette = {
  ios: {
    light: { accent: '#1f4fd8', fill: '#1f4fd8', onFill: '#ffffff' },
    dark: { accent: '#93b3ff', fill: '#3d6bf0', onFill: '#ffffff' },
  },
  android: {
    light: { accent: '#1a45c2', fill: '#1a45c2', onFill: '#ffffff' },
    dark: { accent: '#b3c5ff', fill: '#b3c5ff', onFill: '#002a78' },
  },
};

/** The signed-in user. Fictional, like everyone else in the app. */
export const user = {
  name: 'Noor Hale',
  initials: 'NH',
  role: 'Platform Lead',
  email: 'noor@lanes.example',
};

/** Three lanes of work, offset: the project's motif (§5.3). */
export function LanesMark({ size = 56 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 56 56" role="img" aria-label={APP_NAME}>
      <rect width="56" height="56" rx="14" style={{ fill: 'var(--d-accent-fill)' }} />
      <g style={{ fill: 'var(--d-on-accent)' }}>
        <rect x="12" y="15" width="24" height="6" rx="3" />
        <rect x="20" y="25" width="24" height="6" rx="3" opacity="0.8" />
        <rect x="12" y="35" width="18" height="6" rx="3" opacity="0.6" />
      </g>
    </svg>
  );
}

export const tabs: PlatformTab<TabKey>[] = [
  { key: 'dashboard', icon: 'space_dashboard', label: 'Home' },
  { key: 'workspaces', icon: 'workspaces', label: 'Spaces' },
  { key: 'copilot', icon: 'auto_awesome', label: 'Copilot' },
  { key: 'notifications', icon: 'notifications', label: 'Alerts', badge: 1 },
  { key: 'profile', icon: 'person', label: 'Profile' },
];

/** Screen titles. The two platforms name the same places slightly differently. */
export const titles: Record<DeviceOS, Record<TabKey, string>> = {
  ios: { dashboard: 'Today', workspaces: 'Spaces', copilot: 'Copilot', notifications: 'Alerts', profile: 'Profile' },
  android: {
    dashboard: 'Today',
    workspaces: 'Workspaces',
    copilot: 'Copilot',
    notifications: 'Notifications',
    profile: 'Profile',
  },
};

export const tour: DeviceTourContent = {
  name: APP_NAME,
  tagline: 'Your team’s workspaces, documents and decisions in one place, with a Copilot that has read them.',
  mark: <LanesMark />,
  features: [
    { icon: 'space_dashboard', label: 'Home', desc: 'A morning briefing, your busiest workspaces and what the team just did.' },
    { icon: 'workspaces', label: 'Spaces', desc: 'Every workspace with its documents, people and activity.' },
    { icon: 'auto_awesome', label: 'Copilot', desc: 'Answers grounded in your workspaces, with the sources shown.' },
    { icon: 'notifications', label: 'Alerts', desc: 'Overdue reviews and sprint reminders, most urgent first.' },
    { icon: 'person', label: 'Profile', desc: 'Your stats, and light or dark appearance.' },
  ],
  tips: [
    { icon: 'query_stats', title: 'Ask about your team', body: '“Which workspaces are most active?” or “Who needs a review reminder?”' },
    { icon: 'edit_document', title: 'Surface decisions', body: 'Copilot reads workspace documents and lists open items and blockers.' },
    { icon: 'schedule', title: 'Stay ahead of deadlines', body: '“What is due this sprint?” gives a prioritised rundown across workspaces.' },
  ],
};
