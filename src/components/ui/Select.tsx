'use client';

import React, { useState, useRef, useEffect, useCallback, useId, forwardRef } from 'react';
import Icon from '@/components/ui/Icon';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface SelectProps {
  options: SelectOption[];
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  label?: string;
  error?: string;
  helperText?: string;
  disabled?: boolean;
  className?: string;
  'aria-label'?: string;
  'aria-describedby'?: string;
}

const Select = forwardRef<HTMLDivElement, SelectProps>(
  (
    {
      options,
      value,
      onChange,
      placeholder = 'Select an option',
      label,
      error,
      helperText,
      disabled = false,
      className = '',
      'aria-label': ariaLabel,
      'aria-describedby': ariaDescribedBy,
    },
    ref,
  ) => {
    const [open, setOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState(-1);
    const containerRef = useRef<HTMLDivElement>(null);
    const listRef = useRef<HTMLUListElement>(null);

    const selectedOption = options.find((o) => o.value === value);
    const enabledOptions = options.filter((o) => !o.disabled);
    const selectId = useId();
    const listboxId = `${selectId}-listbox`;
    const hasError = Boolean(error);
    const description = [
      error ? `${selectId}-error` : helperText ? `${selectId}-helper` : undefined,
      ariaDescribedBy,
    ].filter(Boolean).join(' ');

    const close = useCallback(() => {
      setOpen(false);
      setActiveIndex(-1);
    }, []);

    // Close on outside click
    useEffect(() => {
      if (!open) return;
      const handler = (e: MouseEvent) => {
        if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
          close();
        }
      };
      document.addEventListener('mousedown', handler);
      return () => document.removeEventListener('mousedown', handler);
    }, [open, close]);

    // Scroll active option into view
    useEffect(() => {
      if (open && activeIndex >= 0 && listRef.current) {
        const items = listRef.current.querySelectorAll('[role="option"]');
        items[activeIndex]?.scrollIntoView({ block: 'nearest' });
      }
    }, [activeIndex, open]);

    const handleKeyDown = (e: React.KeyboardEvent) => {
      if (disabled) return;

      switch (e.key) {
        case 'Enter':
        case ' ':
          e.preventDefault();
          if (!open) {
            setOpen(true);
          } else if (activeIndex >= 0 && enabledOptions[activeIndex]) {
            onChange?.(enabledOptions[activeIndex].value);
            close();
          }
          break;
        case 'ArrowDown':
          e.preventDefault();
          if (!open) {
            setOpen(true);
          } else {
            setActiveIndex((prev) => Math.min(prev + 1, enabledOptions.length - 1));
          }
          break;
        case 'ArrowUp':
          e.preventDefault();
          if (open) {
            setActiveIndex((prev) => Math.max(prev - 1, 0));
          }
          break;
        case 'Escape':
          if (open) {
            e.preventDefault();
            e.stopPropagation();
            close();
          }
          break;
        case 'Tab':
          close();
          break;
      }
    };

    return (
      <div ref={ref} className={`relative ${className}`}>
        {label && (
          <label
            htmlFor={selectId}
            className="mb-1.5 block type-ui-label font-semibold text-[var(--foreground)]"
          >
            {label}
          </label>
        )}

        <div ref={containerRef}>
          <button
            id={selectId}
            type="button"
            role="combobox"
            aria-label={ariaLabel}
            aria-expanded={open}
            aria-haspopup="listbox"
            aria-controls={open ? listboxId : undefined}
            aria-activedescendant={open && activeIndex >= 0 ? `${listboxId}-${activeIndex}` : undefined}
            aria-invalid={hasError}
            aria-describedby={description || undefined}
            disabled={disabled}
            onClick={() => !disabled && setOpen(!open)}
            onKeyDown={handleKeyDown}
            className={[
              'ds-input ds-select',
              'w-full min-h-12 flex items-center justify-between gap-3',
              'px-3.5 py-2 type-ui-body rounded-md text-start',
              'border-[length:var(--outline-width)]',
              'bg-[var(--background)] text-[var(--foreground)]',
              'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]',
              'cursor-pointer',
              hasError ? 'border-[var(--color-error)]' : 'border-[var(--border-strong)]',
              disabled && 'opacity-50 cursor-not-allowed',
            ]
              .filter(Boolean)
              .join(' ')}
          >
            <span className={selectedOption ? '' : 'text-[var(--muted-foreground)]'}>
              {selectedOption?.label ?? placeholder}
            </span>
            <Icon name="expand_more"
              className={`text-[length:var(--icon-size-md)] transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
          </button>

          {open && (
            <ul
              ref={listRef}
              id={listboxId}
              role="listbox"
              aria-label={ariaLabel || label || 'Options'}
              className={[
                'absolute z-[var(--z-dropdown)] w-full mt-1',
                'max-h-60 overflow-auto rounded-[var(--radius-lg)]',
                'border-[length:var(--outline-width)] border-[var(--border-strong)]',
                'bg-[var(--background)] shadow-lg',
              ].join(' ')}
            >
              {enabledOptions.map((option, index) => (
                <li
                  key={option.value}
                  id={`${listboxId}-${index}`}
                  role="option"
                  aria-selected={option.value === value}
                  className={[
                    'flex min-h-11 items-center px-3.5 py-2 type-ui-body cursor-pointer',
                    // The chosen option is highlighted; the one under the pointer or the arrow keys is filled.
                    option.value === value
                      ? 'bg-[var(--mark)] font-semibold text-[var(--mark-ink)]'
                      : index === activeIndex
                        ? 'bg-[var(--fill)] text-[var(--foreground)]'
                        : 'text-[var(--foreground)]',
                    option.value === value && index === activeIndex && 'underline decoration-2 underline-offset-4',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  onClick={() => {
                    onChange?.(option.value);
                    close();
                  }}
                  onMouseEnter={() => setActiveIndex(index)}
                >
                  {option.label}
                </li>
              ))}
            </ul>
          )}
        </div>

        {error && (
          <p id={`${selectId}-error`} role="alert" className="mt-1.5 type-ui-meta font-semibold text-[var(--color-error)]">
            {error}
          </p>
        )}
        {!error && helperText && (
          <p id={`${selectId}-helper`} className="mt-1.5 type-ui-meta text-[var(--muted-foreground)]">
            {helperText}
          </p>
        )}
      </div>
    );
  },
);

Select.displayName = 'Select';
export default Select;
