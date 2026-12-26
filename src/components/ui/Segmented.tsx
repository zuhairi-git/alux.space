'use client';

import React, { useRef } from 'react';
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
  /** `lg` sets the words at lead size, for the choice a whole demo hangs on. */
  size?: 'md' | 'lg';
  className?: string;
}

/**
 * Segmented — one choice from a short set, all of it visible.
 *
 * A radio group with one tab stop: arrow keys move and select, Tab leaves.
 * The options are plain words; the selected one is semibold and highlighted.
 */
export default function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
  disabled = false,
  size = 'md',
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
      className={`flex max-w-full flex-wrap self-start ${size === 'lg' ? 'gap-x-7' : 'gap-x-5'} ${className}`}
    >
      {options.map((option, index) => {
        const selected = option.value === value;
        return (
          <button
            key={option.value}
            ref={(element) => {
              refs.current[index] = element;
            }}
            type="button"
            role="radio"
            aria-checked={selected}
            tabIndex={index === tabStop ? 0 : -1}
            disabled={disabled}
            onClick={() => onChange(option.value)}
            onKeyDown={(event) => onKeyDown(event, index)}
            className={`inline-flex min-h-11 min-w-11 cursor-pointer items-center gap-1.5 rounded-md text-start ${
              size === 'lg' ? 'type-lead' : 'type-ui-label'
            } text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] disabled:cursor-not-allowed disabled:opacity-50 ${
              selected ? 'font-semibold' : ''
            }`}
          >
            {option.icon && <Icon name={option.icon} size="xs" />}
            <span className="mark-sweep">{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
