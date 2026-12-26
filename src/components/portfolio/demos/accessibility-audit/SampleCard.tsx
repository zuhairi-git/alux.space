import React, { useId } from 'react';
import { Button, Icon, Input } from '@/design-system';
import type { AuditCopy } from '@/content/portfolio/accessibility/demo';
import { CHECK_IDS, type CheckId } from './engine';
import Pin, { type CheckState } from './Pin';
import { PROJECT_BUTTON, STATE_TEXT } from './tones';

export type Fixes = Record<CheckId, boolean>;

export interface SampleState {
  email: string;
  guests: number;
  saved: boolean;
  booked: boolean;
}

export const INITIAL_SAMPLE: SampleState = { email: '', guests: 2, saved: false, booked: false };

const MAX_GUESTS = 8;
const EMAIL_ID = 'audit-sample-email';

const TABLES = [
  { time: '18:00', state: 'free' },
  { time: '19:00', state: 'full' },
  { time: '20:30', state: 'free' },
] as const;

/** One place in the card that the audit looks at, behind its number. */
function Row({
  id,
  states,
  center,
  children,
}: {
  id: CheckId;
  states: Record<CheckId, CheckState>;
  center?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={`flex gap-3 ${center ? 'items-center' : 'items-start'}`}>
      <Pin number={CHECK_IDS.indexOf(id) + 1} state={states[id]} />
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}

function StateMark({ state, label, fixed }: { state: 'free' | 'full'; label: string; fixed: boolean }) {
  if (!fixed) {
    return (
      <span data-state-mark={state} className="inline-flex">
        <span
          className={`size-2.5 rounded-full ${state === 'free' ? 'bg-[var(--color-success)]' : 'bg-[var(--color-error)]'}`}
        />
      </span>
    );
  }
  return (
    <span
      data-state-mark={state}
      className={`inline-flex items-center gap-1 ${STATE_TEXT[state === 'free' ? 'passed' : 'open']}`}
    >
      <Icon name={state === 'free' ? 'check' : 'close'} size="xs" />
      {label}
    </span>
  );
}

/**
 * The interface under audit. Each fault is a real property of the markup or
 * the style, and each fix changes that property and nothing else. The faults
 * never stop the card from working: every control can be reached, has a visible
 * focus ring and answers the keyboard.
 *
 * Nothing in the card has a transition, because the audit measures it in the
 * moment after a change.
 */
export default function SampleCard({
  copy,
  fixes,
  states,
  sample,
  onSample,
}: {
  copy: AuditCopy['sample'];
  fixes: Fixes;
  states: Record<CheckId, CheckState>;
  sample: SampleState;
  onSample: (change: Partial<SampleState>) => void;
}) {
  const guestsId = useId();
  const Heading = fixes.heading ? 'h5' : 'h6';
  const stepper = fixes.target ? 'size-11!' : 'size-4.5! rounded-sm!';

  const step = (icon: string, label: string, to: number) => {
    const blocked = to < 1 || to > MAX_GUESTS;
    return (
      <Button
        type="button"
        variant="icon"
        aria-label={label}
        aria-disabled={blocked}
        onClick={() => !blocked && onSample({ guests: to })}
        className={`${stepper} border-[var(--border-strong)]! text-[var(--foreground)]!`}
      >
        <Icon name={icon} size="xs" />
      </Button>
    );
  };

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        onSample({ booked: true });
      }}
      className="space-y-5 [&_*]:transition-none!"
    >
      <Row id="heading" states={states}>
        <Heading className="-mt-0.5 type-ui-title text-[var(--foreground)]">{copy.heading}</Heading>
      </Row>

      <Row id="contrast" states={states}>
        <p
          className="type-ui-body pt-0.5"
          style={{
            color: fixes.contrast
              ? 'var(--muted-foreground)'
              : 'color-mix(in srgb, var(--foreground) 38%, var(--surface-1))',
          }}
        >
          {copy.help}
        </p>
      </Row>

      <Row id="label" states={states}>
        <div data-field className="space-y-1.5 pt-0.5">
          {/* Broken: the label is on screen, but nothing connects it to the field. */}
          <label htmlFor={fixes.label ? EMAIL_ID : undefined} className="block type-ui-label text-[var(--foreground)]">
            {copy.email}
          </label>
          <Input
            id={EMAIL_ID}
            type="email"
            autoComplete="email"
            dir="ltr"
            value={sample.email}
            onChange={(event) => onSample({ email: event.target.value })}
          />
        </div>
      </Row>

      <Row id="target" states={states} center>
        <div role="group" aria-labelledby={guestsId} className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <span id={guestsId} className="type-ui-label text-[var(--foreground)]">
            {copy.guests}
          </span>
          <output className="min-w-4 text-center type-ui-body font-semibold nums-tabular text-[var(--foreground)]">
            {sample.guests}
          </output>
          <span className={`flex ${fixes.target ? 'gap-2' : 'gap-0.5'}`}>
            {step('horizontal_rule', copy.fewer, sample.guests - 1)}
            {step('add', copy.more, sample.guests + 1)}
          </span>
        </div>
      </Row>

      <Row id="color" states={states}>
        <div className="space-y-2 pt-0.5">
          <p className="type-ui-label text-[var(--foreground)]">{copy.tonight}</p>
          <ul className="divide-y divide-[var(--border-subtle)] rounded-lg border border-[var(--border-subtle)]">
            {TABLES.map((table) => (
              <li
                key={table.time}
                className="flex items-center justify-between gap-3 px-3 py-1.5 type-ui-label text-[var(--foreground)]"
              >
                <span className="nums-tabular" dir="ltr">
                  {table.time}
                </span>
                <StateMark state={table.state} label={copy[table.state]} fixed={fixes.color} />
              </li>
            ))}
          </ul>
        </div>
      </Row>

      <Row id="name" states={states} center>
        <div className="flex flex-wrap items-center gap-3">
          <Button
            type="button"
            variant="icon"
            aria-label={fixes.name ? copy.save : undefined}
            aria-pressed={sample.saved}
            onClick={() => onSample({ saved: !sample.saved })}
            className={`size-11! rounded-xl! border-[var(--border-strong)]! ${
              sample.saved
                ? 'bg-[var(--project-accent)]! text-[var(--project-accent-contrast)]!'
                : 'text-[var(--foreground)]!'
            }`}
          >
            <Icon name="bookmark" size="sm" variant={sample.saved ? 'filled' : 'outline'} />
          </Button>
          <Button
            type="submit"
            className={`min-h-11 rounded-xl ${PROJECT_BUTTON}`}
          >
            {copy.book}
          </Button>
        </div>
      </Row>

      <p role="status" className="ps-9 type-ui-body text-[var(--foreground)] empty:-mt-5">
        {sample.booked ? copy.booked : ''}
      </p>
    </form>
  );
}
