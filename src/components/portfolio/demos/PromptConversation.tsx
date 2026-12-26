'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  PROMPT_PARTS,
  promptDemo,
  VAGUE_PROMPT,
  type PromptPart,
} from '@/content/portfolio/prompt-as-ux/demo';
import { localize } from '@/content/schema';
import { Button, Icon, Input, Toggle } from '@/design-system';
import { localizePath } from '@/i18n';
import { assemble, BLUEPRINT_ID, DEFAULT_VALUES, type Values } from './prompt-conversation/assemble';
import type { DemoProps } from './index';

type Parts = Record<PromptPart, boolean>;

/** It opens on the blueprint as it is in the lab, which leaves one thing open. */
const BLUEPRINT: Parts = { role: true, context: true, constraints: true, output: true, recovery: false };

const every = (on: boolean): Parts =>
  Object.fromEntries(PROMPT_PARTS.map((part) => [part, on])) as Parts;

/** A part whose blank is empty says nothing, so it counts as missing. */
const inEffect = (parts: Parts, values: Values): Parts => ({
  ...parts,
  context: parts.context && values.domain.trim() !== '',
  constraints: parts.constraints && values.constraint.trim() !== '',
});

const countOpen = (parts: Parts) => PROMPT_PARTS.filter((part) => !parts[part]).length;

function fill(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (gap, key) => (key in values ? String(values[key]) : gap));
}

/** How much is left open: one mark per part, and the same in words. */
function Gauge({ open, label }: { open: number; label: string }) {
  const total = PROMPT_PARTS.length;
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 type-ui-label font-semibold nums-tabular">
      <span aria-hidden="true" className="flex gap-1">
        {PROMPT_PARTS.map((part, index) => (
          <span
            key={part}
            className={`h-2 w-5 rounded-full border border-[var(--project-accent)] ${
              index < total - open ? 'bg-[var(--project-accent)]' : ''
            }`}
          />
        ))}
      </span>
      <span>{fill(label, { n: open, total })}</span>
    </p>
  );
}

const PROMPT_TEXT =
  'whitespace-pre-wrap wrap-anywhere rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-2)] p-4 type-ui-data font-normal leading-relaxed text-start';

/**
 * A vague request beside the same request built from one of the lab's
 * blueprints. Taking a part out rewrites the prompt and says what the model
 * would then have to decide by itself. The sentences are fixed: the demo shows
 * what a prompt leaves open, never what a model would answer.
 */
