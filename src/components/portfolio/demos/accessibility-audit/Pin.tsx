import React from 'react';

export type CheckState = 'pending' | 'open' | 'passed';

/**
 * The number that ties a place in the sample to its row in the audit: solid
 * while the check fails, an outline once it passes. The rows say the same in
 * words, so it is hidden from assistive technology.
 */
export default function Pin({ number, state }: { number: number; state: CheckState }) {
  return (
    <span aria-hidden="true" data-audit-pin={number} data-state={state} className="mapped-pin">
      {number}
    </span>
  );
}
