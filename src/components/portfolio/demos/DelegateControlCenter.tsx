'use client';

import React, { useEffect, useReducer, useRef, useState } from 'react';
import { delegateDemo, type Level, type Limit } from '@/content/portfolio/delegate/demo';
import { localize } from '@/content/schema';
import { Button, Mark, Segmented, Toggle } from '@/design-system';
import {
  behaviour,
  canUndo,
  FLOOR,
  initialState,
  isLeftOut,
  LIMITED_STEP,
  planOf,
  reduce,
  type RunAction,
  type RunState,
} from './delegate-control-center/model';
import RunLog from './delegate-control-center/RunLog';
import RunPlan from './delegate-control-center/RunPlan';
import RunSummary from './delegate-control-center/RunSummary';
import StepPanel from './delegate-control-center/StepPanel';
import { fill, stepNumber } from './delegate-control-center/shared';
import Bench from './Bench';
import { Figure } from './parts';
import type { DemoProps } from './index';

const LEVELS: Level[] = ['suggest', 'stage', 'autopilot'];
const LIMITS: Limit[] = ['messages', 'tickets'];

/** How a run divides at the current level. A step taken out by a limit counts for neither. */
function divide(state: RunState) {
  const steps = planOf(state).filter((step) => !isLeftOut(state, step));
  const alone = steps.filter((step) => behaviour(step, state.level).mode === 'runs').length;
  return { alone, stops: steps.length - alone };
}

/**
 * Delegate's autonomy dial on one task. The visitor sets how far the agent may
 * go, then plays the run: the same five steps stop in different places.
 *
 * Moving the run replaces the buttons that were just used, so focus goes to
 * the heading of the step. Changes that leave focus where it is (the level,
 * the pause, the limits) are announced instead.
 */
export default function DelegateControlCenter({ locale }: DemoProps) {
  const copy = localize(delegateDemo, locale);
  const [state, dispatch] = useReducer(reduce, 'stage', initialState);
  const [message, setMessage] = useState('');
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [moves, setMoves] = useState(0);

  useEffect(() => {
    if (moves > 0) headingRef.current?.focus();
  }, [moves]);

  /** An action after which the visitor is looking at another step or another state of it. */
  const move = (action: RunAction) => {
    dispatch(action);
    setMessage('');
    setMoves((count) => count + 1);
  };

  const setLevel = (level: Level) => {
    if (level === state.level) return;
    dispatch({ type: 'level', level });
    const { alone, stops } = divide(reduce(state, { type: 'level', level }));
    setMessage(`${copy.levels[level].label}. ${copy.counts.alone}: ${alone}. ${copy.counts.stops}: ${stops}.`);
  };

  const pauseTitle = state.current ? fill(copy.pause.title, stepNumber(state, state.current)) : '';
  const togglePause = () => {
    dispatch({ type: 'pause' });
    setMessage(state.paused ? copy.resumed : `${pauseTitle}. ${copy.pause.text}`);
  };

  const setLimit = (limit: Limit, on: boolean) => {
    dispatch({ type: 'limit', limit, on });
    setMessage(on ? copy.limitSet[limit] : copy.limitOff);
  };

  const { alone, stops } = divide(state);
  const running = state.phase !== 'idle' && state.phase !== 'finished';
  const hasNext = planOf(state).some((step) => !state.results[step] && !isLeftOut(state, step));
  const openLimits = LIMITS.filter((limit) => !state.results[LIMITED_STEP[limit]]);
  const suggesting = state.level === 'suggest';

  const counts = [
    ['alone', copy.counts.alone, alone],
    ['stops', copy.counts.stops, stops],
    ['floor', copy.counts.floor, fill(copy.percent, { n: FLOOR[state.level] })],
  ] as const;

  return (
    <Bench note={<p>{copy.scripted}</p>}>
      <p role="status" className="sr-only">
        {message}
      </p>
      <div>
        <Segmented
          size="lg"
          label={copy.level}
          options={LEVELS.map((level) => ({ value: level, label: copy.levels[level].label }))}
          value={state.level}
          onChange={setLevel}
        />
        <p className="mt-2 type-lead measure-reading" data-summary>
          {copy.levels[state.level].summary}
        </p>
        <dl className="mt-8 grid grid-cols-3 gap-x-5 gap-y-5 @xl/demo:gap-x-8">
          {counts.map(([key, label, value]) => (
            <Figure key={key} data-count={key} label={label} value={value} />
          ))}
        </dl>
      </div>

      <div className="mt-12 grid gap-x-16 gap-y-12 @3xl/demo:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] @3xl/demo:items-start">
        <RunPlan state={state} copy={copy} />

        <div className="min-w-0 space-y-7">
          {state.phase === 'finished' ? (
            <RunSummary state={state} copy={copy} headingRef={headingRef} />
          ) : (
            <StepPanel state={state} copy={copy} headingRef={headingRef} />
          )}

          {state.paused && (
            <div className="space-y-3">
              <p className="type-lead font-semibold">
                <Mark>{pauseTitle}</Mark>
              </p>
              <p className="type-body">{openLimits.length > 0 ? copy.pause.text : copy.pause.none}</p>
              {openLimits.length > 0 && (
                <div className="flex flex-col items-start gap-3">
                  {openLimits.map((limit) => (
                    <Toggle
                      key={limit}
                      className="min-h-11"
                      label={copy.limits[limit]}
                      checked={state.limits[limit]}
                      onChange={(on) => setLimit(limit, on)}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            {!state.paused && state.phase === 'asking' && (
              <>
                <Button onClick={() => move({ type: 'decide', yes: true })}>
                  {suggesting ? copy.actions.makeTask : copy.actions.approve}
                </Button>
                <Button variant="secondary" onClick={() => move({ type: 'decide', yes: false })}>
                  {suggesting ? copy.actions.ignore : copy.actions.reject}
                </Button>
              </>
            )}
            {!state.paused && state.phase !== 'asking' && state.phase !== 'finished' && (
              <Button onClick={() => move({ type: 'next' })}>
                {state.phase === 'idle' ? copy.actions.start : hasNext ? copy.actions.next : copy.actions.finish}
              </Button>
            )}
            {!state.paused && canUndo(state) && (
              <Button variant="secondary" onClick={() => move({ type: 'undo' })}>
                {copy.actions.undo}
              </Button>
            )}
            {state.phase === 'finished' && (
              <Button onClick={() => move({ type: 'reset' })}>{copy.actions.again}</Button>
            )}
            {running && (
              <div className={`flex flex-wrap items-center gap-x-5 ${state.paused ? '' : '@4xl/demo:ms-auto'}`}>
                <Button variant={state.paused ? 'primary' : 'tertiary'} onClick={togglePause}>
                  {state.paused ? copy.actions.resume : copy.actions.pause}
                </Button>
                <Button variant="tertiary" onClick={() => move({ type: 'reset' })}>
                  {copy.actions.reset}
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-12">
        <RunLog log={state.log} copy={copy} />
      </div>
    </Bench>
  );
}
