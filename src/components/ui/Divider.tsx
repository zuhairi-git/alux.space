import React from 'react';

type DividerOrientation = 'horizontal' | 'vertical';

interface DividerProps {
  orientation?: DividerOrientation;
  label?: string;
  className?: string;
}

export default function Divider({
  orientation = 'horizontal',
  label,
  className = '',
}: DividerProps) {
  if (orientation === 'vertical') {
    return (
      <div
        role="separator"
        aria-orientation="vertical"
        className={`inline-block w-px self-stretch bg-[var(--border-strong)] ${className}`}
      />
    );
  }

  if (label) {
    return (
      <div
        role="separator"
        aria-orientation="horizontal"
        className={`flex items-center gap-4 ${className}`}
      >
        <span className="type-ui-label font-semibold text-[var(--foreground)]">{label}</span>
        <div className="flex-1 h-px bg-[var(--border-strong)]" />
      </div>
    );
  }

  return (
    <hr
      role="separator"
      aria-orientation="horizontal"
      className={`border-0 h-px bg-[var(--border-strong)] ${className}`}
    />
  );
}
