import React from 'react';
import type { DeviceOS, DevicePalette, DeviceTourContent, PlatformTab } from '../kit';
import type { TabKey } from './data';

/**
 * Stride — the Career Coach's mobile app (REDESIGN_STRATEGY.md §5.4).
 *
 * Inside the frame the product has its own name, mark, palette and people.
 * Nothing here comes from the site: not its accent, not its themes, and not
 * its author, who used to appear as the signed-in user.
 */

export const APP_ID = 'jobseeking';
export const APP_NAME = 'Stride';
/** The assistant has a name of its own; the tour and the chat use it. */
export const COACH_NAME = 'Coach';

/**
 * Coral, the project's accent family (§5.3), tuned for each platform and
 * scheme. Each accent holds 4.5:1 as text on that scheme's background,
 * surface, sheet and raised surface, and so does the text on its fill.
 */
export const palette: DevicePalette = {
  ios: {
    light: { accent: '#ad2f1d', fill: '#cf4129', onFill: '#ffffff' },
    dark: { accent: '#ff9f8c', fill: '#cf4129', onFill: '#ffffff' },
  },
  android: {
    light: { accent: '#a5301d', fill: '#a5301d', onFill: '#ffffff' },
    dark: { accent: '#ffb4a4', fill: '#ffb4a4', onFill: '#5c1408' },
  },
};

/** The signed-in user. Fictional, like every employer in the app. */
export const user = {
  name: 'Mira Laine',
  first: 'Mira',
  initials: 'ML',
  role: 'Hospitality and retail',
  email: 'mira@stride.example',
  phone: '+358 40 555 0142',
};

/** A match ring, three-quarters closed around its target: the project's motif (§5.3). */
export function StrideMark({ size = 56 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 56 56" role="img" aria-label={APP_NAME}>
      <rect width="56" height="56" rx="14" style={{ fill: 'var(--d-accent-fill)' }} />
      <g fill="none" strokeWidth="5.5" style={{ stroke: 'var(--d-on-accent)' }}>
        <circle cx="28" cy="28" r="15" opacity="0.32" />
        {/* 78% of the ring, starting at twelve o'clock. */}
        <circle cx="28" cy="28" r="15" strokeLinecap="round" strokeDasharray="73.5 94.25" transform="rotate(-90 28 28)" />
      </g>
      <circle cx="28" cy="28" r="5" style={{ fill: 'var(--d-on-accent)' }} />
    </svg>
  );
}

export const tabs: PlatformTab<TabKey>[] = [
  { key: 'dashboard', icon: 'space_dashboard', label: 'Home' },
  { key: 'jobs', icon: 'work', label: 'Jobs' },
  { key: 'copilot', icon: 'auto_awesome', label: COACH_NAME },
  { key: 'notifications', icon: 'notifications', label: 'Alerts' },
  { key: 'profile', icon: 'person', label: 'Profile' },
];

/** Screen titles. The two platforms name the same places slightly differently. */
export const titles: Record<DeviceOS, Record<TabKey, string>> = {
  ios: { dashboard: 'Today', jobs: 'Jobs', copilot: COACH_NAME, notifications: 'Alerts', profile: 'Profile' },
  android: {
    dashboard: 'Today',
    jobs: 'Local jobs',
    copilot: COACH_NAME,
    notifications: 'Notifications',
    profile: 'Profile',
  },
};

export const tour: DeviceTourContent = {
  name: APP_NAME,
  tagline: 'Trusted local, part-time and weekend work, with a career coach that knows your skills and your hours.',
  mark: <StrideMark />,
  features: [
    { icon: 'space_dashboard', label: 'Home', desc: 'Your best match today, your applications and how strong your profile is.' },
    { icon: 'work', label: 'Jobs', desc: 'Local shifts scored against your CV and availability, with the score explained.' },
    { icon: 'auto_awesome', label: COACH_NAME, desc: 'Help with applications, your CV and interview practice.' },
    { icon: 'notifications', label: 'Alerts', desc: 'Interview invites, new matches and a weekly summary.' },
    { icon: 'person', label: 'Profile', desc: 'Your CV, the hours you can work, and light or dark appearance.' },
  ],
  tipsTitle: `Try asking ${COACH_NAME}`,
  tips: [
    { icon: 'psychology', title: 'Your personal career coach', body: '“What jobs match my profile?” or “Help me write a cover note for this barista role.”' },
    { icon: 'manage_search', title: 'Smart job matching', body: 'Coach reads your skills and availability and says which shifts fit, and why.' },
    { icon: 'record_voice_over', title: 'Interview and application help', body: '“Prep me for a barista interview” gives the questions to expect and how to answer them.' },
  ],
};
