'use client';

import React, { useState } from 'react';
import {
  DeviceEmpty,
  DeviceScreen,
  Glyph,
  PlatformButton,
  PlatformChip,
  PlatformList,
  PlatformListRow,
  PlatformSegmented,
  PlatformSheet,
  PlatformSwitch,
  useDevice,
  useDeviceParam,
} from '../../kit';
import { marketAlerts, usd, type AlertPriority, type MarketAlert } from '../data';
import { AlertForm } from './AlertForm';
import { Num, TickerTile } from './parts';
import { useMarket } from './store';

// Urgency is said three ways: a word, an icon and a colour.
const priority: Record<AlertPriority, { label: string; tone: string; icon: string }> = {
  critical: { label: 'Urgent', tone: 'd-bad', icon: 'error' },
  warning: { label: 'Watch', tone: 'd-warn', icon: 'warning' },
  info: { label: 'Info', tone: 'd-fg2', icon: 'info' },
};

type View = 'market' | 'mine';
const VIEWS: readonly View[] = ['market', 'mine'];
const VIEW_OPTIONS: { value: View; label: string }[] = [
  { value: 'market', label: 'Market' },
  { value: 'mine', label: 'My alerts' },
];

const GROUPS: MarketAlert['group'][] = ['Last hour', 'Earlier today'];

function AlertCard({ alert }: { alert: MarketAlert }) {
  const { toast } = useDevice();
  const { ask, openTicker, dismissAlert, restoreAlerts } = useMarket();
  const [expanded, setExpanded] = useState(false);
  const { label, tone, icon } = priority[alert.priority];
  const detailId = `alert-${alert.id}-detail`;

  return (
    <article className="d-card overflow-hidden">
      <button
        type="button"
        className="d-press flex w-full gap-3 bg-transparent p-4 text-start"
        aria-expanded={expanded}
        aria-controls={detailId}
        onClick={() => setExpanded(!expanded)}
      >
        <span
          className={`${tone} d-tile inline-flex h-10 w-10 flex-none items-center justify-center`}
          style={{ background: 'color-mix(in srgb, currentColor 14%, transparent)' }}
        >
          <Glyph name={alert.icon} size={20} />
        </span>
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
      <div id={detailId} hidden={!expanded} className="flex flex-col gap-2 px-4 pb-4">
        <p className="dt-callout">{alert.detail}</p>
        <div className="d-scroll-x gap-2 py-1.5">
          <PlatformChip icon="auto_awesome" onPress={() => ask(`Tell me more: ${alert.title}`)}>
            Ask Copilot
          </PlatformChip>
          {alert.ticker && (
            <PlatformChip icon="candlestick_chart" onPress={() => openTicker(alert.ticker as string)}>
              Open {alert.ticker}
            </PlatformChip>
          )}
          <PlatformChip
            icon="check"
            onPress={() => {
              dismissAlert(alert.id);
              toast('Alert cleared', { action: { label: 'Undo', onPress: () => restoreAlerts([alert.id]) } });
            }}
          >
            Clear
          </PlatformChip>
        </div>
      </div>
    </article>
  );
}

function MarketAlerts() {
  const { toast } = useDevice();
  const { dismissed, dismissAlert, restoreAlerts } = useMarket();
  const [urgentOnly, setUrgentOnly] = useState(false);
  const open = marketAlerts.filter((alert) => !dismissed.includes(alert.id));
  const urgent = open.filter((alert) => alert.priority === 'critical').length;
  const shown = urgentOnly ? open.filter((alert) => alert.priority === 'critical') : open;

  if (open.length === 0) {
    return (
      <DeviceEmpty
        icon="check_circle"
        title="You’re all caught up"
        body="New market alerts appear here as they happen."
        action="Show cleared alerts"
        onAction={() => restoreAlerts()}
      />
    );
  }

  return (
    <>
      <div className="flex items-center justify-between gap-3">
        <p className="dt-callout d-fg2" role="status">
          <Num>{open.length}</Num> alerts · <Num>{urgent}</Num> urgent
        </p>
        <PlatformButton
          variant="plain"
          onPress={() => {
            const ids = open.map((alert) => alert.id);
            ids.forEach(dismissAlert);
            toast(`${ids.length} alerts cleared`, { action: { label: 'Undo', onPress: () => restoreAlerts(ids) } });
          }}
        >
          Clear all
        </PlatformButton>
      </div>
      <div className="d-scroll-x gap-2 py-1.5" role="group" aria-label="Filter">
        <PlatformChip selected={!urgentOnly} onPress={() => setUrgentOnly(false)}>
          All
        </PlatformChip>
        <PlatformChip selected={urgentOnly} onPress={() => setUrgentOnly(true)}>
          Urgent
        </PlatformChip>
      </div>

      {shown.length === 0 ? (
        <DeviceEmpty
          icon="check_circle"
          title="Nothing urgent"
          body="The urgent alerts have been cleared."
          action="Show all alerts"
          onAction={() => setUrgentOnly(false)}
        />
      ) : (
        GROUPS.map((group) => {
          const items = shown.filter((alert) => alert.group === group);
          if (items.length === 0) return null;
          return (
            <section key={group} className="flex flex-col gap-3">
              <h2 className="dk-list-header dt-section">{group}</h2>
              {items.map((alert) => (
                <AlertCard key={alert.id} alert={alert} />
              ))}
            </section>
          );
        })
      )}
    </>
  );
}

