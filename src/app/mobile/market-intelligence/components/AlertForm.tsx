'use client';

import React, { useState } from 'react';
import { PlatformButton, PlatformField, PlatformSegmented, useDevice } from '../../kit';
import { quoteFor, usd } from '../data';
import { Num } from './parts';
import { useMarket } from './store';

type Direction = 'above' | 'below';

const DIRECTIONS: { value: Direction; label: string }[] = [
  { value: 'above', label: 'Rises above' },
  { value: 'below', label: 'Falls below' },
];

/**
 * Set a price alert on one ticker.
 *
 * The price is checked as it is submitted, not as it is typed: an alert above
 * a price the stock is already over (or below one it is already under) would
 * fire at once, so that is refused with the reason. A good one is confirmed
 * with a toast that can undo it.
 */
export function AlertForm({ ticker, onDone, onCancel }: { ticker: string; onDone: () => void; onCancel?: () => void }) {
  const { toast } = useDevice();
  const { addPriceAlert, removePriceAlert } = useMarket();
  const quote = quoteFor(ticker);
  const [direction, setDirection] = useState<Direction>('above');
  const [price, setPrice] = useState('');
  const [error, setError] = useState<string | undefined>();

  const validate = (raw: string, dir: Direction): string | undefined => {
    const value = Number(raw.replace(/[$,\s]/g, ''));
    if (!raw.trim()) return 'Enter a price.';
    if (!Number.isFinite(value) || value <= 0) return 'Enter a price in dollars, such as 900 or 912.50.';
    if (dir === 'above' && value <= quote.price) return `${ticker} is already at ${usd(quote.price)}. Enter a higher price.`;
    if (dir === 'below' && value >= quote.price) return `${ticker} is already at ${usd(quote.price)}. Enter a lower price.`;
    return undefined;
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const problem = validate(price, direction);
    setError(problem);
    if (problem) return;
    const value = Number(price.replace(/[$,\s]/g, ''));
    const id = addPriceAlert({ ticker, direction, price: value });
    toast(`Alert set: ${ticker} ${direction} ${usd(value)}`, {
      tone: 'success',
      action: { label: 'Undo', onPress: () => removePriceAlert(id) },
    });
    onDone();
  };

  return (
    <form className="flex flex-col gap-5" onSubmit={submit} noValidate>
      <p className="dt-callout d-fg2">
        {quote.name} is trading at <Num className="d-fg dt-strong">{usd(quote.price)}</Num>. Tell me when it…
      </p>
      <PlatformSegmented
        options={DIRECTIONS}
        value={direction}
        onChange={(next) => {
          setDirection(next);
          // Re-check only if a problem is already showing, so the message stays true.
          if (error) setError(validate(price, next));
        }}
        label="Direction"
      />
      <PlatformField
        label="Price (USD)"
        value={price}
        onChange={(next) => {
          setPrice(next);
          if (error) setError(validate(next, direction));
        }}
        placeholder={direction === 'above' ? (quote.price * 1.05).toFixed(2) : (quote.price * 0.95).toFixed(2)}
        inputMode="decimal"
        error={error}
        hint="You will get a notification the first time it crosses."
      />
      <div className="flex flex-col gap-2">
        {/* A submit button, so Return in the field sets the alert. */}
        <PlatformButton size="lg" block submit>
          Set alert
        </PlatformButton>
        {onCancel && (
          <PlatformButton variant="plain" size="lg" block onPress={onCancel}>
            Cancel
          </PlatformButton>
        )}
      </div>
    </form>
  );
}
