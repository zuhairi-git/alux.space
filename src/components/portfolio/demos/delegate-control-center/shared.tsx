import React from 'react';
import type { DelegateDemoCopy, StepId } from '@/content/portfolio/delegate/demo';
import { Mark } from '@/design-system';
import { isDone, planOf, type RunState } from './model';

/** Puts values into the {gaps} of a text from the content files. */
export function fill(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (gap, key) => (key in values ? String(values[key]) : gap));
}

/** What the digest says. It is put together from what happened to each step before it. */
export function digestLines(state: RunState, copy: DelegateDemoCopy): string[] {
  const line = (step: 'threads' | 'ticket' | 'reminder') => {
    if (isDone(state, step)) return copy.digest[step].done;
    return state.results[step] === 'task' ? copy.digest[step].todo : copy.digest[step].open;
  };
  const followUp = isDone(state, 'agenda')
    ? copy.digest.agenda.done
    : state.results.agenda === 'task'
      ? copy.digest.reminder.todo
      : line('reminder');
  return [line('threads'), line('ticket'), followUp];
}

export function stepNumber(state: RunState, step: StepId): { n: number; total: number } {
  const plan = planOf(state);
  return { n: plan.indexOf(step) + 1, total: plan.length };
}

/** Where the run stands, in words. In the accent while it waits for the visitor. */
export function StatusTag({
  tone = 'quiet',
  children,
}: {
  tone?: 'quiet' | 'waiting' | 'done';
  children: React.ReactNode;
}) {
  if (tone === 'waiting') return <Mark className="type-body font-semibold">{children}</Mark>;
  return <span className={`type-body ${tone === 'done' ? 'font-semibold' : 'text-quiet'}`}>{children}</span>;
}