export default function PromptConversation({ locale }: DemoProps) {
  const copy = localize(promptDemo, locale);
  const [parts, setParts] = useState<Parts>(BLUEPRINT);
  const [values, setValues] = useState<Values>(DEFAULT_VALUES);
  /** The part switched on last, marked in the prompt. */
  const [latest, setLatest] = useState<PromptPart | null>(null);
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const [message, setMessage] = useState('');

  const present = inEffect(parts, values);
  const segments = assemble(present, values);
  const open = countOpen(present);
  // An empty blank cannot be named in a sentence, so the lab's own value stands in for it.
  const named: Values = {
    domain: values.domain.trim() || DEFAULT_VALUES.domain,
    constraint: values.constraint.trim() || DEFAULT_VALUES.constraint,
  };
  const guessText = (count: number) => fill(copy.guess, { n: count, total: PROMPT_PARTS.length });

  const change = (next: Parts, switched: PromptPart | null) => {
    setParts(next);
    setLatest(switched && next[switched] ? switched : null);
    setCopyState('idle');
    setMessage(guessText(countOpen(inEffect(next, values))));
  };

  const setValue = (key: keyof Values, value: string) => {
    const next = { ...values, [key]: value };
    setValues(next);
    setCopyState('idle');
    // Announced only when the count changes: a live region stays quiet for the same text.
    setMessage(guessText(countOpen(inEffect(parts, next))));
  };

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(segments.map((segment) => segment.text).join(''));
      setCopyState('copied');
      setMessage(copy.copied);
    } catch {
      setCopyState('failed');
      setMessage(copy.copyFailed);
    }
  };

  const field = (key: keyof Values) => (
    <Input
      label={copy[key]}
      value={values[key]}
      dir="auto"
      onChange={(event) => setValue(key, event.target.value)}
    />
  );

  return (
    <div className="space-y-6">
      <p role="status" className="sr-only">
        {message}
      </p>
      <div className="grid gap-8 @3xl/demo:grid-cols-2">
        <div className="min-w-0 space-y-8">
          <div className="space-y-3">
            <h4 className="type-ui-heading">{copy.vagueTitle}</h4>
            <pre dir="ltr" lang="en" className={PROMPT_TEXT}>
              {VAGUE_PROMPT}
            </pre>
            <Gauge open={PROMPT_PARTS.length} label={copy.guess} />
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
              <h4 id="prompt-parts" className="type-ui-heading">
                {copy.partsTitle}
              </h4>
              <div className="flex flex-wrap gap-2">
                <Button size="sm" variant="secondary" onClick={() => change(every(true), null)}>
                  {copy.allOn}
                </Button>
                <Button size="sm" variant="secondary" onClick={() => change(every(false), null)}>
                  {copy.allOff}
                </Button>
              </div>
            </div>
            <ul aria-labelledby="prompt-parts" className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
              {PROMPT_PARTS.map((part) => {
                const { name, open: missing, settled } = copy.parts[part];
                const on = present[part];
                return (
                  <li key={part} data-part={part} className="py-3 space-y-2">
                    <Toggle
                      className="max-md:min-h-11 [&>span]:font-semibold [&>span]:opacity-100"
                      label={name}
                      checked={parts[part]}
                      onChange={(value) => change({ ...parts, [part]: value }, part)}
                    />
                    <p className="flex items-start gap-2 type-ui-body">
                      <Icon
                        name={on ? 'check' : 'warning'}
                        size="xs"
                        className={`mt-1 shrink-0 ${on ? 'text-[var(--project-accent)]' : 'text-[var(--color-warning)]'}`}
                      />
                      <span className="min-w-0 wrap-anywhere text-[var(--muted-foreground)]">
                        <span className="font-semibold text-[var(--foreground)]">{on ? copy.settled : copy.open}: </span>
                        {fill(on ? settled : missing, { ...named })}
                      </span>
                    </p>
                    {parts.context && part === 'context' && field('domain')}
                    {parts.constraints && part === 'constraints' && field('constraint')}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* The list is the taller side: the prompt stays in view while its parts are switched. */}
        <div className="min-w-0 space-y-3 @3xl/demo:sticky @3xl/demo:top-36 @3xl/demo:self-start">
          <h4 className="type-ui-heading">{copy.builtTitle}</h4>
          <pre dir="ltr" lang="en" data-prompt className={`${PROMPT_TEXT} border-[var(--project-rule)]!`}>
            {segments.map((segment, index) => (
              <span
                key={index}
                className={
                  segment.part === latest
                    ? 'rounded-sm bg-[var(--project-tint)] shadow-[0_0_0_3px_var(--project-tint)]'
                    : undefined
                }
              >
                {segment.text}
              </span>
            ))}
          </pre>
          <Gauge open={open} label={copy.guess} />
          {open === PROMPT_PARTS.length && (
            <p className="type-ui-body text-[var(--muted-foreground)]">{copy.bare}</p>
          )}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1">
            <Button
              size="sm"
              onClick={copyPrompt}
              leftIcon={<Icon name={copyState === 'copied' ? 'check' : 'content_copy'} size="xs" />}
            >
              {copyState === 'copied' ? copy.copied : copy.copy}
            </Button>
            <Link
              href={localizePath(`/prompt#${BLUEPRINT_ID}`, locale)}
              className="inline-flex min-h-11 items-center gap-2 type-ui-label font-semibold text-[var(--project-accent)] underline underline-offset-4"
            >
              {copy.link}
              <Icon name="arrow_forward" size="xs" className="rtl-mirror" />
            </Link>
          </div>
          {copyState === 'failed' && <p className="type-ui-body">{copy.copyFailed}</p>}
        </div>
      </div>

      <div className="flex items-start gap-2 border-t border-[var(--border-subtle)] pt-5 type-ui-meta text-[var(--muted-foreground)]">
        <Icon name="info" size="xs" className="mt-0.5 shrink-0" />
        <div className="measure-reading space-y-1.5">
          <p>{copy.method}</p>
          <p>{copy.origin}</p>
        </div>
      </div>
    </div>
  );
}
