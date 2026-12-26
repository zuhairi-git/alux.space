import React from 'react';
import type { DelegateDemoCopy, Result, StepId } from '@/content/portfolio/delegate/demo';
import { isDone, STEPS, type RunState } from './model';
import { DigestText } from './Preview';
import { StatusTag } from './shared';

/** What the run came to, counted from the log and the results. */
export default function RunSummary({
  state,
  copy,
  headingRef,
}: {
  state: RunState;
  copy: DelegateDemoCopy;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
}) {
  const settled = Object.entries(state.results) as [StepId, Result][];
  const changes = settled.filter(([step]) => isDone(state, step) && STEPS[step].risk !== 'reads');
  const count = (...results: Result[]) => settled.filter(([, result]) => results.includes(result)).length;
  const asked = state.log.filter((entry) => ['staged', 'escalated', 'suggested'].includes(entry.event)).length;

  const figures: [string, string, number][] = [
    ['asked', copy.summary.asked, asked],
    ['made', copy.summary.made, changes.length],
    ['alone', copy.summary.alone, changes.filter(([, result]) => result === 'ran').length],
    ['tasks', copy.summary.tasks, count('task')],
    ['dropped', copy.summary.dropped, count('rejected', 'ignored', 'undone', 'leftOut')],
  ];

  return (
    <div className="space-y-6">
      <h4 ref={headingRef} tabIndex={-1} data-run-heading className="scroll-mt-32 space-y-1">
        <StatusTag tone="done">{copy.status.finished}</StatusTag>
        <span className="block type-h3">{copy.summary.title}</span>
      </h4>
      <dl>
        {figures.map(([key, label, value]) => (
          <div key={key} data-figure={key} className="rule-t flex items-baseline justify-between gap-4 py-2">
            <dt className="type-body">{label}</dt>
            <dd className="type-lead font-semibold nums-tabular">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="rule-t space-y-2 pt-3" data-digest>
        <h5 className="type-body-sm text-quiet">{copy.summary.digest}</h5>
        {isDone(state, 'digest') ? (
          <DigestText state={state} copy={copy} />
        ) : (
          <p className="type-body">{state.results.digest === 'task' ? copy.summary.draft : copy.summary.none}</p>
        )}
      </div>
      <p className="type-body-sm text-quiet">{copy.summary.hint}</p>
    </div>
  );
}
