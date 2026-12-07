'use client';

import React, { useId, useRef } from 'react';
import { motion } from 'framer-motion';
import { Glyph, useDevice } from './DeviceApp';

// ── Button ───────────────────────────────────────────────────────────────────

interface PlatformButtonProps {
  children: React.ReactNode;
  onPress?: () => void;
  /** filled: the one main action. tinted: a supporting action. gray: neutral. plain: text only. */
  variant?: 'filled' | 'tinted' | 'gray' | 'plain';
  size?: 'lg' | 'md';
  icon?: string;
  /** Put the icon after the label. */
  iconEnd?: boolean;
  block?: boolean;
  disabled?: boolean;
  /** Only for a button with no visible text. */
  label?: string;
}

/**
 * iOS: a capsule, 50pt for the main action on a screen and 36pt elsewhere,
 * that dims when pressed. Android: 56dp or 40dp, fully rounded, with the
 * smaller Label Large text, that presses in.
 */
export function PlatformButton({
  children,
  onPress,
  variant = 'filled',
  size = 'md',
  icon,
  iconEnd = false,
  block = false,
  disabled = false,
  label,
}: PlatformButtonProps) {
  const glyph = icon && <Glyph name={icon} size={size === 'lg' ? 18 : 16} />;
  return (
    <button
      type="button"
      className={`dk-button ${size === 'lg' ? 'dt-label' : 'dt-label-sm'}`}
      data-variant={variant}
      data-size={size}
      data-block={block || undefined}
      disabled={disabled}
      aria-label={label}
      onClick={onPress}
    >
      {!iconEnd && glyph}
      {children}
      {iconEnd && glyph}
    </button>
  );
}

// ── Segmented control ────────────────────────────────────────────────────────

interface SegmentOption<T extends string> {
  value: T;
  label: string;
}

interface PlatformSegmentedProps<T extends string> {
  options: SegmentOption<T>[];
  value: T;
  onChange: (value: T) => void;
  /** Names the group for assistive technology. */
  label: string;
}

/**
 * A choice between a few views of the same thing.
 *
 * iOS: a grey track with a thumb that slides to the selected segment.
 * Android: outlined segmented buttons; the selected one fills with the
 * container tone and gains a check mark.
 *
 * Both are a radio group: one stop in the Tab order, arrows move the choice.
 */
export function PlatformSegmented<T extends string>({ options, value, onChange, label }: PlatformSegmentedProps<T>) {
  const { os } = useDevice();
  const thumbId = useId();
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});

  const move = (event: React.KeyboardEvent, index: number) => {
    const last = options.length - 1;
    const rtl = getComputedStyle(event.currentTarget).direction === 'rtl';
    let next = -1;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = rtl ? index - 1 : index + 1;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = rtl ? index + 1 : index - 1;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = last;
    else return;
    event.preventDefault();
    if (next < 0) next = last;
    if (next > last) next = 0;
    onChange(options[next].value);
    refs.current[options[next].value]?.focus();
  };

  return (
    <div className="dk-seg" role="radiogroup" aria-label={label}>
      {options.map((option, index) => {
        const checked = option.value === value;
        return (
          <button
            key={option.value}
            ref={(node) => {
              refs.current[option.value] = node;
            }}
            type="button"
            role="radio"
            aria-checked={checked}
            tabIndex={checked ? 0 : -1}
            className="dk-seg-item"
            onClick={() => onChange(option.value)}
            onKeyDown={(event) => move(event, index)}
          >
            {checked && os === 'ios' && (
              <motion.span
                className="dk-seg-thumb"
                layoutId={thumbId}
                transition={{ type: 'spring', stiffness: 500, damping: 38 }}
                aria-hidden="true"
              />
            )}
            {checked && os === 'android' && (
              <span className="dk-seg-check">
                <Glyph name="check" size={16} />
              </span>
            )}
            <span>{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}

// ── Chip ─────────────────────────────────────────────────────────────────────

interface PlatformChipProps {
  children: React.ReactNode;
  onPress?: () => void;
  /** Leave undefined for a chip that performs an action rather than holding a choice. */
  selected?: boolean;
  icon?: string;
}

/**
 * A compact action or filter.
 *
 * iOS has no chip; the equivalent is a capsule button, grey when idle and
 * filled with the accent when selected. Android: a Material chip, outlined
 * when idle; selected, it fills with the container tone and gains a check.
 */
export function PlatformChip({ children, onPress, selected, icon }: PlatformChipProps) {
  const { os } = useDevice();
  return (
    <button type="button" className="dk-chip" aria-pressed={selected} onClick={onPress}>
      {selected && os === 'android' ? <Glyph name="check" size={16} /> : icon ? <Glyph name={icon} size={16} /> : null}
      {children}
    </button>
  );
}

// ── Text field ───────────────────────────────────────────────────────────────

interface PlatformFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  /** A control at the end of the field, such as a button that submits it. */
  trailing?: React.ReactNode;
}

/**
 * iOS: a label above a filled row, as in a grouped form.
 * Android: an outlined text field with its label sitting in the outline.
 */
export function PlatformField({ label, value, onChange, placeholder, trailing }: PlatformFieldProps) {
  const id = useId();
  return (
    <div className="dk-field">
      <label htmlFor={id} className="dk-field-label">
        {label}
      </label>
      <div className="dk-field-box">
        <input
          id={id}
          type="text"
          className="dk-field-input dt-body"
          value={value}
          placeholder={placeholder}
          onChange={(event) => onChange(event.target.value)}
        />
        {trailing}
      </div>
    </div>
  );
}

// ── Search field ─────────────────────────────────────────────────────────────

/** iOS: a filled, rounded search field. Android: a 56dp search bar. */
export function PlatformSearch({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}) {
  const { os } = useDevice();
  return (
    <div className="dk-search">
      <Glyph name="search" size={os === 'ios' ? 16 : 24} />
      <input
        type="search"
        className="dk-field-input dt-body"
        value={value}
        placeholder={placeholder}
        aria-label={placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}
