'use client';

import React, { useRef } from 'react';
import { Button, Icon } from '@/design-system';
import { cx } from './parts';

// Controls built on the design-system Button, so each one inherits its target
// size (44px on touch, 36px with a pointer), focus ring and disabled state.

/* ── Checkbox ───────────────────────────────────────────────── */

export function Checkbox({
  checked,
  onChange,
  label,
  className = '',
}: {
  checked: boolean | 'mixed';
  onChange: () => void;
  /** Read by assistive technology; the box itself has no visible text. */
  label: string;
  className?: string;
}) {
  const on = checked !== false;
  return (
    <Button
      type="button"
      variant="icon"
      size="sm"
      role="checkbox"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className={cx('rounded-lg!', className)}
    >
      <span
        aria-hidden="true"
        className={cx(
          'flex size-[18px] items-center justify-center rounded-[5px] border-[1.5px] transition-colors duration-150',
          on
            ? 'border-[var(--project-accent)] bg-[var(--project-accent)] text-[var(--project-accent-contrast)]'
            : 'border-[var(--lanes-control-border)] bg-transparent text-transparent'
        )}
      >
        <svg viewBox="0 0 16 16" className="size-3" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          {checked === 'mixed' ? <path d="M3.5 8h9" /> : <path d="M3 8.5l3.2 3L13 4.5" />}
        </svg>
      </span>
    </Button>
  );
}

/* ── Switch ─────────────────────────────────────────────────────
   The design-system Toggle has a 24px-high target and its thumb travels the
   wrong way in right-to-left, so the portal draws its own on Button. The
   state is shown by position, colour and a written On / Off. */

export function Switch({
  checked,
  onChange,
  label,
  describedBy,
  disabled = false,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  describedBy?: string;
  disabled?: boolean;
}) {
  return (
    <Button
      type="button"
      variant="tertiary"
      size="sm"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      aria-describedby={describedBy}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className="shrink-0 gap-2! rounded-full! px-2!"
    >
      <span aria-hidden="true" className="w-6 type-ui-meta font-medium text-[var(--foreground)] lanes-num">
        {checked ? 'On' : 'Off'}
      </span>
      <span
        aria-hidden="true"
        className={cx(
          'relative block h-6 w-10 rounded-full border-[1.5px] transition-colors duration-200',
          checked
            ? 'border-[var(--project-accent)] bg-[var(--project-accent)]'
            : 'border-[var(--lanes-control-border)] bg-transparent'
        )}
      >
        <span
          className={cx(
            'absolute start-[3px] top-[3px] block size-[15px] rounded-full transition-transform duration-200 ease-out',
            checked
              ? 'translate-x-4 bg-[var(--project-accent-contrast)] rtl:-translate-x-4'
              : 'translate-x-0 bg-[var(--lanes-control-border)]'
          )}
        />
      </span>
    </Button>
  );
}

/* ── Segmented control ──────────────────────────────────────────
   A single choice from a short set: a radio group with a roving tab stop.
   Arrow keys move and select; Tab leaves the group. */

export interface SegmentOption<T extends string> {
  value: T;
  label: string;
  /** Shown after the label, e.g. a count. */
  meta?: string | number;
}

export function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
  disabled = false,
  className = '',
}: {
  label: string;
  options: SegmentOption<T>[];
  value: T;
  onChange: (value: T) => void;
  disabled?: boolean;
  className?: string;
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: React.KeyboardEvent, index: number) => {
    const rtl = getComputedStyle(event.currentTarget).direction === 'rtl';
    const forward = rtl ? 'ArrowLeft' : 'ArrowRight';
    const back = rtl ? 'ArrowRight' : 'ArrowLeft';
    let next = -1;
    if (event.key === forward || event.key === 'ArrowDown') next = (index + 1) % options.length;
    else if (event.key === back || event.key === 'ArrowUp') next = (index - 1 + options.length) % options.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = options.length - 1;
    if (next < 0) return;
    event.preventDefault();
    refs.current[next]?.focus();
    onChange(options[next].value);
  };

  return (
    <div
      role="radiogroup"
      aria-label={label}
      aria-disabled={disabled || undefined}
      className={cx(
        'inline-flex max-w-full flex-wrap gap-1 self-start rounded-xl border border-[var(--border-strong)] bg-[var(--surface-1)] p-1',
        className
      )}
    >
      {options.map((option, index) => {
        const selected = option.value === value;
        return (
          <Button
            key={option.value}
            ref={(el) => {
              refs.current[index] = el;
            }}
            type="button"
            variant="tertiary"
            size="sm"
            role="radio"
            aria-checked={selected}
            tabIndex={selected ? 0 : -1}
            disabled={disabled}
            onClick={() => onChange(option.value)}
            onKeyDown={(event) => onKeyDown(event, index)}
            className={cx(
              'min-w-11 gap-1.5! rounded-lg! px-3!',
              selected
                ? 'bg-[var(--lanes-tint)]! font-semibold! text-[var(--primary)]! shadow-[inset_0_0_0_1.5px_var(--project-accent)]'
                : 'text-[var(--muted-foreground)]!'
            )}
          >
            {selected && <Icon name="check" size="xs" />}
            <span>{option.label}</span>
            {option.meta !== undefined && <span className="type-ui-data font-normal">{option.meta}</span>}
          </Button>
        );
      })}
    </div>
  );
}

/* ── Sortable column header ─────────────────────────────────── */

export function SortButton({
  label,
  active,
  dir,
  onClick,
  numeric = false,
}: {
  label: string;
  active: boolean;
  dir: 'asc' | 'desc';
  onClick: () => void;
  numeric?: boolean;
}) {
  return (
    <Button
      type="button"
      variant="tertiary"
      size="sm"
      onClick={onClick}
      className={cx(
        '-mx-2 gap-1.5! rounded-lg! px-2! type-ui-label!',
        numeric && 'flex-row-reverse',
        active ? 'text-[var(--foreground)]!' : 'text-[var(--muted-foreground)]!'
      )}
    >
      <span>{label}</span>
      <Icon
        name={active ? (dir === 'asc' ? 'arrow-up' : 'arrow-down') : 'sort'}
        size="xs"
        className={active ? 'text-[var(--primary)]' : 'opacity-70'}
      />
    </Button>
  );
}
