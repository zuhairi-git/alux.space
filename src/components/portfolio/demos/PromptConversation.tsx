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
import { Button, Input, Toggle } from '@/design-system';
import { localizePath } from '@/i18n';
import { assemble, BLUEPRINT_ID, DEFAULT_VALUES, type Values } from './prompt-conversation/assemble';
import Bench from './Bench';
import { Lamps } from './parts';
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

/** How much is left open, in words, and as one lamp for each part that is settled. */
function Gauge({ open, label }: { open: number; label: string }) {
  const total = PROMPT_PARTS.length;
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
      <Lamps total={total} filled={total - open} />
      <p className="type-body nums-tabular">{fill(label, { n: open, total })}</p>
    </div>
  );
}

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
    <Bench
      note={
        <>
          <p>{copy.method}</p>
          <p>{copy.origin}</p>
        </>
      }
    >
      <p role="status" className="sr-only">
        {message}
      </p>
      <div className="grid gap-x-16 gap-y-14 @3xl/demo:grid-cols-2">
        <div className="min-w-0 space-y-12">
          <div className="space-y-3">
            <h4 className="type-body-sm text-quiet">{copy.vagueTitle}</h4>
            <pre dir="ltr" lang="en" className="type-h3 nums-tabular whitespace-pre-wrap wrap-anywhere text-start">
              {VAGUE_PROMPT}
            </pre>
            <Gauge open={PROMPT_PARTS.length} label={copy.guess} />
          </div>

          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6">
              <h4 id="prompt-parts" className="type-body-sm text-quiet">
                {copy.partsTitle}
              </h4>
              <div className="flex flex-wrap gap-x-5">
                <Button size="sm" variant="tertiary" onClick={() => change(every(true), null)}>
                  {copy.allOn}
                </Button>
                <Button size="sm" variant="tertiary" onClick={() => change(every(false), null)}>
                  {copy.allOff}
                </Button>
              </div>
            </div>
            <ul aria-labelledby="prompt-parts" className="mt-1 space-y-5">
              {PROMPT_PARTS.map((part) => {
                const { name, open: missing, settled } = copy.parts[part];
                const on = present[part];
                return (
                  <li key={part} data-part={part} className="space-y-1">
                    <Toggle
                      className="min-h-11 [&>span]:type-lead"
                      label={name}
                      checked={parts[part]}
                      onChange={(value) => change({ ...parts, [part]: value }, part)}
                    />
                    <p className="ps-14 type-body-sm wrap-anywhere text-quiet">
                      <span className="font-semibold text-foreground">{on ? copy.settled : copy.open}: </span>
                      {fill(on ? settled : missing, { ...named })}
                    </p>
                    {parts.context && part === 'context' && <div className="ps-14 pt-1">{field('domain')}</div>}
                    {parts.constraints && part === 'constraints' && <div className="ps-14 pt-1">{field('constraint')}</div>}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* The list is the taller side: the prompt stays in view while its parts are switched. */}
        <div className="min-w-0 space-y-5 @3xl/demo:sticky @3xl/demo:top-24 @3xl/demo:self-start">
          <h4 className="type-body-sm text-quiet">{copy.builtTitle}</h4>
          <pre dir="ltr" lang="en" data-prompt className="type-lead nums-tabular whitespace-pre-wrap wrap-anywhere text-start">
            {segments.map((segment, index) => (
              <span key={index} className={segment.part === latest ? 'mark' : undefined}>
                {segment.text}
              </span>
            ))}
          </pre>
          <Gauge open={open} label={copy.guess} />
          {open === PROMPT_PARTS.length && <p className="type-body">{copy.bare}</p>}
          <div className="flex flex-wrap items-center gap-x-7 gap-y-2 pt-1">
            <Button onClick={copyPrompt}>{copyState === 'copied' ? copy.copied : copy.copy}</Button>
            <Link
              href={localizePath(`/prompt#${BLUEPRINT_ID}`, locale)}
              className="inline-flex min-h-11 items-center type-body"
            >
              <span className="link">{copy.link}</span>
            </Link>
          </div>
          {copyState === 'failed' && <p className="type-body">{copy.copyFailed}</p>}
        </div>
      </div>
    </Bench>
  );
}
