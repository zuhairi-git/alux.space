import React from 'react';

/**
 * Badge — a fact about something, in a word or two: a status, a kind, a tag.
 *
 * In the default world it is plain words, with no pill around them; say the
 * status in the word itself ("In progress"), not in a colour. `current` is the
 * one under the highlighter: use it for the item that is live, open or new,
 * and at most once in a group. `error` keeps red, because an error is the one
 * status that must not be missed.
 *
 * On a picture use `overlay`: the words get a patch of paper to stand on.
 *
 * The other worlds and the app prototypes draw every badge as a chip.
 */
export type BadgeVariant =
  | 'default'
  | 'current'   // under the highlighter
  | 'success'
  | 'warning'
  | 'error'
  | 'info'
  | 'outline'
  | 'overlay'   // on a picture: a patch of paper
  // Older names. They look like the variant named beside them.
  | 'glass'     // overlay
  | 'accent'    // current
  | 'gradient'; // current

export type BadgeSize = 'sm' | 'md';

interface BadgeProps {
  variant?: BadgeVariant;
  size?: BadgeSize;
  children: React.ReactNode;
  className?: string;
}

const sizeClasses: Record<BadgeSize, string> = {
  sm: 'px-2 py-0.5 type-ui-meta',
  md: 'px-2.5 py-1 type-ui-label',
};

const marked = 'bg-[var(--badge-accent-bg)] text-[var(--badge-accent-text)] border-[var(--badge-accent-border)] font-semibold';
const onPicture = 'bg-[var(--badge-overlay-bg)] text-[var(--badge-overlay-text)] border-[var(--badge-overlay-border)]';

const variantClasses: Record<BadgeVariant, string> = {
  default:  'bg-[var(--btn-primary-bg)]/15 text-[var(--foreground)] border-[var(--btn-primary-bg)]/20',
  current:  marked,
  success:  'bg-[var(--color-success-bg)] text-[var(--color-success)] border-[var(--color-success-border)]',
  warning:  'bg-[var(--color-warning-bg)] text-[var(--color-warning)] border-[var(--color-warning-border)] font-semibold',
  error:    'bg-[var(--color-error-bg)] text-[var(--color-error)] border-[var(--color-error-border)] font-semibold',
  info:     'bg-[var(--color-info-bg)] text-[var(--color-info)] border-[var(--color-info-border)]',
  outline:  'bg-transparent text-[var(--foreground)] border-[var(--card-border)]',
  overlay:  onPicture,
  glass:    onPicture,
  accent:   marked,
  gradient: marked,
};

export default function Badge({ variant = 'default', size = 'md', children, className = '' }: BadgeProps) {
  return (
    <span
      className={[
        `ds-badge ds-badge--${variant}`,
        'inline-flex items-center gap-1.5 border rounded-full whitespace-nowrap max-w-full shrink-0 max-xl:whitespace-normal',
        sizeClasses[size],
        variantClasses[variant],
        className,
      ].join(' ')}
    >
      {children}
    </span>
  );
}
