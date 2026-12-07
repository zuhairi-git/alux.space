'use client';

import React, { useId } from 'react';
import { DeviceSkeleton, Glyph, PlatformButton } from '../../kit';
import { DAYS, DAY_PARTS, type ApplicationStatus, type Availability, type Job } from '../data';
import { matchTier, type MatchFactor, type MatchTier } from '../scoring';
import { useNav, useStride } from './store';

// Pieces the Stride screens share. Each is written once, against the kit.

export function IconTile({ icon, size = 40 }: { icon: string; size?: number }) {
  return (
    <span className="d-tint d-tile inline-flex flex-none items-center justify-center" style={{ inlineSize: size, blockSize: size }}>
      <Glyph name={icon} size={Math.round(size / 2)} />
    </span>
  );
}

export function Avatar({ name, size = 32 }: { name: string; size?: number }) {
  return (
    <span className={`d-avatar ${size >= 64 ? 'dt-metric' : 'dt-footnote'}`} style={{ inlineSize: size, blockSize: size }} aria-hidden="true">
      {name
        .split(' ')
        .map((part) => part[0])
        .join('')
        .slice(0, 2)}
    </span>
  );
}

export function SectionHeader({ title, action, onAction }: { title: string; action?: string; onAction?: () => void }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <h2 className="dt-headline">{title}</h2>
      {action && (
        <PlatformButton variant="plain" onPress={onAction}>
          {action}
        </PlatformButton>
      )}
    </div>
  );
}

/**
 * Two buttons side by side that stack when the text size leaves no room.
 * Each sits in a cell that will not shrink below its label, so a long label
 * moves to its own line instead of spilling out of its button.
 */
export function ButtonRow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap gap-3">
      {React.Children.map(children, (child) => (
        <div className="grid min-w-fit flex-1">{child}</div>
      ))}
    </div>
  );
}

// ── The match ring ───────────────────────────────────────────────────────────

// The ring itself is always the app's coral: it is the mark, drawn again. How
// good a score is, is said in words on a badge, which takes the tier's tone.
const TIER_TONE: Record<MatchTier, string> = { Strong: 'd-good', Good: 'd-accent', Fair: 'd-warn' };

/**
 * A value out of 100 as a ring. Read as one image: the label says what the
 * ring and the figure inside it say together.
 */
export function Ring({
  value,
  size = 48,
  label,
  children,
}: {
  value: number;
  /** Diameter in px at the default text size; it grows with the text. */
  size?: number;
  label: string;
  children?: React.ReactNode;
}) {
  const stroke = size >= 64 ? 4 : 4.5;
  const radius = 24 - stroke / 2 - 0.5;
  const length = 2 * Math.PI * radius;
  const scaled = `calc(${size}px * var(--d-type-scale))`;
  return (
    <span className="st-ring d-accent" style={{ inlineSize: scaled, blockSize: scaled }} role="img" aria-label={label}>
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r={radius} fill="none" strokeWidth={stroke} style={{ stroke: 'var(--d-fill-strong)' }} />
        <circle
          className="st-ring-arc"
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={length}
          strokeDashoffset={length * (1 - Math.min(100, Math.max(0, value)) / 100)}
          style={{ '--st-ring-len': length } as React.CSSProperties}
        />
      </svg>
      <span className="d-fg relative inline-flex">{children}</span>
    </span>
  );
}

export function MatchRing({ value, size = 48 }: { value: number; size?: number }) {
  const tier = matchTier(value);
  const large = size >= 64;
  return (
    <Ring value={value} size={size} label={`${value}% match, ${tier.toLowerCase()}`}>
      <span className={`${large ? 'dt-headline' : 'dt-caption'} dt-strong dt-num`}>
        {value}
        {large && '%'}
      </span>
    </Ring>
  );
}

export function TierBadge({ value }: { value: number }) {
  const tier = matchTier(value);
  return <span className={`d-badge dt-caption ${TIER_TONE[tier]}`}>{tier} match</span>;
}

/** One line of a score's explanation: what was measured, the result, and why. */
export function Factor({ factor }: { factor: MatchFactor }) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-baseline justify-between gap-3">
        <span className="dt-callout dt-strong">{factor.label}</span>
        <span className="dt-callout dt-strong dt-num">{factor.score}%</span>
      </div>
      <span className="d-meter d-accent" aria-hidden="true">
        <span style={{ inlineSize: `${factor.score}%` }} />
      </span>
      <p className="dt-footnote d-fg2">{factor.note}</p>
    </div>
  );
}

