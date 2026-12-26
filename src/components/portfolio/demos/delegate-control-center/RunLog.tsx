import React from 'react';
import type { DelegateDemoCopy } from '@/content/portfolio/delegate/demo';
import { clock, type LogEntry } from './model';
import { fill } from './shared';

const UNDO_SECONDS = 30;

function entryText(entry: LogEntry, copy: DelegateDemoCopy): string {
  const step = entry.step ? copy.steps[entry.step] : undefined;
  switch (entry.event) {
    case 'ran':
    case 'staged':
    case 'escalated':
    case 'suggested':
      return fill(step?.log[entry.event] ?? step?.title ?? '', { until: clock(entry.at + UNDO_SECONDS) });
    case 'paused':
      return fill(copy.log.paused, { n: entry.position ?? 1, total: entry.total ?? 1 });
    case 'level':
      return fill(copy.log.level, { level: entry.level ? copy.levels[entry.level].label : '' });
    case 'resumed':
      return copy.log.resumed;
    case 'finished':
      return copy.log.finished;
    default:
      return fill(copy.log[entry.event], { step: step?.title ?? '' });
  }
}

/** The log is not a live region: each step moves focus, and that already announces it. */
export default function RunLog({ log, copy }: { log: LogEntry[]; copy: DelegateDemoCopy }) {
  return (
    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-2)] p-4 sm:p-5 space-y-3">
      <h4 id="delegate-log" className="type-ui-heading">
        {copy.log.title}
      </h4>
      {log.length === 0 ? (
        <p className="type-ui-body text-[var(--muted-foreground)]">{copy.log.empty}</p>
      ) : (
        <ol aria-labelledby="delegate-log" className="space-y-2">
          {log.map((entry, index) => (
            <li key={index} className="flex items-start gap-3">
              <span dir="ltr" className="shrink-0 type-ui-data text-[var(--muted-foreground)]">
                {clock(entry.at)}
              </span>
              <span className="min-w-0 type-ui-body wrap-anywhere">{entryText(entry, copy)}</span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
