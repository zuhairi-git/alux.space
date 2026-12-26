'use client';

import React, { useRef } from 'react';
import { Button, Icon, Mark } from '@/design-system';
import { formatRatio } from '@/utils/color-contrast';
import type { WorkbenchCopy } from '@/content/portfolio/axiom/demo';
import { Swatch, Verdict } from './Inspector';
import type { PartReading } from './measure';
import type { Remedy } from './remedy';

/** A repair the visitor has applied, with the check it was made for. */
export interface AppliedRepair extends Remedy {
  part: PartReading['id'];
}

/** The change as a diff: the old value struck through, the new one highlighted. */
function Diff({ remedy, copy }: { remedy: Remedy; copy: WorkbenchCopy }) {
  return (
    <ul dir="ltr" className="type-ui-data">
      {remedy.changes.map((change) => (
        <li key={`${change.token}${change.from}`} className="rule-t py-3">
          <p className="wrap-anywhere">{change.token}</p>
          {(['from', 'to'] as const).map((side) => (
            <p key={side} data-diff={side} className="flex flex-wrap items-center gap-x-2 gap-y-1 pt-1">
              <span className="sr-only">{side === 'from' ? copy.before : copy.after}</span>
              <Swatch colour={change.swatch[side]} />
              {side === 'from' ? (
                <span className="text-quiet line-through">{change.from}</span>
              ) : (
                <Mark className="font-semibold">{change.to}</Mark>
              )}
            </p>
          ))}
        </li>
      ))}
    </ul>
  );
}

function Ratios({ from, to, required, copy }: { from: number; to: number; required: number; copy: WorkbenchCopy }) {
  return (
    <p className="rule-t flex flex-wrap items-baseline gap-x-4 gap-y-1 pt-3 type-lead">
      <span>{copy.contrast}</span>
      <span className="inline-flex items-baseline gap-2.5 nums-tabular">
        <bdi dir="ltr">{formatRatio(from)}</bdi>
        <Icon name="arrow_forward" size="xs" className="rtl-mirror" />
        <bdi dir="ltr" className="font-semibold">
          {formatRatio(to)}
        </bdi>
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
      className="rule-t-strong space-y-6 pt-4"
    >
      <div className="space-y-1">
        <h4 ref={heading} tabIndex={-1} className="type-h3">
          {copy.repair}
        </h4>
        <p className="type-body measure-reading">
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
        <div className="grid grid-cols-1 gap-x-14 gap-y-8 @3xl/demo:grid-cols-2">
          {applied.map((entry, index) => {
            const now = parts.find((candidate) => candidate.id === entry.part);
            return (
              <div key={index} data-applied="" className="space-y-3">
                <h5 className="type-body-sm font-semibold">
                  {copy.applied} {copy.parts[entry.part]}
                </h5>
                <Diff remedy={entry} copy={copy} />
                {now && <Ratios from={entry.before} to={now.ratio} required={now.required} copy={copy} />}
              </div>
            );
          })}
          {part && remedy && (
            <div data-proposed="" className="space-y-3">
              <h5 className="type-body-sm font-semibold">
                {copy.proposed} {copy.parts[part.id]}
              </h5>
              <Diff remedy={remedy} copy={copy} />
              <Ratios from={remedy.before} to={remedy.after} required={part.required} copy={copy} />
            </div>
          )}
        </div>
      )}

      {(applied.length > 0 || (part && remedy)) && (
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          {part && remedy && (
            <Button type="button" onClick={press(onApply)}>
              {copy.apply}
            </Button>
          )}
          {applied.length > 0 && (
            <Button type="button" variant="tertiary" onClick={press(onUndo)}>
              {copy.undo}
            </Button>
          )}
        </div>
      )}
    </section>
  );
}