// ── Jobs ─────────────────────────────────────────────────────────────────────

const STATUS: Record<ApplicationStatus, { tone: string; icon: string }> = {
  Applied: { tone: 'd-accent', icon: 'send' },
  Viewed: { tone: 'd-fg2', icon: 'visibility' },
  Interview: { tone: 'd-good', icon: 'event_available' },
};

export function StatusBadge({ status }: { status: ApplicationStatus }) {
  const { tone, icon } = STATUS[status];
  return (
    <span className={`d-badge dt-caption ${tone}`}>
      <Glyph name={icon} size={12} />
      {status}
    </span>
  );
}

export function JobMeta({ job }: { job: Job }) {
  return (
    <span className="dt-footnote d-fg2 flex flex-wrap items-center gap-x-3 gap-y-0.5">
      <span className="inline-flex items-center gap-1">
        <Glyph name="location_on" size={13} />
        {job.location}
      </span>
      <span className="dt-num inline-flex items-center gap-1">
        <Glyph name="payments" size={13} />
        {job.wage}
      </span>
      <span className="inline-flex items-center gap-1">
        <Glyph name="schedule" size={13} />
        {job.type}
      </span>
    </span>
  );
}

/** Keeps a job for later. The label changes with the state, so it needs no pressed flag. */
export function SaveButton({ job }: { job: Job }) {
  const { saved, toggleSaved } = useStride();
  const on = saved.includes(job.id);
  return (
    <PlatformButton
      variant={on ? 'tinted' : 'gray'}
      label={`${on ? 'Remove from saved' : 'Save'}: ${job.title} at ${job.company}`}
      onPress={() => toggleSaved(job)}
    >
      <Glyph name="bookmark" size={16} className={on ? 'fa-swap-opacity' : ''} />
    </PlatformButton>
  );
}

/** A job in a list: the card opens it; saving and applying are one tap away. */
export function JobCard({ job }: { job: Job }) {
  const { openJob } = useNav();
  const { matches, applications } = useStride();
  const match = matches[job.id];
  const application = applications.find((a) => a.jobId === job.id);

  return (
    <article className="d-card">
      {/* The card's own corners, so the focus ring is not clipped. */}
      <button
        type="button"
        className="d-press flex w-full items-start gap-3 rounded-[inherit] p-4 pb-3 text-start"
        onClick={() => openJob(job.id)}
      >
        <IconTile icon={job.icon} size={44} />
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="dt-headline">{job.title}</span>
          <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <span className="dt-callout d-fg2">{job.company}</span>
            {job.isNew && !application && <span className="d-badge dt-caption d-accent">New</span>}
          </span>
          <span className="mt-1 block">
            <JobMeta job={job} />
          </span>
        </span>
        <MatchRing value={match.total} />
      </button>
      <div className="flex flex-wrap items-center gap-x-2 gap-y-3 px-4 pb-4">
        <TierBadge value={match.total} />
        <span className="ms-auto flex items-center gap-2">
          <SaveButton job={job} />
          {application ? (
            <StatusBadge status={application.status} />
          ) : (
            <PlatformButton variant="tinted" icon="bolt" onPress={() => openJob(job.id, 'apply')}>
              Quick apply
            </PlatformButton>
          )}
        </span>
      </div>
    </article>
  );
}

/** The shape of a job card, shown while a list is being fetched. */
export function JobCardSkeleton() {
  return (
    <div className="d-card flex flex-col gap-4 p-4" aria-hidden="true">
      <div className="flex items-start gap-3">
        <DeviceSkeleton width={44} height={44} radius={12} />
        <div className="flex flex-1 flex-col gap-2">
          <DeviceSkeleton width="62%" height={18} />
          <DeviceSkeleton width="40%" height={14} />
          <DeviceSkeleton width="80%" height={12} />
        </div>
        <DeviceSkeleton width={48} height={48} radius={999} />
      </div>
      <div className="flex items-center justify-between gap-3">
        <DeviceSkeleton width={96} height={22} radius={999} />
        <DeviceSkeleton width={124} height={36} radius={999} />
      </div>
    </div>
  );
}

