'use client';

import React, { useState } from 'react';
import {
  DeviceDisplaySettings,
  DeviceScreen,
  Glyph,
  PlatformList,
  PlatformListRow,
  PlatformSwitch,
  replayTour,
  useDevice,
} from '../../kit';
import { APP_NAME, user } from '../app';
import { Delta, Num, Ring } from './parts';
import { useMarket } from './store';

// The last seven trading days, oldest first.
const WEEK = [
  { day: 'Thu', value: 40 },
  { day: 'Fri', value: 65 },
  { day: 'Mon', value: 45 },
  { day: 'Tue', value: 80 },
  { day: 'Wed', value: 55 },
  { day: 'Thu', value: 90 },
  { day: 'Fri', value: 75 },
];

const SENTIMENT = [
  { label: 'Bullish', share: 65, color: 'var(--d-good)' },
  { label: 'Bearish', share: 20, color: 'var(--d-bad)' },
  { label: 'Neutral', share: 15, color: 'var(--d-fg-3)' },
];

const NOTIFICATIONS = [
  { key: 'price', icon: 'notifications_active', title: 'Price alerts', subtitle: 'When a ticker crosses your price' },
  { key: 'earnings', icon: 'bolt', title: 'Earnings reminders', subtitle: 'The day before a watchlist company reports' },
  { key: 'briefing', icon: 'auto_awesome', title: 'Morning briefing', subtitle: 'Weekdays at 8:45' },
] as const;

type NotificationKey = (typeof NOTIFICATIONS)[number]['key'];

export function ProfileView() {
  const { toast } = useDevice();
  const { go, watchlist, priceAlerts, savedInsights } = useMarket();
  const [enabled, setEnabled] = useState<Record<NotificationKey, boolean>>({ price: true, earnings: true, briefing: false });

  // The figures are live: they follow what the visitor does elsewhere in the app.
  const stats = [
    { label: 'Watchlist', value: watchlist.length, icon: 'visibility', onPress: () => go('markets') },
    { label: 'Price alerts', value: priceAlerts.length, icon: 'notifications_active', onPress: () => go('alerts') },
    { label: 'Insights', value: savedInsights, icon: 'bookmark', onPress: () => go('copilot') },
  ];

  return (
    <DeviceScreen>
      <div className="d-rise flex flex-col gap-6">
        <div className="flex flex-col items-center gap-1 py-2 text-center">
          <span className="d-avatar dt-metric" style={{ inlineSize: 88, blockSize: 88 }} aria-hidden="true">
            {user.initials}
          </span>
          <h2 className="dt-title mt-2">{user.name}</h2>
          <p className="dt-callout d-accent">{user.role}</p>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {stats.map((stat) => (
            <button key={stat.label} type="button" onClick={stat.onPress} className="d-card flex flex-col items-center gap-1 p-3">
              <span className="d-accent inline-flex">
                <Glyph name={stat.icon} size={20} />
              </span>
              <Num className="dt-title">{stat.value}</Num>
              <span className="dt-caption d-fg2">{stat.label}</span>
            </button>
          ))}
        </div>

        <section className="d-card flex flex-col gap-4 p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="dt-headline">Portfolio performance</h3>
              <p className="dt-footnote d-fg2">Last 7 trading days</p>
            </div>
            <Delta value={12.4} badge className="dt-caption" />
          </div>
          <div>
            <div
              className="flex h-24 items-end justify-between gap-2"
              role="img"
              aria-label="Daily performance over the past week, up 12.4% overall; strongest yesterday."
            >
              {WEEK.map((item, i) => (
                <span
                  key={i}
                  className="flex-1 rounded-t-md"
                  style={{
                    blockSize: `${item.value}%`,
                    background: 'var(--d-accent)',
                    opacity: 0.45 + (item.value / 100) * 0.55,
                    animation: `dk-rise 0.5s ${i * 0.04}s backwards`,
                  }}
                />
              ))}
            </div>
            <div className="mt-2 flex justify-between gap-2" aria-hidden="true">
              {WEEK.map((item, i) => (
                <span key={i} className="dt-micro d-fg2 flex-1 text-center">
                  {item.day}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="d-card flex flex-col gap-4 p-4">
          <h3 className="dt-headline">Market sentiment</h3>
          <div className="flex items-center gap-5">
            <Ring segments={SENTIMENT} center="65%" label="Market sentiment: 65% bullish, 20% bearish, 15% neutral." />
            <ul className="flex flex-1 flex-col gap-2">
              {SENTIMENT.map((segment) => (
                <li key={segment.label} className="flex items-center justify-between gap-3">
                  <span className="dt-callout flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: segment.color }} aria-hidden="true" />
                    {segment.label}
                  </span>
                  <Num className="dt-callout dt-strong">{segment.share}%</Num>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <PlatformList header="Notifications">
          {NOTIFICATIONS.map((item) => (
            <PlatformListRow
              key={item.key}
              leading={
                <span className="d-accent inline-flex">
                  <Glyph name={item.icon} size={20} />
                </span>
              }
              title={item.title}
              subtitle={item.subtitle}
              wrap
              trailing={
                <PlatformSwitch
                  checked={enabled[item.key]}
                  label={item.title}
                  onChange={(on) => {
                    setEnabled({ ...enabled, [item.key]: on });
                    toast(`${item.title} ${on ? 'on' : 'off'}`, { tone: on ? 'success' : 'info' });
                  }}
                />
              }
            />
          ))}
        </PlatformList>

        <DeviceDisplaySettings />

        <PlatformList header="Help" footer={`${APP_NAME} 2.4 · Signed in as ${user.email}. Sample data, not investment advice.`}>
          <PlatformListRow
            leading={
              <span className="d-accent inline-flex">
                <Glyph name="refresh" size={20} />
              </span>
            }
            title="Replay the tour"
            onPress={replayTour}
          />
        </PlatformList>
      </div>
    </DeviceScreen>
  );
}
