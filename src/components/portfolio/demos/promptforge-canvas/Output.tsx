'use client';

import React, { useRef, useState } from 'react';
import { Button, Segmented } from '@/design-system';
import type { OutputView, PromptForgeCopy } from '@/content/portfolio/promptforge/demo';
import type { CheckText } from './audit';

const VIEWS: OutputView[] = ['prompt', 'tokens', 'checks'];

/** Every check as a ruled row. The word at its end is the result; a failure is red as well. */
function CheckList({ checks, copy }: { checks: CheckText[]; copy: PromptForgeCopy }) {
  return (
    <ul>
      {checks.map((check) => (
        <li key={check.id} data-check={check.id} data-state={check.state} className="rule-b py-3">
          <p className="flex flex-wrap items-baseline justify-between gap-x-4 type-lead font-semibold">
            <span>{check.name}</span>
            <span
              className={
                check.state === 'fail' ? 'text-[var(--color-error)]' : check.state === 'pending' ? 'text-quiet' : ''
              }
            >
              {copy.states[check.state]}
            </span>
          </p>
          <p className="measure-reading type-body-sm">{check.detail}</p>
          <p className="type-micro text-quiet">
            <bdi>{check.rule}</bdi>
          </p>
        </li>
      ))}
    </ul>
  );
}

/** Everything the specification can be handed over as: the prompt, the tokens, the audit. */
export default function Output({
  prompt,
  tokens,
  checks,
  copy,
  onSay,
}: {
  prompt: string;
  tokens: string;
  checks: CheckText[];
  copy: PromptForgeCopy;
  /** Reads a sentence out through the studio's live region. */
  onSay: (sentence: string) => void;
}) {
  const [view, setView] = useState<OutputView>('prompt');
  /** The text that was last copied, so the button only says "Copied" while that is still true. */
  const [copied, setCopied] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const panel = useRef<HTMLDivElement>(null);

  // Until the contrast has been measured there is no result to count.
  const measured = checks.every((check) => check.state !== 'pending');
  const passed = checks.filter((check) => check.state === 'pass').length;
  const text = {
    prompt,
    tokens,
    checks: checks
      .map((check) => `${copy.states[check.state]}: ${check.name} (${check.rule}). ${check.detail}`)
      .join('\n'),
  }[view];
  const isCopied = copied === text;

  const copyText = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(text);
      setFailed(false);
      onSay(copy.copied);
    } catch {
      // No clipboard access: select the text, so Ctrl+C or the touch menu still works.
      if (panel.current) getSelection()?.selectAllChildren(panel.current);
      setFailed(true);
      onSay(copy.copyFailed);
    }
  };

  return (
    <div className="rule-t-strong pt-4">
      <h4 className="type-h3">{copy.outputLabel}</h4>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 pt-1 pb-3">
        <Segmented
          size="lg"
          label={copy.outputLabel}
          options={VIEWS.map((value) => ({
            value,
            label:
              value === 'checks' && measured
                ? `${copy.views.checks} ${passed}/${checks.length}`
                : copy.views[value],
          }))}
          value={view}
          onChange={(next) => {
            setView(next);
            setFailed(false);
          }}
        />
        <Button
          type="button"
          variant="tertiary"
          onClick={copyText}
          data-pf="copy"
        >
          {isCopied ? copy.copied : copy.copyView[view]}
        </Button>
      </div>
      {failed && <p className="pb-3 type-body-sm font-semibold">{copy.copyFailed}</p>}

      <div ref={panel} data-pf="output" data-view={view} className={view === 'checks' ? 'rule-t' : undefined}>
        {view === 'checks' ? (
          <CheckList checks={checks} copy={copy} />
        ) : view === 'prompt' ? (
          /* A prompt is prose in the visitor's language, so it is set and directed as text. */
          <p dir="auto" className="whitespace-pre-wrap wrap-anywhere bg-fill p-5 type-body">
            {prompt}
          </p>
        ) : (
          /* Long lines scroll inside the box, so it has to be reachable by keyboard. */
          <pre
            dir="ltr"
            tabIndex={0}
            role="region"
            aria-label={copy.views.tokens}
            className="overflow-x-auto bg-fill p-5 type-ui-data font-normal"
          >
            {tokens}
          </pre>
        )}
      </div>
    </div>
  );
}
