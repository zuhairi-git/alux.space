'use client';

import { BrandedLoadingRegion } from '@/components/ui/BrandLoader';
import React from 'react';
import { motion } from 'framer-motion';
import { Button, Heading, Icon, Skeleton } from '@/design-system';
import { PRODUCT_NAME, initialsOf, type Guardrail, type Health, type Presence } from './data';

// Display pieces every Lanes view shares. Controls live in controls.tsx.

export const cx = (...parts: (string | false | null | undefined)[]) => parts.filter(Boolean).join(' ');

/** Three lanes of work, offset: the product mark, drawn in the project accent. */
export function LanesMark({ size = 32, title }: { size?: number; title?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 56 56"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className="shrink-0"
    >
      <rect width="56" height="56" rx="14" fill="var(--project-accent)" />
      <g fill="var(--project-accent-contrast)">
        <rect x="12" y="15" width="24" height="6" rx="3" />
        <rect x="20" y="25" width="24" height="6" rx="3" opacity="0.8" />
        <rect x="12" y="35" width="18" height="6" rx="3" opacity="0.6" />
      </g>
    </svg>
  );
}

export function Wordmark({ className = '' }: { className?: string }) {
  return <span className={cx('type-ui-heading text-[var(--foreground)]', className)}>{PRODUCT_NAME}</span>;
}

const AVATAR_SIZES = { sm: 'size-8 type-ui-meta', md: 'size-10 type-ui-label', lg: 'size-14 type-ui-heading' } as const;

/** Initials on a tint of the accent. Decorative: the name always sits beside it. */
export function PersonAvatar({ name, size = 'sm' }: { name: string; size?: keyof typeof AVATAR_SIZES }) {
  return (
    <span
      aria-hidden="true"
      className={cx(
        'inline-flex shrink-0 select-none items-center justify-center rounded-full font-semibold',
        'bg-[var(--lanes-tint)] text-[var(--primary)]',
        AVATAR_SIZES[size]
      )}
    >
      {initialsOf(name)}
    </span>
  );
}

/* ── Status ─────────────────────────────────────────────────────
   A status is always an icon and a word. Colour is carried by the icon
   only, so the label keeps full text contrast in every theme (the tinted
   badge pairs fall under 4.5:1 for success and warning in the light theme). */

type Tone = 'success' | 'warning' | 'error' | 'info' | 'neutral';

const TONE_COLOR: Record<Tone, string> = {
  success: 'text-[var(--color-success)]',
  warning: 'text-[var(--color-warning)]',
  error: 'text-[var(--color-error)]',
  info: 'text-[var(--color-info)]',
  neutral: 'text-[var(--muted-foreground)]',
};

export function StatusPill({ tone, icon, children }: { tone: Tone; icon: string; children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--border-strong)] bg-[var(--surface-1)] py-0.5 pe-2.5 ps-2 type-ui-meta font-medium text-[var(--foreground)]">
      <Icon name={icon} size="xs" className={TONE_COLOR[tone]} />
      <span>{children}</span>
    </span>
  );
}

const HEALTH: Record<Health, { tone: Tone; icon: string }> = {
  'On track': { tone: 'success', icon: 'check_circle' },
  'Needs review': { tone: 'warning', icon: 'schedule' },
  'At risk': { tone: 'error', icon: 'warning' },
};

export function HealthPill({ health }: { health: Health }) {
  return (
    <StatusPill tone={HEALTH[health].tone} icon={HEALTH[health].icon}>
      {health}
    </StatusPill>
  );
}

const GUARDRAIL: Record<Guardrail, { tone: Tone; icon: string }> = {
  Verified: { tone: 'success', icon: 'verified' },
  'Staged gate': { tone: 'warning', icon: 'lock' },
};

export function GuardrailPill({ guardrail }: { guardrail: Guardrail }) {
  return (
    <StatusPill tone={GUARDRAIL[guardrail].tone} icon={GUARDRAIL[guardrail].icon}>
      {guardrail}
    </StatusPill>
  );
}

const PRESENCE: Record<Presence, { tone: Tone; icon: string }> = {
  Online: { tone: 'success', icon: 'circle' },
  'In review': { tone: 'info', icon: 'visibility' },
  Focus: { tone: 'warning', icon: 'dark_mode' },
  Away: { tone: 'neutral', icon: 'schedule' },
  Invited: { tone: 'info', icon: 'mail' },
};

export function PresencePill({ presence }: { presence: Presence }) {
  return (
    <StatusPill tone={PRESENCE[presence].tone} icon={PRESENCE[presence].icon}>
      {presence}
    </StatusPill>
  );
}

/* ── Meter ──────────────────────────────────────────────────── */

