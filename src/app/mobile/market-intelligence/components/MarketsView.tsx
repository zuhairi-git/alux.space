'use client';

import { BrandedLoadingRegion } from '@/components/ui/BrandLoader';
import React, { useState } from 'react';
import {
  DeviceEmpty,
  DeviceScreen,
  DeviceSkeleton,
  Glyph,
  PlatformChip,
  PlatformList,
  PlatformListRow,
  PlatformSearch,
  PlatformSegmented,
  Spark,
  useDevice,
  useDeviceParam,
  useStagedLoad,
} from '../../kit';
import {
  RANGES,
  RANGE_KEYS,
  featuredTickers,
  history,
  indices,
  moveOf,
  pct,
  plain,
  quoteFor,
  quoteHistory,
  quotes,
  sectors,
  usd,
  type RangeKey,
  type Sector,
} from '../data';
import { Delta, Num, ScrubChart, SectionHeader, TickerTile, toneOf } from './parts';
import { useMarket } from './store';

const RANGE_OPTIONS = RANGE_KEYS.map((key) => ({ value: key, label: key }));

type Filter = 'all' | 'gainers' | 'losers' | 'watchlist';
const FILTERS: readonly Filter[] = ['all', 'gainers', 'losers', 'watchlist'];
const FILTER_LABELS: Record<Filter, string> = { all: 'All', gainers: 'Gainers', losers: 'Losers', watchlist: 'Watchlist' };

/** One chart at a time, chosen from four tickers, over five ranges. */
function FeaturedChart() {
  const { openTicker } = useMarket();
  const [ticker, setTicker] = useState(featuredTickers[0]);
  const [range, setRange] = useState<RangeKey>('1M');
  const loading = useStagedLoad(`${ticker}-${range}`);
  const quote = quoteFor(ticker);
  const series = quoteHistory(quote, range);
  const move = range === '1D' ? quote.changePct : moveOf(series);

  return (
    <section className="d-card flex flex-col gap-3 p-4" aria-label="Featured chart">
      <div className="d-scroll-x gap-2 py-1.5" role="group" aria-label="Ticker">
        {featuredTickers.map((item) => (
          <PlatformChip key={item} selected={item === ticker} onPress={() => setTicker(item)}>
            {item}
          </PlatformChip>
        ))}
      </div>
      <div className="flex items-end justify-between gap-3">
        <div className="min-w-0">
          <h2 className="dt-callout d-fg2 truncate">{quote.name}</h2>
          <p className="dt-metric">
            <Num>{usd(quote.price)}</Num>
          </p>
        </div>
        <div className="flex flex-col items-end gap-1">
          <Delta value={move} badge className="dt-caption" />
          <span className="dt-caption d-fg2">{RANGES[range].phrase}</span>
        </div>
      </div>
      <div aria-busy={loading}>
        {loading ? (
          <BrandedLoadingRegion label="Loading market chart">
            <div className="flex flex-col gap-1">
              <DeviceSkeleton width="40%" height={18} />
              <DeviceSkeleton height={112} radius={12} />
            </div>
          </BrandedLoadingRegion>
        ) : (
          <ScrubChart data={series} labelFor={RANGES[range].label} format={usd} label={`${ticker} price ${RANGES[range].phrase}`} tone={toneOf(move)} />
        )}
      </div>
      <PlatformSegmented options={RANGE_OPTIONS} value={range} onChange={setRange} label="Chart range" />
      <button type="button" onClick={() => openTicker(ticker)} className="d-press d-accent dt-label-sm -mb-1 flex min-h-11 items-center justify-center gap-2 rounded-full bg-transparent">
        Open {ticker}
        <Glyph name="arrow_forward" size={14} />
      </button>
    </section>
  );
}

