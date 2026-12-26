import React from 'react';
import type { DelegateDemoCopy } from '@/content/portfolio/delegate/demo';
import { Mark } from '@/design-system';
import { behaviour, canUndo, FLOOR, STEPS, type RunState } from './model';
import Preview from './Preview';
import { fill, StatusTag, stepNumber } from './shared';

/**
 * Confidence as a bar, with a mark where the level draws its line. It is
 * highlighted when it clears that line and grey when it does not. The sentence
 * above it says the same.
 */
function Confidence({ value, floor, copy }: { value: number; floor: number; copy: DelegateDemoCopy }) {
  return (
    <div className="space-y-2">
      <p className="type-body-sm nums-tabular">{fill(copy.confidence, { value, floor })}</p>
      <div aria-hidden="true" className="relative h-4 border-[length:var(--outline-width)] border-[var(--foreground)]">
        <span
          className={`absolute inset-y-0 start-0 ${value >= floor ? 'bg-mark' : 'bg-fill'}`}
          style={{ width: `${value}%` }}
        />
        <span className="absolute -inset-y-2 w-[3px] bg-foreground" style={{ insetInlineStart: `${floor}%` }} />
      </div>
    </div>
  );
}

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rule-t min-w-0 space-y-3 pt-3">
      <h5 className="type-body-sm text-quiet">{title}</h5>
      {children}
    </div>
  );
}

/**
 * The step the agent is on, seen from both sides. The heading takes focus
 * whenever the run moves (see the entry component), so it begins with the
 * state: that is the first thing a screen reader says.
 */
export default function StepPanel({
  state,
  copy,
  headingRef,
}: {
  state: RunState;
  copy: DelegateDemoCopy;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
}) {
  const step = state.current;
  const heading = (status: React.ReactNode, meta: string | null, title: string) => (
    <h4 ref={headingRef} tabIndex={-1} data-run-heading className="scroll-mt-32 space-y-1">
      <span className="flex flex-wrap items-baseline justify-between gap-x-5">
        {status}
        {meta && <span className="type-body-sm font-normal nums-tabular text-quiet">{meta}</span>}
      </span>
      <span className="block type-h3">{title}</span>
    </h4>
  );

  if (!step) {
    return (
      <div className="space-y-3">
        {heading(<StatusTag>{copy.status.idle}</StatusTag>, null, copy.idle.title)}
        <p className="type-body-sm text-quiet">{copy.idle.text}</p>
      </div>
    );
  }

  const { title, does } = copy.steps[step];
  const position = fill(copy.stepOf, stepNumber(state, step));

  if (state.phase === 'replan') {
    return (
      <div className="space-y-3">
        {heading(<StatusTag>{copy.status.replan}</StatusTag>, position, title)}
        <p className="type-body-sm text-quiet">{copy.replan}</p>
      </div>
    );
  }

  const { mode, reason } = behaviour(step, state.level);
  const result = state.phase === 'settled' ? state.results[step] : undefined;
  const { risk, confidence } = STEPS[step];

  // After a decision both columns say what came of it.
  let after: { does: string; sees: string } | null = null;
  if (result && result !== 'ran' && result !== 'leftOut') after = copy.after[result];
  if (step === 'reminder' && result === 'approved') after = copy.after.sent;
  if (step === 'reminder' && result === 'rejected') after = copy.after.rerouted;

  const sees = after?.sees ?? (step === 'read' ? copy.sees.findings : result === 'ran' ? copy.sees.runs : copy.sees[mode]);
  const status = result ? (
    <StatusTag tone={result === 'ran' || result === 'approved' ? 'done' : 'quiet'}>
      {copy.result[result]}
    </StatusTag>
  ) : (
    <StatusTag tone="waiting">
      {mode === 'suggests' ? copy.status.suggests : copy.status.asks}
    </StatusTag>
  );

  return (
    <div className="space-y-5">
      {heading(status, `${position}. ${copy.risk[risk]}`, title)}
      <div className="grid gap-x-8 gap-y-6 @2xl/demo:grid-cols-2 @3xl/demo:grid-cols-1 @4xl/demo:grid-cols-2">
        <Column title={copy.agentDoes}>
          <p className="type-body">{after?.does ?? does[result === 'ran' ? 'runs' : mode]}</p>
          {!after && (
            <>
              <p data-reason className="type-body-sm text-quiet">
                {copy.reasons[reason]}
              </p>
              <Confidence value={confidence} floor={FLOOR[state.level]} copy={copy} />
            </>
          )}
        </Column>
        <Column title={copy.youSee}>
          <p className="type-body">{sees}</p>
          {!after && reason === 'confidence' && (
            <p className="type-body font-semibold">
              <Mark>{copy.question}</Mark>
            </p>
          )}
          {(!result || result === 'ran' || result === 'approved' || result === 'task') && (
            <Preview step={step} state={state} copy={copy} />
          )}
        </Column>
      </div>
      {canUndo(state) && !state.paused && (
        <p className="type-body-sm text-quiet">{copy.undoHint}</p>
      )}
    </div>
  );
}
