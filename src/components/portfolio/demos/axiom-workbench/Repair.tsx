'use client';

import React, { useRef } from 'react';
import { Button, Icon } from '@/design-system';
import { formatRatio } from '@/utils/color-contrast';
import type { WorkbenchCopy } from '@/content/portfolio/axiom/demo';
import { Swatch, Verdict } from './Inspector';
import type { PartReading } from './measure';
import type { Remedy } from './remedy';

/** A repair the visitor has applied, with the check it was made for. */
export interface AppliedRepair extends Remedy {
  part: PartReading['id'];
}

/** The change as a diff: a token's old value above its new one. */
function Diff({ remedy, copy }: { remedy: Remedy; copy: WorkbenchCopy }) {
  return (
    <ul dir="ltr" className="space-y-3">
      {remedy.changes.map((change) => (
        <li key={`${change.token}${change.from}`} className="rounded-xl overflow-hidden border border-[var(--border-subtle)] type-ui-data">
          {(['from', 'to'] as const).map((side) => (
            <p
              key={side}
              data-diff={side}
              className={`flex flex-wrap items-center gap-x-2 gap-y-1 px-3 py-2 ${
                side === 'from' ? 'bg-[var(--color-error-bg)]' : 'bg-[var(--color-success-bg)]'
              }`}
            >
              <span aria-hidden="true" className="w-3 shrink-0">
                {side === 'from' ? '−' : '+'}
              </span>
              <span className="sr-only">{side === 'from' ? copy.before : copy.after}</span>
              <span className="wrap-anywhere">{change.token}:</span>
              <Swatch colour={change.swatch[side]} />
              <span>{change[side]};</span>
            </p>
          ))}
        </li>
      ))}
    </ul>
  );
}

function Ratios({ from, to, required, copy }: { from: number; to: number; required: number; copy: WorkbenchCopy }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 type-ui-body">
      <span className="text-[var(--muted-foreground)]">{copy.contrast}</span>
      <span className="inline-flex items-center gap-2 type-ui-data nums-tabular">
        <bdi dir="ltr">{formatRatio(from)}</bdi>
        <Icon name="arrow_forward" size="xs" className="rtl-mirror" />
        <bdi dir="ltr">{formatRatio(to)}</bdi>
      </span>
      <Verdict pass={to >= required} copy={copy} />
    </p>
  );
}

interface RepairProps {
  copy: WorkbenchCopy;
  measured: boolean;
  /** The failing check the repair is for. */
  part: PartReading | null;
  remedy: Remedy | null;
  applied: AppliedRepair[];
  /** The checks as measured now, to show what an applied repair really gave. */
  parts: PartReading[];
  onApply: () => void;
  /** Takes back the repair applied last. */
  onUndo: () => void;
}

/**
 * Remediation: the smallest token change that turns a failing check into a
 * passing one, and what the preview measures once it is applied.
 */
export default function Repair({ copy, measured, part, remedy, applied, parts, onApply, onUndo }: RepairProps) {
  const failing = parts.filter((entry) => !entry.pass).length;
  const heading = useRef<HTMLHeadingElement>(null);

  // The button that was pressed goes away with the last repair, and would take
  // the keyboard's place on the page with it.
  const press = (action: () => void) => () => {
    action();
    requestAnimationFrame(() => {
      if (document.activeElement === document.body) heading.current?.focus({ preventScroll: true });
    });
  };

  return (
    <section
      aria-label={copy.repair}
      data-repair=""
      className="surface-elevated rounded-2xl p-4 @2xl/demo:p-5 space-y-5"
    >
      <div className="space-y-1">
        <h4 ref={heading} tabIndex={-1} className="type-ui-heading">
          {copy.repair}
        </h4>
        <p className="type-ui-body measure-reading text-[var(--muted-foreground)]">
          {!measured
            ? copy.measuring
            : part && remedy
              ? copy.repairFound
              : part
                ? copy.repairNone
                : failing > 0
                  ? copy.repairPick
                  : applied.length > 0
                    ? copy.repairDone
                    : copy.repairIdle}
        </p>
      </div>

      {(applied.length > 0 || (part && remedy)) && (
        <div className="grid grid-cols-1 @3xl/demo:grid-cols-2 gap-5">
          {applied.map((entry, index) => {
            const now = parts.find((candidate) => candidate.id === entry.part);
            return (
              <div key={index} data-applied="" className="space-y-3">
                <h5 className="flex items-center gap-2 type-ui-label">
                  <Icon name="check" size="xs" className="text-[var(--project-accent)]" />
                  {copy.applied} {copy.parts[entry.part]}
                </h5>
                <Diff remedy={entry} copy={copy} />
                {now && <Ratios from={entry.before} to={now.ratio} required={now.required} copy={copy} />}
              </div>
            );
          })}
          {part && remedy && (
            <div data-proposed="" className="space-y-3">
              <h5 className="type-ui-label">
                {copy.proposed} {copy.parts[part.id]}
              </h5>
              <Diff remedy={remedy} copy={copy} />
              <Ratios from={remedy.before} to={remedy.after} required={part.required} copy={copy} />
            </div>
          )}
        </div>
      )}

      {(applied.length > 0 || (part && remedy)) && (
        <div className="flex flex-wrap gap-3">
          {part && remedy && (
            <Button type="button" variant="secondary" onClick={press(onApply)} leftIcon={<Icon name="check" size="sm" />}>
              {copy.apply}
            </Button>
          )}
          {applied.length > 0 && (
            <Button type="button" variant="tertiary" onClick={press(onUndo)} leftIcon={<Icon name="replay" size="sm" />}>
              {copy.undo}
            </Button>
          )}
        </div>
      )}
    </section>
  );
}