const meterTone = (value: number) =>
  value >= 75 ? 'bg-[var(--project-accent)]' : value >= 60 ? 'bg-[var(--color-warning)]' : 'bg-[var(--color-error)]';

/** A percentage as a bar and a figure. The fill grows from the reading edge. */
export function Meter({ value, label, className = '' }: { value: number; label: string; className?: string }) {
  return (
    <span className={cx('flex items-center gap-2', className)}>
      <span
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={value}
        aria-valuetext={`${value}%`}
        className="block h-1.5 min-w-12 flex-1 overflow-hidden rounded-full bg-[var(--lanes-track)]"
      >
        <motion.span
          className={cx('block h-full w-full origin-left rounded-full rtl:origin-right', meterTone(value))}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: value / 100 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        />
      </span>
      <span className="w-10 shrink-0 type-ui-data text-[var(--foreground)] lanes-num">{value}%</span>
    </span>
  );
}

/* ── Page furniture ─────────────────────────────────────────── */

export function PageHeader({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
      <div className="min-w-0 max-w-2xl">
        <Heading level={1} size="ui-title" id="lanes-view-title" tabIndex={-1}>
          {title}
        </Heading>
        <p className="mt-1 type-ui-body text-[var(--muted-foreground)]">{description}</p>
      </div>
      {children && <div className="flex flex-wrap items-center gap-2">{children}</div>}
    </div>
  );
}

export function Panel({
  title,
  description,
  action,
  children,
  className = '',
  flush = false,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  /** Let the body run edge to edge (lists with dividers). */
  flush?: boolean;
}) {
  return (
    <section className={cx('surface-panel flex flex-col rounded-2xl', className)}>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 pb-3 pt-4 sm:flex-nowrap sm:px-5">
        <div className="min-w-0">
          <Heading level={2} size="ui-heading">
            {title}
          </Heading>
          {description && <p className="type-ui-label font-normal text-[var(--muted-foreground)]">{description}</p>}
        </div>
        {action}
      </div>
      <div className={flush ? '' : 'px-4 pb-4 sm:px-5 sm:pb-5'}>{children}</div>
    </section>
  );
}

export function EmptyState({
  icon = 'search_off',
  title,
  body,
  actionLabel,
  onAction,
}: {
  icon?: string;
  title: string;
  body: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="flex flex-col items-center gap-3 px-4 py-12 text-center">
      <span className="inline-flex size-12 items-center justify-center rounded-full bg-[var(--lanes-tint)] text-[var(--primary)]">
        <Icon name={icon} size="md" />
      </span>
      <div className="max-w-sm">
        <p className="type-ui-heading text-[var(--foreground)]">{title}</p>
        <p className="mt-1 type-ui-body text-[var(--muted-foreground)]">{body}</p>
      </div>
      {actionLabel && onAction && (
        <Button variant="secondary" size="sm" onClick={onAction} leftIcon={<Icon name="close" size="sm" />}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}

/** How many rows are showing; announced politely when a filter changes it. */
export function ResultCount({ shown, total, noun }: { shown: number; total: number; noun: string }) {
  return (
    <p role="status" className="type-ui-label font-normal text-[var(--muted-foreground)]">
      {shown === total ? `${total} ${noun}` : `${shown} of ${total} ${noun}`}
    </p>
  );
}

/** Placeholder rows shown while a view's data loads or a filter is applied. */
export function SkeletonRows({ rows = 4, label }: { rows?: number; label: string }) {
  return (
    <div className="flex flex-col gap-3 p-4 sm:p-5">
      <BrandedLoadingRegion label={label}>
        <div aria-hidden="true" className="flex flex-col gap-4">
          {Array.from({ length: rows }).map((_, index) => (
            <div key={index} className="flex items-center gap-3">
              <Skeleton variant="circular" width={32} />
              <div className="flex-1">
                <Skeleton lines={2} height={10} />
              </div>
              <Skeleton variant="rectangular" width={72} height={24} className="hidden sm:block" />
            </div>
          ))}
        </div>
      </BrandedLoadingRegion>
    </div>
  );
}

export function SkeletonTiles({ count = 4 }: { count?: number }) {
  return (
    <BrandedLoadingRegion label="Loading metrics">
      <div aria-hidden="true" className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        {Array.from({ length: count }).map((_, index) => (
          <div key={index} className="surface-panel flex flex-col gap-3 rounded-2xl p-4">
            <Skeleton width="60%" height={12} />
            <Skeleton width="45%" height={28} />
            <Skeleton width="75%" height={10} />
          </div>
        ))}
      </div>
    </BrandedLoadingRegion>
  );
}
