import React from 'react';
import type { DelegateDemoCopy } from '@/content/portfolio/delegate/demo';
import { behaviour, isLeftOut, planOf, STEPS, type RunState } from './model';

/**
 * The whole run at a glance: what each step will do at this level, or how it
 * ended. The step the agent is on is highlighted, and what was dropped is
 * struck through.
 */
export default function RunPlan({ state, copy }: { state: RunState; copy: DelegateDemoCopy }) {
  return (
    <div className="rule-t-strong min-w-0">
      <h4 id="delegate-plan" className="pt-4 pb-3 type-lead font-semibold">
        {copy.plan}
      </h4>
      <ol aria-labelledby="delegate-plan" className="rule-b">
        {planOf(state).map((step) => {
          const result = isLeftOut(state, step) ? 'leftOut' : state.results[step];
          const isCurrent = state.current === step && state.phase !== 'finished';
          const dropped = result === 'rejected' || result === 'ignored' || result === 'undone' || result === 'leftOut';
          return (
            <li
              key={step}
              aria-current={isCurrent ? 'step' : undefined}
              data-step={step}
              className="rule-t mark-fill py-3 aria-[current=step]:px-3"
            >
              <span
                className={`block type-lead ${result ? '' : 'font-semibold'} ${dropped ? 'line-through decoration-2' : ''}`}
              >
                {copy.steps[step].title}
              </span>
              <span className="block type-body-sm">
                <span data-outcome className="font-semibold">
                  {result ? copy.result[result] : copy.mode[behaviour(step, state.level).mode]}
                </span>
                <span className="text-quiet">. {copy.risk[STEPS[step].risk]}</span>
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
