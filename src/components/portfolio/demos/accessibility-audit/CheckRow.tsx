import React from 'react';
import { Icon, Toggle } from '@/design-system';
import type { AuditCopy } from '@/content/portfolio/accessibility/demo';
import type { CheckId, Finding } from './engine';
import Pin, { type CheckState } from './Pin';
import { STATE_TEXT } from './tones';

type Criterion = keyof AuditCopy['criteria'];

const UNDERSTANDING = 'https://www.w3.org/WAI/WCAG22/Understanding/';

/** The page that explains each criterion. */
const PAGES: Record<Criterion, string> = {
  '1.3.1': 'info-and-relationships',
  '1.4.1': 'use-of-color',
  '1.4.3': 'contrast-minimum',
  '2.5.8': 'target-size-minimum',
  '4.1.2': 'name-role-value',
};

const CHECKS: Record<CheckId, { criteria: Criterion[]; level: 'A' | 'AA'; advice?: boolean }> = {
  // WCAG does not forbid a skipped heading level, so it is advice and not a failure.
  heading: { criteria: ['1.3.1'], level: 'A', advice: true },
  contrast: { criteria: ['1.4.3'], level: 'AA' },
  label: { criteria: ['1.3.1', '4.1.2'], level: 'A' },
  target: { criteria: ['2.5.8'], level: 'AA' },
  color: { criteria: ['1.4.1'], level: 'A' },
  name: { criteria: ['4.1.2'], level: 'A' },
};

function StateLabel({ state, advice, copy }: { state: CheckState; advice?: boolean; copy: AuditCopy['result'] }) {
  if (state === 'pending') return null;
  const look =
    state === 'passed'
      ? { icon: 'check_circle', text: copy.passes, tone: STATE_TEXT.passed }
      : { icon: advice ? 'info' : 'error', text: advice ? copy.advice : copy.fails, tone: STATE_TEXT.open };
  return (
    <span data-check-state={state} className={`inline-flex items-center gap-1.5 type-ui-label font-semibold ${look.tone}`}>
      <Icon name={look.icon} size="xs" />
      {look.text}
    </span>
  );
}

/** One check: what it looks at, what it measured, why it matters, and its fix. */
export default function CheckRow({
  id,
  number,
  copy,
  finding,
  measured,
  fixed,
  onFix,
}: {
  id: CheckId;
  number: number;
  copy: AuditCopy;
  finding?: Finding;
  /** The measurement as a sentence, once there is one. */
  measured?: string;
  fixed: boolean;
  onFix: (on: boolean) => void;
}) {
  const check = copy.checks[id];
  const { criteria, level, advice } = CHECKS[id];
  const state: CheckState = !finding ? 'pending' : finding.pass ? 'passed' : 'open';

  return (
    <li data-check={id} className="flex gap-3 py-5 first:pt-0 last:pb-0">
      <Pin number={number} state={state} />
      <div className="min-w-0 flex-1 space-y-3">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
            <h5 className="type-ui-heading text-[var(--foreground)]">{check.title}</h5>
            <StateLabel state={state} advice={advice} copy={copy.result} />
          </div>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1 type-ui-label text-[var(--muted-foreground)]">
            <span>{advice ? copy.result.goodPractice : copy.result.level.replace('{level}', level)}</span>
            {criteria.map((criterion) => (
              <a
                key={criterion}
                href={`${UNDERSTANDING}${PAGES[criterion]}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[var(--project-accent)] max-md:min-h-11"
              >
                <span className="underline decoration-[var(--project-rule)] underline-offset-4">
                  <bdi>WCAG {criterion}</bdi> {copy.criteria[criterion]}
                </span>
                <Icon name="open_in_new" size="xs" />
                <span className="sr-only">{copy.result.newTab}</span>
              </a>
            ))}
          </p>
        </div>

        <dl className="space-y-1.5">
          <dt className="sr-only">{copy.result.measured}</dt>
          <dd
            data-measured
            className="flex flex-wrap items-center gap-x-3 gap-y-1.5 type-ui-body font-semibold nums-tabular text-[var(--foreground)]"
          >
            <span>{measured ?? copy.result.notMeasured}</span>
            {finding?.code && (
              <code
                dir="ltr"
                className="max-w-full rounded-md bg-[var(--surface-2)] px-2 py-0.5 type-ui-data font-normal wrap-anywhere"
              >
                {finding.code}
              </code>
            )}
          </dd>
          <dt className="sr-only">{copy.result.affects}</dt>
          <dd className="type-ui-body text-[var(--muted-foreground)]">{check.affects}</dd>
        </dl>

        <Toggle checked={fixed} onChange={onFix} label={check.fix} className="max-md:min-h-11" />
      </div>
    </li>
  );
}
