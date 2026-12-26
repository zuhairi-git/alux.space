import React from 'react';
import type { DelegateDemoCopy } from '@/content/portfolio/delegate/demo';
import { Icon } from '@/design-system';
import { behaviour, isLeftOut, planOf, STEPS, type RunState } from './model';
import { RESULT_ICON } from './shared';

/** The whole run at a glance: what each step will do at this level, or how it ended. */
export default function RunPlan({ state, copy }: { state: RunState; copy: DelegateDemoCopy }) {
  return (
    <div className="space-y-3">
      <h4 id="delegate-plan" className="type-ui-heading">
        {copy.plan}
      </h4>
      <ol aria-labelledby="delegate-plan" className="surface-elevated rounded-2xl divide-y divide-[var(--border-subtle)] overflow-hidden">
        {planOf(state).map((step, index) => {
          const result = isLeftOut(state, step) ? 'leftOut' : state.results[step];
          const isCurrent = state.current === step && state.phase !== 'finished';
          return (
            <li
              key={step}
              aria-current={isCurrent ? 'step' : undefined}
              data-step={step}
              className={`flex items-start gap-3 border-s-2 px-3 py-3 ${
                isCurrent
                  ? 'border-s-[var(--project-accent)] bg-[var(--project-tint)]'
                  : 'border-s-transparent'
              }`}
            >
              <span
                aria-hidden="true"
                className={`mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border type-ui-meta nums-tabular ${
                  result
                    ? 'border-[var(--project-rule)] text-[var(--project-accent)]'
                    : 'border-[var(--border-strong)] text-[var(--muted-foreground)]'
                }`}
              >
                {result ? <Icon name={RESULT_ICON[result]} size="xs" /> : index + 1}
              </span>
              <span className="min-w-0 space-y-0.5">
                <span className="block type-ui-body font-medium text-[var(--foreground)]">
                  {copy.steps[step].title}
                </span>
                <span className="block type-ui-meta text-[var(--muted-foreground)]">
                  {copy.risk[STEPS[step].risk]}
                  {' · '}
                  <span data-outcome className="font-semibold text-[var(--foreground)]">
                    {result ? copy.result[result] : copy.mode[behaviour(step, state.level).mode]}
                  </span>
                </span>
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
