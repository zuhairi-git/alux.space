'use client';

import React, { useRef } from 'react';
import Button from './Button';
import Icon from './Icon';

export interface SegmentedOption<T extends string> {
  value: T;
  label: string;
  icon?: string;
}

interface SegmentedProps<T extends string> {
  /** Names the group for assistive technology. */
  label: string;
  options: SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  disabled?: boolean;
  className?: string;
}

/**
 * Segmented — one choice from a short set, all of it visible.
 *
 * A radio group with one tab stop: arrow keys move and select, Tab leaves.
 * The selected segment is marked by a check as well as by colour.
 */
export default function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
  disabled = false,
  className = '',
}: SegmentedProps<T>) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  // With nothing selected, Tab still reaches the first option.
  const tabStop = Math.max(0, options.findIndex((option) => option.value === value));

  const onKeyDown = (event: React.KeyboardEvent, index: number) => {
    const rtl = getComputedStyle(event.currentTarget).direction === 'rtl';
    const last = options.length - 1;
    const moves: Record<string, number> = {
      [rtl ? 'ArrowLeft' : 'ArrowRight']: index === last ? 0 : index + 1,
      [rtl ? 'ArrowRight' : 'ArrowLeft']: index === 0 ? last : index - 1,
      ArrowDown: index === last ? 0 : index + 1,
      ArrowUp: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    };
    const next = moves[event.key];
    if (next === undefined) return;
    event.preventDefault();
    refs.current[next]?.focus();
    onChange(options[next].value);
  };

  return (
    <div
      role="radiogroup"
      aria-label={label}
      aria-disabled={disabled || undefined}
      className={`inline-flex max-w-full flex-wrap gap-1 self-start rounded-xl border border-[var(--border-strong)] bg-[var(--surface-1)] p-1 ${className}`}
    >
      {options.map((option, index) => {
        const selected = option.value === value;
        return (
          <Button
            key={option.value}
            ref={(element) => {
              refs.current[index] = element;
            }}
            type="button"
            variant="tertiary"
            size="sm"
            role="radio"
            aria-checked={selected}
            tabIndex={index === tabStop ? 0 : -1}
            disabled={disabled}
            onClick={() => onChange(option.value)}
            onKeyDown={(event) => onKeyDown(event, index)}
            className={`min-w-11 gap-1.5! rounded-lg! px-3! ${
              selected
                ? 'bg-[var(--project-tint)]! font-semibold! text-[var(--foreground)]! shadow-[inset_0_0_0_1.5px_var(--project-accent)]'
                : 'text-[var(--muted-foreground)]!'
            }`}
          >
            {selected ? (
              <Icon name="check" size="xs" />
            ) : (
              option.icon && <Icon name={option.icon} size="xs" />
            )}
            <span>{option.label}</span>
          </Button>
        );
      })}
    </div>
  );
}
