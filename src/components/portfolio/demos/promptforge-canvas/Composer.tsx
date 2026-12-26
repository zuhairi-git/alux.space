'use client';

import React, { useId } from 'react';
import { Button, Icon, Segmented, Toggle } from '@/design-system';
import type { PresetId, PromptForgeCopy } from '@/content/portfolio/promptforge/demo';
import { DENSITIES, GUARDRAILS, INTENTS, PLATFORMS, PRESETS, TONES, type Brief } from './spec';
import { fill, listWords, type Match } from './text';

/** The segments of one row share its width equally, so rows line up down the pane. */
const ROW = 'w-full [&>button]:min-w-0! [&>button]:px-1!';
const COLUMNS = { 2: `${ROW} grid! grid-cols-2`, 3: `${ROW} grid! grid-cols-3` };

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      {/* The group names itself for assistive technology. */}
      <p aria-hidden="true" className="type-ui-label text-[var(--foreground)]">
        {label}
      </p>
      {children}
    </div>
  );
}

function MatchLine({
  text,
  match,
  intent,
  copy,
  locale,
}: {
  text: string;
  match: Match | null;
  intent: Brief['intent'];
  copy: PromptForgeCopy;
  locale: string;
}) {
  const state = !text.trim() ? 'empty' : !match ? 'none' : match.intent === intent ? 'matched' : 'overridden';
  const icon = { empty: 'edit', none: 'search_off', matched: 'check_circle', overridden: 'info' }[state];
  return (
    <span className="flex items-start gap-2 type-ui-label text-[var(--muted-foreground)]" data-match={state}>
      <Icon
        name={icon}
        size="sm"
        className={`mt-0.5 ${state === 'matched' ? 'text-[var(--project-accent)]' : ''}`}
      />
      <span className="min-w-0 wrap-anywhere">{matchSentence(text, match, intent, copy, locale)}</span>
    </span>
  );
}

/** What the description did, in one sentence. */
export function matchSentence(
  text: string,
  match: Match | null,
  intent: Brief['intent'],
  copy: PromptForgeCopy,
  locale: string
): string {
  const { describe, intents } = copy;
  const chosen = intents[intent].name;
  if (!text.trim()) return describe.empty;
  if (!match) return fill(describe.none, { intent: chosen });
  const words = listWords(match.words, describe.quote, locale);
  return match.intent === intent
    ? fill(describe.matched, { intent: chosen, words })
    : fill(describe.overridden, { match: intents[match.intent].name, words, intent: chosen });
}

/** The preset a brief still equals in every field, if any. */
function currentPreset(brief: Brief, copy: PromptForgeCopy): PresetId | null {
  const same = PRESETS.find(
    ({ id, brief: preset }) =>
      brief.text === copy.presets[id].text &&
      brief.intent === preset.intent &&
      brief.platform === preset.platform &&
      brief.density === preset.density &&
      brief.tone === preset.tone &&
      GUARDRAILS.every((rule) => brief.guardrails[rule] === preset.guardrails[rule])
  );
  return same?.id ?? null;
}

