'use client';

import React, { useState } from 'react';
import { DeviceEmpty, DeviceScreen, Glyph, PlatformButton, PlatformChip, useDevice } from '../../kit';
import { alerts, type AlertPriority, type TabKey } from '../data';

// Urgency is said three ways: a word, an icon and a colour.
const priority: Record<AlertPriority, { label: string; tone: string; icon: string }> = {
  critical: { label: 'Critical', tone: 'd-bad', icon: 'error' },
  warning: { label: 'Warning', tone: 'd-warn', icon: 'warning' },
  info: { label: 'Info', tone: 'd-accent', icon: 'info' },
};

interface NotificationsViewProps {
  go: (tab: TabKey) => void;
  /** Notifications the visitor has cleared. Held by the app, so the tab's badge follows. */
  cleared: number[];
  setCleared: (ids: number[]) => void;
}

export function NotificationsView({ go, cleared, setCleared }: NotificationsViewProps) {
  const { toast } = useDevice();
  const [open, setOpen] = useState<number | null>(null);
  const shown = alerts.filter((alert) => !cleared.includes(alert.id));
  const urgent = shown.filter((alert) => alert.priority === 'critical').length;

  const clear = (ids: number[], message: string) => {
    const before = cleared;
    setCleared([...cleared, ...ids]);
    toast(message, { action: { label: 'Undo', onPress: () => setCleared(before) } });
  };

  if (shown.length === 0) {
    return (
      <DeviceScreen>
        <DeviceEmpty
          icon="check_circle"
          title="You’re all caught up"
          body="Reviews, reminders and mentions appear here as they happen."
          action="Show cleared notifications"
          onAction={() => setCleared([])}
        />
      </DeviceScreen>
    );
  }

  return (
    <DeviceScreen>
      <div className="d-rise flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <p className="dt-callout d-fg2" role="status">
            {shown.length} notifications{urgent > 0 ? ` · ${urgent} urgent` : ''}
          </p>
          <PlatformButton
            variant="plain"
            onPress={() =>
              clear(
                shown.map((alert) => alert.id),
                `${shown.length} notifications cleared`
              )
            }
          >
            Clear all
          </PlatformButton>
        </div>

        {shown.map((alert) => {
          const expanded = open === alert.id;
          const { label, tone, icon } = priority[alert.priority];
          const detailId = `alert-${alert.id}-detail`;
          return (
            <article key={alert.id} className="d-card overflow-hidden">
              <button
                type="button"
                className="d-press flex w-full gap-3 bg-transparent p-4 text-start"
                aria-expanded={expanded}
                aria-controls={detailId}
                onClick={() => setOpen(expanded ? null : alert.id)}
              >
                <span className={`${tone} w-1 flex-none self-stretch rounded-full bg-current`} aria-hidden="true" />
                <span className="flex min-w-0 flex-1 flex-col gap-1">
                  <span className="flex items-start justify-between gap-2">
                    <span className="dt-headline">{alert.title}</span>
                    <span className={`d-badge dt-caption ${tone}`}>
                      <Glyph name={icon} size={12} />
                      {label}
                    </span>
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
              <div id={detailId} hidden={!expanded} className="flex flex-col gap-2 px-4 pb-4 ps-8">
                <p className="dt-callout">{alert.detail}</p>
                <div className="d-scroll-x gap-2 py-1.5">
                  <PlatformChip icon="auto_awesome" onPress={() => go('copilot')}>
                    Ask AI about this
                  </PlatformChip>
                  <PlatformChip icon="check" onPress={() => clear([alert.id], 'Notification cleared')}>
                    Clear
                  </PlatformChip>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </DeviceScreen>
  );
}
