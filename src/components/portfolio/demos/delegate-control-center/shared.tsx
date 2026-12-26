import React from 'react';
import type { DelegateDemoCopy, Result, StepId } from '@/content/portfolio/delegate/demo';
import { Icon } from '@/design-system';
import { isDone, planOf, type RunState } from './model';

/** Puts values into the {gaps} of a text from the content files. */
export function fill(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (gap, key) => (key in values ? String(values[key]) : gap));
}

export const RESULT_ICON: Record<Result, string> = {
  ran: 'check',
  approved: 'how_to_reg',
  task: 'checklist',
  rejected: 'close',
  ignored: 'close',
  undone: 'replay',
  leftOut: 'horizontal_rule',
};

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

/** A short state, always an icon and words together. */
export function StatusTag({
  icon,
  tone = 'quiet',
  children,
}: {
  icon: string;
  tone?: 'quiet' | 'waiting' | 'done';
  children: React.ReactNode;
}) {
  const tones = {
    quiet: 'border-[var(--border-strong)] text-[var(--muted-foreground)]',
    waiting: 'border-[var(--color-warning-border)] bg-[var(--color-warning-bg)] text-[var(--foreground)]',
    done: 'border-[var(--project-rule)] bg-[var(--project-tint)] text-[var(--foreground)]',
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 type-ui-label ${tones[tone]}`}
    >
      <Icon name={icon} size="xs" />
      {children}
    </span>
  );
}
