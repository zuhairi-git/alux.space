'use client';

import React, { forwardRef, useId } from 'react';

interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  helperText?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  /** `box` for forms; `line` is a single rule under the text, for a search beside a list. */
  variant?: 'box' | 'line';
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, helperText, error, leftIcon, rightIcon, variant = 'box', className = '', id, disabled, ...props }, ref) => {
    const autoId = useId();
    const inputId = id || autoId;
    const helperId = `${inputId}-helper`;
    const errorId = `${inputId}-error`;
    const describedBy = [error ? errorId : null, helperText && !error ? helperId : null]
      .filter(Boolean)
      .join(' ') || undefined;

    return (
      <div className={`flex flex-col gap-1.5 ${className}`}>
        {label && (
          <label
            htmlFor={inputId}
            className="type-ui-label font-semibold text-[var(--foreground)]"
          >
            {label}
          </label>
        )}

        <div className="relative">
          {leftIcon && (
            <span className="absolute start-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)] pointer-events-none">
              {leftIcon}
            </span>
          )}

          <input
            ref={ref}
            id={inputId}
            disabled={disabled}
            aria-invalid={!!error}
            aria-describedby={describedBy}
            className={[
              'ds-input',
              // Never under 16px on small screens: iOS zooms the page when a focused field is smaller.
              'w-full h-12 type-body md:type-ui-body text-[var(--foreground)]',
              variant === 'line'
                ? 'px-0 bg-transparent border-b-[length:var(--outline-width)]'
                : 'px-3.5 bg-[var(--background)] border-[length:var(--outline-width)] rounded-md',
              'placeholder:text-[var(--muted-foreground)]',
              'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]',
              error ? 'border-[var(--color-error)]' : 'border-[var(--border-strong)]',
              disabled && 'opacity-50 cursor-not-allowed',
              leftIcon ? 'ps-10' : '',
              rightIcon ? 'pe-10' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            {...props}
          />

          {rightIcon && (
            <span className="absolute end-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)] pointer-events-none">
              {rightIcon}
            </span>
          )}
        </div>

        {error && (
          <p id={errorId} className="type-ui-meta font-semibold text-[var(--color-error)]" role="alert">
            {error}
          </p>
        )}
        {helperText && !error && (
          <p id={helperId} className="type-ui-meta text-[var(--muted-foreground)]">
            {helperText}
          </p>
        )}
      </div>
    );
  },
);

Input.displayName = 'Input';
export default Input;
