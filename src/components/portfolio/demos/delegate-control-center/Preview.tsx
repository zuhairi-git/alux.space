import React from 'react';
import type { DelegateDemoCopy, StepId } from '@/content/portfolio/delegate/demo';
import { isDone, type RunState } from './model';
import { digestLines } from './shared';

const LABEL = 'type-body-sm text-quiet';

/**
 * What the visitor gets to judge: findings, a change as before and after, or
 * the exact words of a message. The message and the digest depend on the run.
 */
export default function Preview({ step, state, copy }: { step: StepId; state: RunState; copy: DelegateDemoCopy }) {
  if (step === 'read') {
    return (
      <ol className="space-y-3">
        {copy.findings.map((finding) => (
          <li key={finding.text}>
            <p className="type-body">{finding.text}</p>
            <p className={LABEL}>{finding.sources}</p>
          </li>
        ))}
      </ol>
    );
  }

  if (step === 'reminder' || step === 'digest') {
    return (
      <div className="space-y-1" data-preview={step}>
        <p className={LABEL}>{step === 'reminder' ? copy.messageTo : copy.digestTo}</p>
        {step === 'reminder' ? (
          <p className="type-body">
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
    <dl className="space-y-3">
      <div>
        <dt className={LABEL}>{copy.before}</dt>
        <dd className="type-body">{change[0]}</dd>
      </div>
      <div>
        <dt className={LABEL}>{copy.afterLabel}</dt>
        <dd className="type-body font-semibold">{change[1]}</dd>
      </div>
    </dl>
  );
}

export function DigestText({ state, copy }: { state: RunState; copy: DelegateDemoCopy }) {
  return (
    <ul className="space-y-1">
      {digestLines(state, copy).map((line) => (
        <li key={line} className="type-body">
          {line}
        </li>
      ))}
    </ul>
  );
}
