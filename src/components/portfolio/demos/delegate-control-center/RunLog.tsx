import React from 'react';
import type { DelegateDemoCopy } from '@/content/portfolio/delegate/demo';
import { GroupHead } from '../parts';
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
    <div>
      <GroupHead id="delegate-log" className="pb-2">
        {copy.log.title}
      </GroupHead>
      {log.length === 0 ? (
        <p className="type-body-sm text-quiet">{copy.log.empty}</p>
      ) : (
        <ol aria-labelledby="delegate-log">
          {log.map((entry, index) => (
            <li key={index} className="flex items-baseline gap-5 py-2 not-first:rule-t">
              <span dir="ltr" className="shrink-0 type-body-sm nums-tabular text-quiet">
                {clock(entry.at)}
              </span>
              <span className="min-w-0 type-body wrap-anywhere">{entryText(entry, copy)}</span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
