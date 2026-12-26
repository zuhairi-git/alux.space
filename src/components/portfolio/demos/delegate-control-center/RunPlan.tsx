import React from 'react';
import type { DelegateDemoCopy } from '@/content/portfolio/delegate/demo';
import { behaviour, isLeftOut, planOf, STEPS, type RunState } from './model';

/**
 * The whole run at a glance: what each step will do at this level, or how it
 * ended. The steps hang on one line, each with a mark of its own shape: a
 * point runs by itself, a ring waits for the visitor, a full round is done, a
 * cross was dropped. The step the agent is on has the accent.
 */
export default function RunPlan({ state, copy }: { state: RunState; copy: DelegateDemoCopy }) {
  return (
    <div className="min-w-0">
      <h4 id="delegate-plan" className="type-h3">
        {copy.plan}
      </h4>
      <ol aria-labelledby="delegate-plan" className="run-track mt-3">
        {planOf(state).map((step) => {
          const result = isLeftOut(state, step) ? 'leftOut' : state.results[step];
          const isCurrent = state.current === step && state.phase !== 'finished';
          const dropped = result === 'rejected' || result === 'ignored' || result === 'undone' || result === 'leftOut';
          const { mode } = behaviour(step, state.level);
          return (
            <li key={step} aria-current={isCurrent ? 'step' : undefined} data-step={step} className="run-step">
              <span
                aria-hidden="true"
                className="run-mark"
                data-mark={dropped ? 'dropped' : result ? 'done' : mode === 'runs' ? 'runs' : 'stops'}
              />
              <span
                className={`block type-lead ${isCurrent ? 'text-[var(--primary)]' : ''} ${dropped ? 'line-through decoration-1' : ''}`}
              >
                {copy.steps[step].title}
              </span>
              <span className="block type-body-sm">
                <span data-outcome className="font-semibold">
                  {result ? copy.result[result] : copy.mode[mode]}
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