// ── Forms ────────────────────────────────────────────────────────────────────

/**
 * A field for more than one line. The kit's text field holds a single-line
 * input, so this borrows its box, label and note and puts a textarea inside:
 * it looks and fails exactly like the fields around it on both platforms.
 */
export function NoteField({
  label,
  value,
  onChange,
  rows = 4,
  error,
  hint,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  error?: string;
  hint?: string;
}) {
  const id = useId();
  const noteId = `${id}-note`;
  const note = error ?? hint;
  return (
    <div className="dk-field" data-invalid={error ? true : undefined}>
      <label htmlFor={id} className="dk-field-label">
        {label}
      </label>
      <div className="dk-field-box">
        <textarea
          id={id}
          rows={rows}
          className="dk-field-input dt-body"
          value={value}
          aria-invalid={error ? true : undefined}
          aria-describedby={note ? noteId : undefined}
          onChange={(event) => onChange(event.target.value)}
        />
      </div>
      {note && (
        <p id={noteId} className="dk-field-note dt-footnote" role={error ? 'alert' : undefined}>
          {error && <Glyph name="error" size={14} />}
          {note}
        </p>
      )}
    </div>
  );
}

/** A label over a group of controls, as the kit's lists label their rows. */
export function Group({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div role="group" aria-label={label} className="flex flex-col">
      <span className="dk-list-header dt-section" aria-hidden="true">
        {label}
      </span>
      {children}
    </div>
  );
}

// ── Figures ──────────────────────────────────────────────────────────────────

export function StatTile({ value, label, onPress }: { value: React.ReactNode; label: string; onPress?: () => void }) {
  const body = (
    <>
      <span className="dt-title dt-num">{value}</span>
      <span className="dt-caption d-fg2">{label}</span>
    </>
  );
  const shape = 'd-card flex min-w-0 flex-col items-center gap-0.5 px-2 py-3 text-center';
  return onPress ? (
    <button type="button" className={shape} onClick={onPress}>
      {body}
    </button>
  ) : (
    <div className={shape}>{body}</div>
  );
}

/** Bars against a shared maximum. One image to a screen reader, with the figures in its label. */
export function BarChart({ bars, label }: { bars: { label: string; name: string; value: number }[]; label: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="d-accent flex h-24 items-end gap-2" role="img" aria-label={label}>
        {bars.map((bar) => (
          <span key={bar.name} className="flex-1 rounded-t-md bg-current" style={{ blockSize: `${bar.value}%` }} />
        ))}
      </div>
      <div className="flex gap-2" aria-hidden="true">
        {bars.map((bar) => (
          <span key={bar.name} className="dt-caption d-fg2 flex-1 text-center">
            {bar.label}
          </span>
        ))}
      </div>
    </div>
  );
}

/** The hours someone can work, in a sentence: "Wed, Fri: evening. Sat, Sun: all day." */
export function describeAvailability(availability: Availability): string {
  const groups = new Map<string, string[]>();
  for (const day of DAYS) {
    const parts = availability[day.key];
    if (parts.length === 0) continue;
    const label = parts.length === DAY_PARTS.length ? 'all day' : DAY_PARTS.filter((p) => parts.includes(p.key)).map((p) => p.label.toLowerCase()).join(' and ');
    groups.set(label, [...(groups.get(label) ?? []), day.key]);
  }
  if (groups.size === 0) return 'No hours set yet.';
  return Array.from(groups, ([label, days]) => `${days.join(', ')}: ${label}.`).join(' ');
}

/** The week at a glance: a column a day, a cell for each part of it. */
export function WeekStrip({ availability }: { availability: Availability }) {
  return (
    <div className="d-accent grid grid-cols-7 gap-1.5" aria-hidden="true">
      {DAYS.map((day) => (
        <div key={day.key} className="flex flex-col items-center gap-1">
          <span className="dt-caption d-fg2">{day.key}</span>
          {DAY_PARTS.map((part) => {
            const free = availability[day.key].includes(part.key);
            return (
              <span
                key={part.key}
                className="h-2.5 w-full rounded-full"
                style={{ background: free ? 'currentColor' : 'var(--d-fill-strong)' }}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}
