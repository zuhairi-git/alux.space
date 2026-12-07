'use client';

import React, { useState } from 'react';
import { DeviceScreen, Glyph, PlatformButton } from '../../kit';
import { alerts, type AlertPriority, type TabKey } from '../data';

const priority: Record<AlertPriority, { label: string; tone: string }> = {
  critical: { label: 'Critical', tone: 'd-bad' },
  warning: { label: 'Warning', tone: 'd-warn' },
  info: { label: 'Info', tone: 'd-accent' },
};

export function NotificationsView({ go }: { go: (tab: TabKey) => void }) {
  const [open, setOpen] = useState<number | null>(null);
  const urgent = alerts.filter((alert) => alert.priority === 'critical').length;

  return (
    <DeviceScreen>
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <p className="dt-callout d-fg2">{alerts.length} notifications</p>
          <span className="d-badge d-bad dt-caption">{urgent} urgent</span>
        </div>

        {alerts.map((alert) => {
          const expanded = open === alert.id;
          const { label, tone } = priority[alert.priority];
          const detailId = `alert-${alert.id}-detail`;
          return (
            <article key={alert.id} className="d-card overflow-hidden">
              <button
                type="button"
                className="flex w-full gap-3 p-4 text-start"
                aria-expanded={expanded}
                aria-controls={detailId}
                onClick={() => setOpen(expanded ? null : alert.id)}
              >
                <span className={`${tone} w-1 flex-none self-stretch rounded-full bg-current`} aria-hidden="true" />
                <span className="flex min-w-0 flex-1 flex-col gap-1">
                  <span className="flex items-center justify-between gap-2">
                    <span className="dt-headline truncate">{alert.title}</span>
                    <span className={`d-badge dt-caption ${tone}`}>{label}</span>
                  </span>
                  <span className="dt-callout d-fg2">{alert.desc}</span>
                  <span className="flex items-center justify-between gap-2">
                    <span className="dt-footnote d-fg2">{alert.time}</span>
                    <span className="d-fg3 inline-flex">
                      <Glyph name={expanded ? 'expand_less' : 'expand_more'} size={13} />
                    </span>
                  </span>
                </span>
              </button>
              <div id={detailId} hidden={!expanded} className="flex flex-col items-start gap-1 px-4 pb-3 ps-8">
                <p className="dt-callout">{alert.detail}</p>
                <PlatformButton variant="plain" icon="auto_awesome" onPress={() => go('copilot')}>
                  Ask AI about this
                </PlatformButton>
              </div>
            </article>
          );
        })}
      </div>
    </DeviceScreen>
  );
}
