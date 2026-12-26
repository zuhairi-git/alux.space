import React from 'react';
import type { DelegateDemoCopy, StepId } from '@/content/portfolio/delegate/demo';
import { isDone, type RunState } from './model';
import { digestLines } from './shared';

const BOX = 'rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-3 space-y-1.5';
const LABEL = 'type-ui-meta text-[var(--muted-foreground)]';

/**
 * What the visitor gets to judge: findings, a change as before and after, or
 * the exact words of a message. The message and the digest depend on the run.
 */
export default function Preview({ step, state, copy }: { step: StepId; state: RunState; copy: DelegateDemoCopy }) {
  if (step === 'read') {
    return (
      <ol className="space-y-2">
        {copy.findings.map((finding) => (
          <li key={finding.text} className={BOX}>
            <p className="type-ui-body">{finding.text}</p>
            <p className={LABEL}>{finding.sources}</p>
          </li>
        ))}
      </ol>
    );
  }

  if (step === 'reminder' || step === 'digest') {
    return (
      <div className={BOX} data-preview={step}>
        <p className={LABEL}>{step === 'reminder' ? copy.messageTo : copy.digestTo}</p>
        {step === 'reminder' ? (
          <p className="type-ui-body">
            {copy.message}
            {isDone(state, 'ticket') && ` ${copy.messageExtra}`}
          </p>
        ) : (
          <DigestText state={state} copy={copy} />
        )}
      </div>
    );
  }

  const change = copy.steps[step].change;
  if (!change) return null;
  return (
    <dl className="grid gap-2">
      <div className={BOX}>
        <dt className={LABEL}>{copy.before}</dt>
        <dd className="type-ui-body">{change[0]}</dd>
      </div>
      <div className={`${BOX} border-[var(--project-rule)]!`}>
        <dt className={LABEL}>{copy.afterLabel}</dt>
        <dd className="type-ui-body font-medium">{change[1]}</dd>
      </div>
    </dl>
  );
}

export function DigestText({ state, copy }: { state: RunState; copy: DelegateDemoCopy }) {
  return (
    <ul className="space-y-1">
      {digestLines(state, copy).map((line) => (
        <li key={line} className="type-ui-body">
          {line}
        </li>
      ))}
    </ul>
  );
}
