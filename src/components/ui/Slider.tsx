'use client';

import React, { useId } from 'react';

interface SliderProps {
  label: string;
  value: number;
  min?: number;
  max?: number;
  step?: number;
  onChange: (value: number) => void;
  /** The value as it is shown and read out, e.g. "25%". Defaults to the number. */
  valueText?: string;
  /** One line under the control. */
  helperText?: string;
  disabled?: boolean;
  /** `lg` sets the label and the value at lead size. */
  size?: 'md' | 'lg';
  className?: string;
}

/**
 * Slider — one number from a range.
 *
 * A native range input, so arrow keys, Home, End and right-to-left all work
 * as the platform does them. The label and the value are always visible. The
 * fill takes the project accent inside a case study and the primary colour
 * elsewhere. Styles are in src/design-system/controls.css.
 */
export default function Slider({
  label,
  value,
  min = 0,
  max = 100,
  step = 1,
  onChange,
  valueText,
  helperText,
  disabled = false,
  size = 'md',
  className = '',
}: SliderProps) {
  const id = useId();
  const large = size === 'lg';
  const share = max > min ? ((value - min) / (max - min)) * 100 : 0;

  return (
    <div className={`${large ? '' : 'space-y-1'} ${disabled ? 'opacity-50' : ''} ${className}`}>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className={`${large ? 'type-lead' : 'type-ui-label'} text-[var(--foreground)]`}>
          {label}
        </label>
        <output
          htmlFor={id}
          className={`${large ? 'type-lead font-semibold nums-tabular' : 'type-ui-data'} text-[var(--foreground)]`}
          dir="ltr"
        >
          {valueText ?? value}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        aria-valuetext={valueText}
        aria-describedby={helperText ? `${id}-helper` : undefined}
        onChange={(event) => onChange(Number(event.target.value))}
        className="ds-slider"
        style={{ '--slider-share': `${share}%` } as React.CSSProperties}
      />
      {helperText && (
        <p id={`${id}-helper`} className="type-ui-meta text-[var(--muted-foreground)]">
          {helperText}
        </p>
      )}
    </div>
  );
}
