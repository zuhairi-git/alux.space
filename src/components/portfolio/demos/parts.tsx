import React from 'react';
import Mark from '@/components/ui/Mark';

/** The pieces the demos share: how a group starts, how a row opens, how a demo ends. */

interface GroupHeadProps {
  children: React.ReactNode;
  as?: 'h4' | 'h5' | 'p' | 'div';
  /** A thick rule, where one thing ends and the next begins. */
  strong?: boolean;
  id?: string;
  className?: string;
}

/** The name of a group, with a rule that runs on to the end of the line. */
export function GroupHead({ children, as: Tag = 'h4', strong = false, id, className = '' }: GroupHeadProps) {
  return (
    <Tag id={id} className={`flex items-center gap-4 type-lead font-semibold text-foreground ${className}`}>
      <span className="min-w-0">{children}</span>
      <span aria-hidden="true" className={`min-w-6 flex-1 self-center ${strong ? 'rule-t-strong' : 'rule-t'}`} />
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
      strokeWidth="2.5"
      className={`size-5 shrink-0 ${className}`}
    >
      <path d="M2 13h22" />
      {!open && <path d="M13 2v22" />}
    </svg>
  );
}

/** What a demo is and what it is not, in quiet words under it. */
export function Note({ children }: { children: React.ReactNode }) {
  return (
    <div className="rule-t grid gap-x-14 gap-y-2 pt-4 type-body-sm text-quiet @3xl/demo:grid-cols-2">{children}</div>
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
    <div {...rest} className={`rule-t flex min-w-0 flex-col pt-3 ${className}`}>
      <dt className="type-body-sm text-quiet">{label}</dt>
      <dd className={`nums-tabular ${size === 'lg' ? 'mt-2 type-metric' : 'type-lead font-semibold'}`}>
        {marked ? <Mark>{value}</Mark> : value}
      </dd>
      {note && <dd className="mt-2 type-body-sm nums-tabular text-quiet">{note}</dd>}
    </div>
  );
}

/** So many of so many: an outlined track that fills cell by cell. Always beside the same in words. */
export function Cells({ total, filled, className = '' }: { total: number; filled: number; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`flex border-[length:var(--outline-width)] border-[var(--foreground)] ${className}`}
    >
      {Array.from({ length: total }, (_, index) => (
        <span
          key={index}
          className={`h-3 flex-1 border-[var(--foreground)] transition-colors duration-200 not-first:border-s-[length:var(--outline-width)] motion-reduce:transition-none ${
            index < filled ? 'bg-mark' : ''
          }`}
        />
      ))}
    </span>
  );
}
