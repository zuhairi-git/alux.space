'use client';

import React, { useId } from 'react';
import { Segmented, Toggle } from '@/design-system';
import type { PresetId, PromptForgeCopy } from '@/content/portfolio/promptforge/demo';
import { DENSITIES, GUARDRAILS, INTENTS, PLATFORMS, PRESETS, TONES, type Brief } from './spec';
import { fill, listWords, type Match } from './text';

/** One field of the brief, under its own rule. */
function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="rule-t py-3">
      {/* The group names itself for assistive technology. */}
      <p aria-hidden="true" className="type-body-sm text-quiet">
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
  return (
    <span className="wrap-anywhere" data-match={state}>
      {matchSentence(text, match, intent, copy, locale)}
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
    <div>
      <h4 className="rule-t-strong pt-4 pb-3 type-h3">{copy.compose}</h4>

      <p aria-hidden="true" className="pb-1.5 type-body-sm text-quiet">
        {copy.presetsLabel}
      </p>
      <ul aria-label={copy.presetsLabel} className="pb-6">
        {PRESETS.map(({ id: presetId, brief: settings }) => (
          <li key={presetId} className="rule-b">
            {/* eslint-disable-next-line design-system/no-raw-html-elements -- a full-width row, not a button shape */}
            <button
              type="button"
              aria-pressed={preset === presetId}
              onClick={() => onPreset(presetId)}
              className="mark-fill group flex min-h-12 w-full cursor-pointer flex-wrap items-baseline justify-between gap-x-4 px-3 py-2 text-start aria-pressed:font-semibold"
            >
              <span className="min-w-0 type-lead [font-weight:inherit]">
                <span className="mark-sweep">{copy.presets[presetId].name}</span>
              </span>
              <span className="type-body-sm">{copy.platforms[settings.platform].name}</span>
            </button>
          </li>
        ))}
      </ul>

      <div className="space-y-2 pb-6">
        <label htmlFor={`${id}-text`} className="block type-body-sm text-quiet">
          {copy.describe.label}
        </label>
        {/* 16px type or more: iOS zooms the page when a focused field is smaller. */}
        <textarea
          id={`${id}-text`}
          dir="auto"
          rows={3}
          value={brief.text}
          placeholder={copy.describe.placeholder}
          aria-describedby={`${id}-match`}
          onChange={(event) => onDescribe(event.target.value)}
          className="ds-input block w-full resize-y border-[length:var(--outline-width)] border-[var(--foreground)] bg-[var(--background)] px-3 py-2.5 type-body text-[var(--foreground)] placeholder:text-quiet"
        />
        <p id={`${id}-match`} className="type-body-sm">
          <MatchLine text={brief.text} match={match} intent={brief.intent} copy={copy} locale={locale} />
        </p>
      </div>

      <Field label={copy.intentLabel}>
        <Segmented
          size="lg"
          label={copy.intentLabel}
          options={INTENTS.map((value) => ({ value, label: copy.intents[value].name }))}
          value={brief.intent}
          onChange={(intent) => onChange({ intent })}
        />
      </Field>

      <Field label={copy.platformLabel}>
        <Segmented
          size="lg"
          label={copy.platformLabel}
          options={PLATFORMS.map((value) => ({ value, label: copy.platforms[value].name }))}
          value={brief.platform}
          onChange={(platform) => onChange({ platform })}
        />
      </Field>

      <Field label={copy.densityLabel}>
        <Segmented
          size="lg"
          label={copy.densityLabel}
          options={DENSITIES.map((value) => ({ value, label: copy.densities[value] }))}
          value={brief.density}
          onChange={(density) => onChange({ density })}
        />
      </Field>

      <Field label={copy.toneLabel}>
        <Segmented
          size="lg"
          label={copy.toneLabel}
          options={TONES.map((value) => ({ value, label: copy.tones[value] }))}
          value={brief.tone}
          onChange={(tone) => onChange({ tone })}
        />
      </Field>

      <fieldset className="rule-b">
        <legend className="rule-t w-full pt-3 pb-1 type-body-sm text-quiet">{copy.guardrailsLabel}</legend>
        <ul>
          {GUARDRAILS.map((rule) => (
            <li key={rule} className="py-2.5">
              <Toggle
                checked={brief.guardrails[rule]}
                onChange={(on) => onChange({ guardrails: { ...brief.guardrails, [rule]: on } })}
                label={copy.guardrails[rule].name}
                className="min-h-7"
              />
              <p className="ps-14 type-micro text-quiet">{copy.guardrails[rule].hint}</p>
            </li>
          ))}
        </ul>
      </fieldset>
    </div>
  );
}
