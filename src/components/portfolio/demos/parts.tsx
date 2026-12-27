import React from 'react';
import Icon from '@/components/ui/Icon';
import Mark from '@/components/ui/Mark';

/** The pieces the demos share: how a group starts, how a row opens, how a length is read. */

interface GroupHeadProps {
  children: React.ReactNode;
  as?: 'h4' | 'h5' | 'p' | 'div';
  id?: string;
  className?: string;
}

/** The name of a group. The space around it does the rest. */
export function GroupHead({ children, as: Tag = 'h4', id, className = '' }: GroupHeadProps) {
  return (
    <Tag id={id} className={`type-lead font-semibold text-foreground ${className}`}>
      {children}
    </Tag>
  );
}

/** Plus and minus: this row opens. */
export function PlusMinus({ open, className = '' }: { open: boolean; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 26 26"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={`size-5 shrink-0 ${className}`}
    >
      <path d="M2 13h22" />
      {!open && <path d="M13 2v22" />}
    </svg>
  );
}

interface FigureProps extends React.HTMLAttributes<HTMLDivElement> {
  label: React.ReactNode;
  value: React.ReactNode;
  /** What the number is measured against. */
  note?: React.ReactNode;
  /** The figure the demo is about. */
  marked?: boolean;
  /** `sm` for settings that only need to be read, `lg` for results. */
  size?: 'sm' | 'lg';
}

/** One number of a `<dl>`: what it counts, the number, and what it is measured against. */
export function Figure({ label, value, note, marked = false, size = 'lg', className = '', ...rest }: FigureProps) {
  return (
    <div {...rest} className={`flex min-w-0 flex-col ${className}`}>
      {/* Side by side, labels of one and of two lines still leave the figures in one row. */}
      <dt className={`type-body-sm text-quiet ${note ? '' : 'flex-1'}`}>{label}</dt>
      <dd className={size === 'lg' ? 'mt-1 reading type-metric' : 'type-lead nums-tabular'}>
        {marked ? <Mark>{value}</Mark> : value}
      </dd>
      {note && <dd className="mt-1.5 type-body-sm nums-tabular text-quiet">{note}</dd>}
    </div>
  );
}

/** So many of so many: a string of lamps that light up one by one. Always beside the same in words. */
export function Lamps({ total, filled, className = '' }: { total: number; filled: number; className?: string }) {
  return (
    <span aria-hidden="true" className={`lamps ${className}`}>
      {Array.from({ length: total }, (_, index) => (
        <span key={index} className="lamp" data-lit={index < filled || undefined} />
      ))}
    </span>
  );
}

interface ScaleProps {
  /** The value at the far end. */
  max: number;
  /** A stroke every so many. */
  step: number;
  /** A longer stroke with a figure every so many. */
  major: number;
  /** Writes a figure. */
  format?: (value: number) => string;
  className?: string;
}

/** What a length is read against: strokes and figures, from zero to the end. */
export function Scale({ max, step, major, format = String, className = '' }: ScaleProps) {
  const values = Array.from({ length: Math.floor(max / step) + 1 }, (_, index) => index * step);
  return (
    <span aria-hidden="true" className={`scale block ${className}`}>
      {values.map((value) => {
        const isMajor = value % major === 0;
        const at = { insetInlineStart: value === max ? 'calc(100% - 1px)' : `${(value / max) * 100}%` };
        return (
          <React.Fragment key={value}>
            <span className="scale-step" data-major={isMajor || undefined} style={at} />
            {isMajor && (
              <span
                className="scale-figure"
                data-end={value === 0 ? 'start' : value === max ? 'end' : undefined}
                style={value === max ? undefined : at}
              >
                {format(value)}
              </span>
            )}
          </React.Fragment>
        );
      })}
    </span>
  );
}

/**
 * Whether a rule holds: a sign and words. The sign differs in shape and not
 * only in colour, and the words say the same without it.
 */
export function Verdict({ passes, children, className = '' }: { passes: boolean; children: React.ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2 ${passes ? 'text-foreground' : 'font-semibold text-[var(--color-error)]'} ${className}`}
    >
      <Icon name={passes ? 'check' : 'close'} size="xs" />
      <span>{children}</span>
    </span>
  );
}
