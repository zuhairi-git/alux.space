import React from 'react';
import { Icon, Toggle } from '@/design-system';
import type { AuditCopy } from '@/content/portfolio/accessibility/demo';
import type { CheckId, Finding } from './engine';
import Pin, { type CheckState } from './Pin';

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

/** The result in one word, with a sign of its own shape: check, cross, or a note for advice. */
function StateLabel({ state, advice, copy }: { state: CheckState; advice?: boolean; copy: AuditCopy['result'] }) {
  if (state === 'pending') return null;
  const look =
    state === 'passed'
      ? { icon: 'check', word: copy.passes, tone: '' }
      : advice
        ? { icon: 'info', word: copy.advice, tone: '' }
        : { icon: 'close', word: copy.fails, tone: 'text-[var(--color-error)]' };
  return (
    <span data-check-state={state} className={`inline-flex items-center gap-2 type-body font-semibold ${look.tone}`}>
      <Icon name={look.icon} size="xs" />
      {look.word}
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
    <li data-check={id} className="flex gap-4 sm:gap-5">
      <Pin number={number} state={state} />
      <div className="min-w-0 flex-1 space-y-2.5">
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-x-4">
            <h5 className="type-lead font-semibold">{check.title}</h5>
            <StateLabel state={state} advice={advice} copy={copy.result} />
          </div>
          <p className="flex flex-wrap items-baseline gap-x-4 type-body-sm text-quiet">
            <span>{advice ? copy.result.goodPractice : copy.result.level.replace('{level}', level)}</span>
            {criteria.map((criterion) => (
              <a
                key={criterion}
                href={`${UNDERSTANDING}${PAGES[criterion]}`}
                target="_blank"
                rel="noopener noreferrer"
                className="py-0.5 max-md:py-2.5"
              >
                <span className="mark-sweep underline underline-offset-4">
                  <bdi>WCAG {criterion}</bdi> {copy.criteria[criterion]}
                </span>
                <span className="sr-only">{copy.result.newTab}</span>
              </a>
            ))}
          </p>
        </div>

        <dl className="space-y-1.5">
          <dt className="sr-only">{copy.result.measured}</dt>
          <dd data-measured className="flex flex-wrap items-baseline gap-x-3 gap-y-1 type-body nums-tabular">
            <span className="font-semibold">{measured ?? copy.result.notMeasured}</span>
            {finding?.code && (
              <code dir="ltr" className="max-w-full type-ui-data text-quiet wrap-anywhere">
                {finding.code}
              </code>
            )}
          </dd>
          <dt className="sr-only">{copy.result.affects}</dt>
          <dd className="type-body-sm measure-reading text-quiet">{check.affects}</dd>
        </dl>

        <Toggle checked={fixed} onChange={onFix} label={check.fix} className="min-h-11" />
      </div>
    </li>
  );
}
