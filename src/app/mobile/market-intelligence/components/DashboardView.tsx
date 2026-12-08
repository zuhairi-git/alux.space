'use client';

import { BrandedLoadingRegion } from '@/components/ui/BrandLoader';
import React, { useState } from 'react';
import { DeviceScreen, DeviceSkeleton, Glyph, PlatformButton, PlatformSegmented, Spark, useStagedLoad } from '../../kit';
import {
  RANGES,
  history,
  moveOf,
  portfolio,
  quickActions,
  quoteFor,
  quoteHistory,
  quotes,
  signedUsd,
  usd,
  type RangeKey,
} from '../data';
import { CountUp, Delta, Num, ScrubChart, SectionHeader, toneOf } from './parts';
import { useMarket } from './store';

const PORTFOLIO_RANGES: { value: RangeKey; label: string }[] = [
  { value: '1D', label: '1D' },
  { value: '1W', label: '1W' },
  { value: '1M', label: '1M' },
];

/** The portfolio: what it is worth, how it moved, and the line behind the figure. */
function PortfolioCard() {
  const [range, setRange] = useState<RangeKey>('1D');
  const loading = useStagedLoad(range);
  const series = history(portfolio.value, portfolio.changePct, portfolio.seed, range);
  const move = range === '1D' ? portfolio.changePct : moveOf(series);
  const gain = portfolio.value - portfolio.value / (1 + move / 100);

  return (
    <section className="d-card flex flex-col gap-3 p-4" aria-label="Portfolio">
      <div className="flex items-center justify-between gap-3">
        <span className="d-good dt-caption dt-strong inline-flex items-center gap-2">
          <span className="d-live" aria-hidden="true" />
          Markets open
        </span>
        <span className="dt-caption d-fg2">Closes in 3h 12m</span>
      </div>
      <div>
        <h2 className="dt-footnote d-fg2">Total portfolio value</h2>
        <p className="dt-display">
          <CountUp value={portfolio.value} format={usd} className="mi-num" />
        </p>
        <p className="dt-callout flex flex-wrap items-center gap-x-2">
          <Delta value={move} digits={2} />
          <Num className={toneOf(move)}>{signedUsd(gain)}</Num>
          <span className="d-fg2">{RANGES[range].phrase}</span>
        </p>
      </div>
      <div aria-busy={loading}>
        {loading ? (
          <BrandedLoadingRegion label="Loading portfolio chart">
            <div className="flex flex-col gap-1">
              <DeviceSkeleton width="40%" height={18} />
              <DeviceSkeleton height={88} radius={12} />
            </div>
          </BrandedLoadingRegion>
        ) : (
          <ScrubChart data={series} labelFor={RANGES[range].label} format={usd} label={`Portfolio value ${RANGES[range].phrase}`} height={88} tone={toneOf(move)} />
        )}
      </div>
      <PlatformSegmented options={PORTFOLIO_RANGES} value={range} onChange={setRange} label="Portfolio range" />
    </section>
  );
}

/** The Copilot's summary of the morning, with the sources it was written from. */
function Briefing() {
  const { ask } = useMarket();
  return (
    <article className="d-card flex flex-col items-start gap-2 p-4">
      <div className="flex w-full items-center gap-2">
        <span className="d-accent inline-flex">
          <Glyph name="auto_awesome" size={18} />
        </span>
        <h2 className="dt-footnote dt-strong d-accent">Morning briefing</h2>
        <span className="dt-caption d-fg2 ms-auto">3 sources · 8:45</span>
      </div>
      <p className="dt-callout">
        Markets are set for a <span className="dt-strong d-good">higher open</span>. NVIDIA beat estimates by 22%, lifting the AI
        sector, and Fed minutes point to a <span className="dt-strong">rate pause</span> in Q2. Your watchlist is up 3.1% pre-market.
      </p>
      <div className="-ms-1">
        <PlatformButton variant="plain" icon="arrow_forward" iconEnd onPress={() => ask('What is behind this morning’s briefing?')}>
          Ask follow-up
        </PlatformButton>
      </div>
    </article>
  );
}

export function DashboardView() {
  const { go, openTicker, watchlist, ask } = useMarket();
  const movers = [...quotes].sort((a, b) => Math.abs(b.changePct) - Math.abs(a.changePct)).slice(0, 4);
  const largest = Math.abs(movers[0].changePct);

  return (
    <DeviceScreen>
      <div className="d-rise flex flex-col gap-4">
        <PortfolioCard />
        <Briefing />

        <section className="flex flex-col gap-2">
          <SectionHeader title="Watchlist" action="See all" onAction={() => go('markets')} />
          {watchlist.length > 0 ? (
            <div className="d-scroll-x gap-3 py-1">
              {watchlist.map((ticker) => {
                const quote = quoteFor(ticker);
                return (
                  <button key={ticker} type="button" onClick={() => openTicker(ticker)} className="d-card flex w-36 flex-none flex-col items-start gap-1 p-3 text-start">
                    <span className="flex w-full items-center justify-between gap-2">
                      <span className="dt-headline">{ticker}</span>
                      <Delta value={quote.changePct} className="dt-caption" />
                    </span>
                    <span className="dt-caption d-fg2 max-w-full truncate">{quote.name}</span>
                    <Spark data={quoteHistory(quote, '1D')} width={120} height={28} className={`${toneOf(quote.changePct)} my-1`} />
                    <Num className="dt-callout dt-strong">{usd(quote.price)}</Num>
                  </button>
                );
              })}
            </div>
          ) : (
            <p className="d-card dt-callout d-fg2 p-4">
              Nothing on your watchlist yet. Open a ticker in Markets and choose Watch.
            </p>
          )}
        </section>

        <section className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-3">
            <h2 className="dt-headline">Market movers</h2>
            <span className="d-badge d-accent dt-caption">
              <span className="d-live" aria-hidden="true" />
              Live
            </span>
          </div>
          <ol className="d-card flex flex-col overflow-hidden">
            {movers.map((quote, i) => (
              <li key={quote.ticker}>
                <button type="button" onClick={() => openTicker(quote.ticker)} className="d-press flex min-h-12 w-full items-center gap-3 bg-transparent px-4 py-2 text-start">
                  <Num className="dt-footnote d-fg2 w-4">{i + 1}</Num>
                  <span className="dt-callout dt-strong w-14">{quote.ticker}</span>
                  <span className={`d-meter flex-1 ${toneOf(quote.changePct)}`} aria-hidden="true">
                    <span style={{ inlineSize: `${(Math.abs(quote.changePct) / largest) * 100}%` }} />
                  </span>
                  <Delta value={quote.changePct} className="dt-footnote w-20 justify-end" />
                </button>
              </li>
            ))}
          </ol>
        </section>

        <section className="flex flex-col gap-2">
          <SectionHeader title="Quick actions" />
          <div className="grid grid-cols-2 gap-3">
            {quickActions.map((action) => (
              <button
                key={action.label}
                type="button"
                onClick={() => (action.prompt ? ask(action.prompt) : go('markets'))}
                className="d-card flex flex-col items-start gap-2 p-4 text-start"
              >
                <span className="d-tint d-tile inline-flex h-9 w-9 items-center justify-center">
                  <Glyph name={action.icon} size={18} />
                </span>
                <span>
                  <span className="dt-headline block">{action.label}</span>
                  <span className="dt-footnote d-fg2 block">{action.desc}</span>
                </span>
              </button>
            ))}
          </div>
        </section>
      </div>
    </DeviceScreen>
  );
}
