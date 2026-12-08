'use client';

import { BrandedLoadingRegion } from '@/components/ui/BrandLoader';
import React, { useEffect, useRef, useState } from 'react';
import {
  DeviceSkeleton,
  Glyph,
  PlatformButton,
  PlatformSegmented,
  PlatformSheet,
  useDevice,
  useStagedLoad,
} from '../../kit';
import { RANGES, RANGE_KEYS, moveOf, quoteFor, quoteHistory, usd, type Quote, type RangeKey } from '../data';
import { AlertForm } from './AlertForm';
import { Delta, Num, ScrubChart, toneOf } from './parts';
import { useMarket } from './store';

const RANGE_OPTIONS = RANGE_KEYS.map((key) => ({ value: key, label: key }));

function Detail({ quote, onAlert }: { quote: Quote; onAlert: () => void }) {
  const { toast } = useDevice();
  const { watchlist, toggleWatch, priceAlerts, ask } = useMarket();
  const [range, setRange] = useState<RangeKey>('1M');
  const loading = useStagedLoad(`${quote.ticker}-${range}`);
  const series = quoteHistory(quote, range);
  const move = range === '1D' ? quote.changePct : moveOf(series);
  const watching = watchlist.includes(quote.ticker);
  const alerts = priceAlerts.filter((alert) => alert.ticker === quote.ticker).length;
  const up = quote.changePct >= 0;

  const metrics = [
    { label: 'Market cap', value: quote.marketCap },
    { label: 'P/E ratio', value: quote.pe },
    { label: '52-week high', value: usd(quote.high52) },
    { label: '52-week low', value: usd(quote.low52) },
  ];

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-end justify-between gap-3">
        <div className="min-w-0">
          <p className="dt-callout d-fg2 truncate">{quote.name}</p>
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
          <ScrubChart
            data={series}
            labelFor={RANGES[range].label}
            format={usd}
            label={`${quote.ticker} price ${RANGES[range].phrase}`}
            tone={toneOf(move)}
          />
        )}
      </div>
      <PlatformSegmented options={RANGE_OPTIONS} value={range} onChange={setRange} label="Chart range" />

      <dl className="grid grid-cols-2 gap-3">
        {metrics.map((metric) => (
          <div key={metric.label} className="d-card flex flex-col gap-0.5 p-3">
            <dt className="dt-caption d-fg2">{metric.label}</dt>
            <dd className="dt-headline">
              <Num>{metric.value}</Num>
            </dd>
          </div>
        ))}
      </dl>

      <section className="d-card flex flex-col gap-2 p-4" aria-label="Analyst consensus">
        <div className="flex items-center justify-between gap-3">
          <h3 className="dt-callout dt-strong">Analyst consensus</h3>
          <span className={`d-badge dt-caption ${quote.bullish >= 60 ? 'd-good' : 'd-warn'}`}>{quote.bullish >= 60 ? 'Buy' : 'Hold'}</span>
        </div>
        <span className={`d-meter ${quote.bullish >= 60 ? 'd-good' : 'd-warn'}`} role="img" aria-label={`${quote.bullish}% of analysts are bullish`}>
          <span style={{ inlineSize: `${quote.bullish}%` }} />
        </span>
        <p className="dt-footnote d-fg2">
          <Num>{quote.bullish}%</Num> bullish · <Num>{100 - quote.bullish}%</Num> neutral or bearish
        </p>
      </section>

      <section className="d-card flex flex-col gap-2 p-4">
        <h3 className="dt-footnote dt-strong d-accent flex items-center gap-2">
          <Glyph name="auto_awesome" size={16} />
          AI insight
        </h3>
        <p className="dt-callout">
          {up
            ? `${quote.ticker} has momentum, with institutional buying behind it. Watch for resistance near ${usd(quote.high52)}.`
            : `${quote.ticker} faces near-term headwinds. Support near ${usd(quote.low52)} is the level to watch.`}
        </p>
        <div className="-ms-1">
          <PlatformButton variant="plain" icon="arrow_forward" iconEnd onPress={() => ask(`What is driving ${quote.ticker} today?`)}>
            Ask Copilot why
          </PlatformButton>
        </div>
      </section>

      <div className="flex flex-col gap-2">
        <PlatformButton size="lg" block icon="notifications_active" onPress={onAlert}>
          {alerts > 0 ? 'Add another alert' : 'Add alert'}
        </PlatformButton>
        <div className="grid grid-cols-2 gap-2">
          <PlatformButton
            size="lg"
            variant="tinted"
            icon={watching ? 'check' : 'add'}
            onPress={() => {
              const now = toggleWatch(quote.ticker);
              toast(now ? `${quote.ticker} added to your watchlist` : `${quote.ticker} removed from your watchlist`, {
                tone: now ? 'success' : 'info',
                action: { label: 'Undo', onPress: () => toggleWatch(quote.ticker) },
              });
            }}
          >
            {watching ? 'Watching' : 'Watch'}
          </PlatformButton>
          <PlatformButton size="lg" variant="gray" icon="share" onPress={() => toast('Link copied', { tone: 'success' })}>
            Share
          </PlatformButton>
        </div>
      </div>
    </div>
  );
}

/**
 * Everything about one ticker, and the way to set an alert on it. Opened from
 * any screen; which ticker is open lives in the address.
 */
export function TickerSheet() {
  const { ticker, closeTicker } = useMarket();
  const [step, setStep] = useState<'detail' | 'alert'>('detail');

  // Keep the last ticker while the sheet slides away.
  const last = useRef<Quote>(quoteFor('NVDA'));
  if (ticker) last.current = quoteFor(ticker);
  const quote = last.current;

  // A sheet always opens on the detail, whichever step it was closed on.
  useEffect(() => {
    if (ticker) setStep('detail');
  }, [ticker]);

  return (
    <PlatformSheet open={ticker !== null} onClose={closeTicker} title={step === 'alert' ? `Alert on ${quote.ticker}` : quote.ticker}>
      {step === 'detail' ? (
        <Detail quote={quote} onAlert={() => setStep('alert')} />
      ) : (
        <AlertForm ticker={quote.ticker} onDone={() => setStep('detail')} onCancel={() => setStep('detail')} />
      )}
    </PlatformSheet>
  );
}
