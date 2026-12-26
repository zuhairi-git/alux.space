import React from 'react';
import { Icon } from '@/design-system';
import { STATE_TEXT } from './tones';

export type CheckState = 'pending' | 'open' | 'passed';

/**
 * The number that ties a place in the sample to its row in the audit. It turns
 * into a check mark once the check passes. The rows say the same in words, so
 * it is hidden from assistive technology.
 */
export default function Pin({ number, state }: { number: number; state: CheckState }) {
  const tone = {
    pending: 'border-[var(--border-strong)] text-[var(--muted-foreground)]',
    open: `border-[var(--color-error)] ${STATE_TEXT.open}`,
    passed: `border-[var(--color-success)] bg-[var(--color-success-bg)] ${STATE_TEXT.passed}`,
  }[state];
  return (
    <span
      aria-hidden="true"
      data-audit-pin={number}
      className={`flex size-6 shrink-0 items-center justify-center rounded-full border type-ui-meta nums-tabular font-semibold ${tone}`}
    >
      {state === 'passed' ? <Icon name="check" size="xs" /> : number}
    </span>
  );
}
