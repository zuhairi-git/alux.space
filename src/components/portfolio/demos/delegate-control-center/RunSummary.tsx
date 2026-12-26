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
    <div className="space-y-5">
      <h4 ref={headingRef} tabIndex={-1} data-run-heading className="scroll-mt-32 rounded-lg outline-offset-8! space-y-2">
        <StatusTag icon="check_circle" tone="done">
          {copy.status.finished}
        </StatusTag>
        <span className="block type-ui-title">{copy.summary.title}</span>
      </h4>
      <div className="grid gap-x-8 gap-y-6 @2xl/demo:grid-cols-2 @3xl/demo:grid-cols-1 @4xl/demo:grid-cols-2">
        <dl className="divide-y divide-[var(--border-subtle)] self-start">
          {figures.map(([key, label, value]) => (
            <div key={key} data-figure={key} className="flex items-baseline justify-between gap-4 py-2 first:pt-0">
              <dt className="type-ui-body text-[var(--muted-foreground)]">{label}</dt>
              <dd className="type-ui-heading nums-tabular">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="space-y-3" data-digest>
          <h5 className="type-ui-label font-semibold text-[var(--project-accent)]">{copy.summary.digest}</h5>
          <div className="rounded-xl border border-[var(--border-subtle)] p-3">
            {isDone(state, 'digest') ? (
              <DigestText state={state} copy={copy} />
            ) : (
              <p className="type-ui-body">
                {state.results.digest === 'task' ? copy.summary.draft : copy.summary.none}
              </p>
            )}
          </div>
        </div>
      </div>
      <p className="type-ui-body text-[var(--muted-foreground)]">{copy.summary.hint}</p>
    </div>
  );
}
