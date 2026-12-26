import React from 'react';

export type CheckState = 'pending' | 'open' | 'passed';

const LOOK: Record<CheckState, string> = {
  pending: 'border-[var(--foreground)] text-foreground',
  open: 'border-[var(--foreground)] bg-foreground text-background',
  passed: 'border-[var(--mark)] bg-mark text-mark-ink',
};

/**
 * The number that ties a place in the sample to its row in the audit. It is
 * highlighted once the check passes. The rows say the same in words, so it is
 * hidden from assistive technology.
 */
export default function Pin({ number, state }: { number: number; state: CheckState }) {
  return (
    <span
      aria-hidden="true"
      data-audit-pin={number}
      className={`flex size-7 shrink-0 items-center justify-center border-[length:var(--outline-width)] type-micro font-semibold nums-tabular ${LOOK[state]}`}
    >
      {number}
    </span>
  );
}