/** The left pane: every field of the brief, in a fixed order. */
export default function Composer({
  brief,
  match,
  copy,
  locale,
  onChange,
  onDescribe,
  onPreset,
}: {
  brief: Brief;
  match: Match | null;
  copy: PromptForgeCopy;
  locale: string;
  onChange: (patch: Partial<Brief>) => void;
  onDescribe: (text: string) => void;
  onPreset: (id: PresetId) => void;
}) {
  const id = useId();
  const preset = currentPreset(brief, copy);

  return (
    <div className="space-y-6">
      <h4 className="type-ui-heading">{copy.compose}</h4>

      <Field label={copy.presetsLabel}>
        <div role="group" aria-label={copy.presetsLabel} className="grid gap-1.5">
          {PRESETS.map(({ id: presetId, brief: settings }) => {
            const active = preset === presetId;
            return (
              <Button
                key={presetId}
                type="button"
                variant="tertiary"
                size="sm"
                aria-pressed={active}
                onClick={() => onPreset(presetId)}
                className={`w-full h-auto! min-h-11 justify-between! gap-3! rounded-xl! border px-3! py-2! text-start ${
                  active
                    ? 'border-[var(--project-accent)] bg-[var(--project-tint)]! text-[var(--foreground)]!'
                    : 'border-[var(--border-strong)] text-[var(--foreground)]!'
                }`}
              >
                <span className="flex min-w-0 items-center gap-2">
                  {active && <Icon name="check" size="xs" />}
                  <span className="min-w-0">{copy.presets[presetId].name}</span>
                </span>
                <span className="shrink-0 type-ui-meta text-[var(--muted-foreground)]">
                  {copy.platforms[settings.platform].name}
                </span>
              </Button>
            );
          })}
        </div>
      </Field>

      <div className="space-y-2">
        <label htmlFor={`${id}-text`} className="block type-ui-label text-[var(--foreground)]">
          {copy.describe.label}
        </label>
        {/* 16px type on touch widths: iOS zooms the page when a focused field is smaller. */}
        <textarea
          id={`${id}-text`}
          dir="auto"
          rows={3}
          value={brief.text}
          placeholder={copy.describe.placeholder}
          aria-describedby={`${id}-match`}
          onChange={(event) => onDescribe(event.target.value)}
          className="ds-input block w-full resize-y rounded-md border border-[var(--border-strong)] bg-[var(--background)] px-3.5 py-2.5 type-body md:type-ui-body text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--project-accent)] focus:outline-none focus:ring-2 focus:ring-[var(--project-rule)]"
        />
        <p id={`${id}-match`}>
          <MatchLine text={brief.text} match={match} intent={brief.intent} copy={copy} locale={locale} />
        </p>
      </div>

      <Field label={copy.intentLabel}>
        <Segmented
          label={copy.intentLabel}
          options={INTENTS.map((value) => ({ value, label: copy.intents[value].name }))}
          value={brief.intent}
          onChange={(intent) => onChange({ intent })}
          className={COLUMNS[2]}
        />
      </Field>

      <Field label={copy.platformLabel}>
        <Segmented
          label={copy.platformLabel}
          options={PLATFORMS.map((value) => ({ value, label: copy.platforms[value].name }))}
          value={brief.platform}
          onChange={(platform) => onChange({ platform })}
          className={COLUMNS[3]}
        />
      </Field>

      <Field label={copy.densityLabel}>
        <Segmented
          label={copy.densityLabel}
          options={DENSITIES.map((value) => ({ value, label: copy.densities[value] }))}
          value={brief.density}
          onChange={(density) => onChange({ density })}
          className={COLUMNS[2]}
        />
      </Field>

      <Field label={copy.toneLabel}>
        <Segmented
          label={copy.toneLabel}
          options={TONES.map((value) => ({ value, label: copy.tones[value] }))}
          value={brief.tone}
          onChange={(tone) => onChange({ tone })}
          className={COLUMNS[3]}
        />
      </Field>

      <fieldset className="space-y-2">
        <legend className="type-ui-label text-[var(--foreground)]">{copy.guardrailsLabel}</legend>
        <ul className="divide-y divide-[var(--border-subtle)] rounded-xl border border-[var(--border-strong)] px-3">
          {GUARDRAILS.map((rule) => (
            <li key={rule} className="py-2.5">
              <Toggle
                checked={brief.guardrails[rule]}
                onChange={(on) => onChange({ guardrails: { ...brief.guardrails, [rule]: on } })}
                label={copy.guardrails[rule].name}
                size="sm"
                className="min-h-7"
              />
              <p className="ps-12 type-ui-meta text-[var(--muted-foreground)]">{copy.guardrails[rule].hint}</p>
            </li>
          ))}
        </ul>
      </fieldset>
    </div>
  );
}