export function MarketsView() {
  const { os } = useDevice();
  const { openTicker, watchlist } = useMarket();
  const [query, setQuery] = useState('');
  // The filter is part of the address, so it survives a switch of platform.
  const [filter, setFilter] = useDeviceParam<Filter>('view', FILTERS, 'all');
  const [sector, setSector] = useState<Sector | null>(null);

  const term = query.trim().toLowerCase();
  const matches = quotes.filter((quote) => {
    if (term && !quote.ticker.toLowerCase().includes(term) && !quote.name.toLowerCase().includes(term)) return false;
    if (sector && quote.sector !== sector) return false;
    if (filter === 'gainers') return quote.changePct > 0;
    if (filter === 'losers') return quote.changePct < 0;
    if (filter === 'watchlist') return watchlist.includes(quote.ticker);
    return true;
  });
  const narrowed = term !== '' || sector !== null || filter !== 'all';
  // A real app would fetch on each change; show that moment.
  const loading = useStagedLoad(`${term}|${sector}|${filter}`, 360);

  const clear = () => {
    setQuery('');
    setSector(null);
    setFilter('all');
  };

  const listTitle = sector ?? (filter === 'all' ? (term ? 'Results' : 'All tickers') : FILTER_LABELS[filter]);

  return (
    <DeviceScreen>
      <div className="d-rise flex flex-col gap-5">
        <div className="d-scroll-x gap-3">
          {indices.map((index) => (
            <div key={index.name} className="d-card flex flex-none items-center gap-4 px-4 py-3">
              <div>
                <p className="dt-caption d-fg2">{index.name}</p>
                <p className="dt-callout dt-strong">
                  <Num>{plain(index.value)}</Num>
                </p>
              </div>
              <div className="flex flex-col items-end">
                <Spark data={history(index.value, index.changePct, index.seed, '1D')} width={52} height={20} className={toneOf(index.changePct)} />
                <Delta value={index.changePct} digits={2} className="dt-caption" />
              </div>
            </div>
          ))}
        </div>

        <FeaturedChart />

        <section className="flex flex-col gap-2">
          <SectionHeader title="Sectors" />
          <p className="dt-footnote d-fg2 -mt-1">Move today and weight in the index. Choose one to list its tickers.</p>
          <div className="grid grid-cols-2 gap-2">
            {sectors.map((item) => {
              const selected = sector === item.name;
              return (
                <button
                  key={item.name}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setSector(selected ? null : item.name)}
                  className="mi-heat d-press flex min-h-16 flex-col items-start justify-center gap-0.5 p-3 text-start"
                  style={
                    {
                      '--mi-heat-tone': item.changePct < 0 ? 'var(--d-bad)' : 'var(--d-good)',
                      '--mi-heat': `${Math.round(10 + Math.min(Math.abs(item.changePct), 3) * 9)}%`,
                    } as React.CSSProperties
                  }
                >
                  <span className="dt-callout dt-strong max-w-full truncate">{item.name}</span>
                  <span className="dt-footnote flex w-full items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1">
                      <Glyph name={item.changePct < 0 ? 'trending_down' : 'trending_up'} size={12} />
                      <Num>{pct(item.changePct)}</Num>
                      <span className="d-sr">{item.changePct < 0 ? 'down' : 'up'}</span>
                    </span>
                    <span>
                      <Num>{item.weight}%</Num> <span className="d-sr">of the market</span>
                      <span aria-hidden="true">wt</span>
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <section className="flex flex-col gap-3">
          <PlatformSearch value={query} onChange={setQuery} placeholder={os === 'ios' ? 'Search' : 'Search tickers'} />
          <div className="d-scroll-x gap-2 py-1.5" role="group" aria-label="Filter">
            {FILTERS.map((item) => (
              <PlatformChip key={item} selected={item === filter} onPress={() => setFilter(item)}>
                {FILTER_LABELS[item]}
              </PlatformChip>
            ))}
          </div>

          <div aria-busy={loading}>
            {loading ? (
              <BrandedLoadingRegion label="Loading markets">
                <div className="d-card flex flex-col gap-4 p-4" aria-hidden="true">
                  {[0, 1, 2].map((row) => (
                    <div key={row} className="flex items-center gap-3">
                      <DeviceSkeleton width={40} height={40} radius={12} />
                      <div className="flex flex-1 flex-col gap-2">
                        <DeviceSkeleton width="45%" height={14} />
                        <DeviceSkeleton width="70%" height={12} />
                      </div>
                      <DeviceSkeleton width={64} height={28} />
                    </div>
                  ))}
                </div>
              </BrandedLoadingRegion>
            ) : matches.length > 0 ? (
              <PlatformList header={`${listTitle} · ${matches.length}`}>
                {matches.map((quote) => (
                  <PlatformListRow
                    key={quote.ticker}
                    leading={<TickerTile ticker={quote.ticker} />}
                    title={quote.ticker}
                    subtitle={quote.name}
                    trailing={
                      <>
                        <Spark data={quoteHistory(quote, '1D')} width={48} height={22} className={toneOf(quote.changePct)} />
                        <span className="mi-figures">
                          <Num className="dt-callout dt-strong">{usd(quote.price)}</Num>
                          <Delta value={quote.changePct} className="dt-caption" />
                        </span>
                      </>
                    }
                    chevron={false}
                    onPress={() => openTicker(quote.ticker)}
                  />
                ))}
              </PlatformList>
            ) : (
              <DeviceEmpty
                icon="search"
                title={term ? `No tickers match “${query.trim()}”` : 'Nothing here yet'}
                body={
                  filter === 'watchlist' && !term
                    ? 'Open a ticker and choose Watch to see it here.'
                    : 'Try a symbol such as NVDA, or clear the filters.'
                }
                action={narrowed ? 'Clear filters' : undefined}
                onAction={clear}
              />
            )}
          </div>
        </section>
      </div>
    </DeviceScreen>
  );
}