function MyAlerts() {
  const { toast } = useDevice();
  const { priceAlerts, setPriceAlertEnabled, removePriceAlert, addPriceAlert, watchlist } = useMarket();
  const [creating, setCreating] = useState(false);
  const choices = watchlist.length > 0 ? watchlist : ['NVDA', 'AAPL'];
  const [ticker, setTicker] = useState(choices[0]);
  const chosen = choices.includes(ticker) ? ticker : choices[0];

  return (
    <>
      {priceAlerts.length > 0 ? (
        <PlatformList header="Price alerts" footer="A price alert notifies you once, the first time the price is crossed.">
          {priceAlerts.map((alert) => (
            <PlatformListRow
              key={alert.id}
              leading={<TickerTile ticker={alert.ticker} />}
              title={
                <>
                  {alert.ticker} {alert.direction} <Num>{usd(alert.price)}</Num>
                </>
              }
              subtitle={alert.enabled ? 'On' : 'Paused'}
              trailing={
                <>
                  <PlatformSwitch
                    checked={alert.enabled}
                    onChange={(enabled) => setPriceAlertEnabled(alert.id, enabled)}
                    label={`${alert.ticker} ${alert.direction} ${usd(alert.price)}`}
                  />
                  <PlatformButton
                    variant="plain"
                    label={`Delete the alert on ${alert.ticker} ${alert.direction} ${usd(alert.price)}`}
                    onPress={() => {
                      removePriceAlert(alert.id);
                      toast('Price alert deleted', {
                        action: {
                          label: 'Undo',
                          onPress: () => addPriceAlert({ ticker: alert.ticker, direction: alert.direction, price: alert.price }),
                        },
                      });
                    }}
                  >
                    <Glyph name="trash" size={16} />
                  </PlatformButton>
                </>
              }
            />
          ))}
        </PlatformList>
      ) : (
        <DeviceEmpty
          icon="notifications"
          title="No price alerts yet"
          body="Be told the moment a ticker crosses a price you choose."
        />
      )}

      <PlatformButton size="lg" block icon="add" onPress={() => setCreating(true)}>
        New price alert
      </PlatformButton>

      <PlatformSheet open={creating} onClose={() => setCreating(false)} title="New price alert">
        <div className="flex flex-col gap-5">
          <div>
            <h3 className="dk-list-header dt-section">Ticker</h3>
            <div className="d-scroll-x gap-2 py-1.5" role="group" aria-label="Ticker">
              {choices.map((item) => (
                <PlatformChip key={item} selected={item === chosen} onPress={() => setTicker(item)}>
                  {item}
                </PlatformChip>
              ))}
            </div>
          </div>
          {/* Keyed by ticker: a different ticker starts a fresh form. */}
          <AlertForm key={chosen} ticker={chosen} onDone={() => setCreating(false)} />
        </div>
      </PlatformSheet>
    </>
  );
}

export function AlertsView() {
  // Which list is showing is part of the address, so it survives a switch of platform.
  const [view, setView] = useDeviceParam<View>('view', VIEWS, 'market');

  return (
    <DeviceScreen>
      <div className="d-rise flex flex-col gap-4">
        <PlatformSegmented options={VIEW_OPTIONS} value={view} onChange={setView} label="Alerts" />
        {view === 'market' ? <MarketAlerts /> : <MyAlerts />}
      </div>
    </DeviceScreen>
  );
}
