'use client';

import React, { useRef, useState } from 'react';
import { Button, Icon, Segmented } from '@/design-system';
import type { OutputView, PromptForgeCopy } from '@/content/portfolio/promptforge/demo';
import type { CheckText } from './audit';

const VIEWS: OutputView[] = ['prompt', 'tokens', 'checks'];

const MARKS: Record<CheckText['state'], { icon: string; className: string }> = {
  pass: { icon: 'check_circle', className: 'text-[var(--color-success)]' },
  fail: { icon: 'error', className: 'text-[var(--color-error)]' },
  pending: { icon: 'hourglass_empty', className: 'text-[var(--muted-foreground)]' },
};

function CheckList({ checks, copy }: { checks: CheckText[]; copy: PromptForgeCopy }) {
  return (
    <ul className="divide-y divide-[var(--border-subtle)]">
      {checks.map((check) => (
        <li key={check.id} data-check={check.id} data-state={check.state} className="flex items-start gap-3 py-3">
          <Icon name={MARKS[check.state].icon} size="sm" className={`mt-0.5 ${MARKS[check.state].className}`} />
          <div className="min-w-0 flex-1 space-y-0.5">
            <p className="flex flex-wrap items-baseline justify-between gap-x-3 type-ui-body">
              <span className="font-semibold">{check.name}</span>
              <span className={`type-ui-label font-semibold ${MARKS[check.state].className}`}>
                {copy.states[check.state]}
              </span>
            </p>
            <p className="type-ui-body text-[var(--muted-foreground)]">{check.detail}</p>
            <p className="type-ui-meta text-[var(--muted-foreground)]">
              <bdi>{check.rule}</bdi>
            </p>
          </div>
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
    <div className="space-y-3">
      <h4 className="type-ui-heading">{copy.outputLabel}</h4>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Segmented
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
          className="@max-2xl/demo:grid! @max-2xl/demo:w-full @max-2xl/demo:grid-cols-[1fr_1fr_1.3fr] @max-2xl/demo:[&>button]:px-1!"
        />
        <Button
          type="button"
          variant="tertiary"
          size="sm"
          onClick={copyText}
          className="border border-[var(--border-strong)] text-[var(--foreground)]! @max-2xl/demo:w-full"
          leftIcon={<Icon name={isCopied ? 'check' : 'content_copy'} size="sm" />}
          data-pf="copy"
        >
          {isCopied ? copy.copied : copy.copyView[view]}
        </Button>
      </div>
      {failed && <p className="type-ui-label text-[var(--color-warning)]">{copy.copyFailed}</p>}

      <div ref={panel} data-pf="output" data-view={view} className="surface-panel rounded-xl overflow-hidden">
        {view === 'checks' ? (
          <div className="px-4 py-1">
            <CheckList checks={checks} copy={copy} />
          </div>
        ) : view === 'prompt' ? (
          /* A prompt is prose in the visitor's language, so it is set and directed as text. */
          <p dir="auto" className="whitespace-pre-wrap wrap-anywhere p-4 type-ui-body">
            {prompt}
          </p>
        ) : (
          /* Long lines scroll inside the box, so it has to be reachable by keyboard. */
          <pre
            dir="ltr"
            tabIndex={0}
            role="region"
            aria-label={copy.views.tokens}
            className="overflow-x-auto p-4 type-ui-data font-normal"
          >
            {tokens}
          </pre>
        )}
      </div>
    </div>
  );
}
