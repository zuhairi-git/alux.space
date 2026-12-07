'use client';

import React from 'react';
import {
  DeviceScreen,
  Glyph,
  PlatformList,
  PlatformListRow,
  PlatformSegmented,
  replayTour,
  useDevice,
  type DeviceScheme,
} from '../../kit';
import { APP_NAME, user } from '../app';
import { Avatar } from './parts';

const MONTH = [40, 65, 45, 80, 55, 90, 75];

// Donut segments as shares of the ring, with the colour each takes.
const ENGAGEMENT = [
  { label: 'Active', share: 72, color: 'var(--d-accent)' },
  { label: 'Reviewing', share: 18, color: 'var(--d-warn)' },
  { label: 'Idle', share: 10, color: 'var(--d-fg-3)' },
];

const RING = 'M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831';

const SCHEME_OPTIONS: { value: DeviceScheme; label: string }[] = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];

export function ProfileView() {
  const { scheme, setScheme } = useDevice();
  let offset = 0;

  return (
    <DeviceScreen>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col items-center gap-1 py-2 text-center">
          <Avatar name={user.name} size={88} />
          <h2 className="dt-title mt-2">{user.name}</h2>
          <p className="dt-callout d-accent">{user.role}</p>
        </div>

        <section className="d-card flex flex-col gap-4 p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="dt-headline">Collaboration stats</h3>
              <p className="dt-footnote d-fg2">This month</p>
            </div>
            <span className="d-badge d-good dt-caption dt-num">+22%</span>
          </div>
          <div className="flex h-24 items-end justify-between gap-3 px-1" role="img" aria-label="Collaboration by week, rising 22% over the month.">
            {MONTH.map((value, i) => (
              <span
                key={i}
                className="w-3 rounded-t-full"
                style={{ blockSize: `${value}%`, background: 'var(--d-accent)', opacity: 0.45 + (value / 100) * 0.55 }}
              />
            ))}
          </div>
        </section>

        <section className="d-card flex flex-col gap-4 p-4">
          <h3 className="dt-headline">Team engagement</h3>
          <div className="flex items-center gap-5">
            <div className="relative flex flex-none items-center justify-center">
              <svg className="h-20 w-20 -rotate-90" viewBox="0 0 36 36" aria-hidden="true">
                <path d={RING} fill="none" strokeWidth="3.5" style={{ stroke: 'var(--d-fill-strong)' }} />
                {ENGAGEMENT.map((segment) => {
                  const dashOffset = -offset;
                  offset += segment.share;
                  return (
                    <path
                      key={segment.label}
                      d={RING}
                      fill="none"
                      strokeWidth="3.5"
                      strokeDasharray={`${segment.share - 1.5}, 100`}
                      strokeDashoffset={dashOffset}
                      strokeLinecap="round"
                      style={{ stroke: segment.color }}
                    />
                  );
                })}
              </svg>
              <span className="dt-headline dt-num absolute">72%</span>
            </div>
            <ul className="flex flex-1 flex-col gap-2">
              {ENGAGEMENT.map((segment) => (
                <li key={segment.label} className="flex items-center justify-between gap-3">
                  <span className="dt-callout flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: segment.color }} aria-hidden="true" />
                    {segment.label}
                  </span>
                  <span className="dt-callout dt-strong dt-num">{segment.share}%</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section>
          <h3 className="dk-list-header dt-section" id="appearance-label">
            Appearance
          </h3>
          <PlatformSegmented options={SCHEME_OPTIONS} value={scheme} onChange={setScheme} label="Appearance" />
        </section>

        <PlatformList header="Help" footer={`${APP_NAME} 3.2 · Signed in as ${user.email}`}>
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
