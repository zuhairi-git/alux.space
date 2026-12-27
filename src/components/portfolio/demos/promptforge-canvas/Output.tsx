'use client';

import React, { useRef, useState } from 'react';
import { Button, Segmented } from '@/design-system';
import type { OutputView, PromptForgeCopy } from '@/content/portfolio/promptforge/demo';
import { Verdict } from '../parts';
import type { CheckText } from './audit';

const VIEWS: OutputView[] = ['prompt', 'tokens', 'checks'];

/** Every check, with its result as a sign and a word at the end of the line. */
function CheckList({ checks, copy }: { checks: CheckText[]; copy: PromptForgeCopy }) {
  return (
    <ul className="grid gap-x-14 gap-y-6 @2xl/demo:grid-cols-2">
      {checks.map((check) => (
        <li key={check.id} data-check={check.id} data-state={check.state}>
          <p className="flex flex-wrap items-baseline justify-between gap-x-4 type-lead">
            <span>{check.name}</span>
            {check.state === 'pending' ? (
              <span className="type-body text-quiet">{copy.states.pending}</span>
            ) : (
              <Verdict passes={check.state === 'pass'} className="type-body">
                {copy.states[check.state]}
              </Verdict>
            )}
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
    <div className="grid gap-x-16 gap-y-5 @4xl/demo:grid-cols-[minmax(0,17rem)_minmax(0,1fr)]">
      <div>
        <h4 className="type-h3">{copy.outputLabel}</h4>
        <Segmented
          size="lg"
          className="mt-1"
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
        <Button type="button" variant="secondary" onClick={copyText} data-pf="copy" className="mt-3">
          {isCopied ? copy.copied : copy.copyView[view]}
        </Button>
        {failed && <p className="mt-3 type-body-sm font-semibold">{copy.copyFailed}</p>}
      </div>

      <div ref={panel} data-pf="output" data-view={view} className="min-w-0">
        {view === 'checks' ? (
          <CheckList checks={checks} copy={copy} />
        ) : view === 'prompt' ? (
          /* A prompt is prose in the visitor's language, so it is set and directed as text. */
          <div dir="auto" className="space-y-5 gap-x-14 type-body-sm @2xl/demo:columns-2">
            {prompt.split('\n\n').map((part, index) => (
              <p key={index} className="break-inside-avoid whitespace-pre-wrap wrap-anywhere">
                {part}
              </p>
            ))}
          </div>
        ) : (
          /* Long lines scroll sideways, so it has to be reachable by keyboard. */
          <pre
            dir="ltr"
            tabIndex={0}
            role="region"
            aria-label={copy.views.tokens}
            className="overflow-x-auto pb-1 type-ui-data leading-relaxed"
          >
            {tokens}
          </pre>
        )}
      </div>
    </div>
  );
}
