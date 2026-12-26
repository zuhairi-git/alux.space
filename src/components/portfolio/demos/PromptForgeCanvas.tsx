'use client';

import React, { useMemo, useRef, useState } from 'react';
import { Button, Icon } from '@/design-system';
import { promptForgeCopy } from '@/content/portfolio/promptforge/demo';
import { localize } from '@/content/schema';
import type { DemoProps } from './index';
import { auditSpec, describeCheck } from './promptforge-canvas/audit';
import Composer, { matchSentence } from './promptforge-canvas/Composer';
import Output from './promptforge-canvas/Output';
import Preview from './promptforge-canvas/Preview';
import { buildSpec, PRESETS, tokenJson, type Brief } from './promptforge-canvas/spec';
import { composePrompt, fill, matchIntent } from './promptforge-canvas/text';
import { useContrast } from './promptforge-canvas/use-contrast';

/**
 * PromptForge studio: a brief on the left, what it produces on the right.
 *
 * The rules are in ./promptforge-canvas. spec.ts turns the brief into one
 * specification; the preview, the prompt, the token JSON and the audit are
 * all read from it. No model is involved, and the demo says so.
 */
export default function PromptForgeCanvas({ locale }: DemoProps) {
  const copy = localize(promptForgeCopy, locale);
  const [brief, setBrief] = useState<Brief>({ ...PRESETS[0].brief, text: copy.presets[PRESETS[0].id].text });
  /** What the live region reads: the last thing the visitor did decides. */
  const [said, setSaid] = useState<'nothing' | 'result' | 'match' | { sentence: string }>('nothing');
  const panel = useRef<HTMLDivElement>(null);
  const previewHeading = useRef<HTMLHeadingElement>(null);

  const spec = useMemo(() => buildSpec(brief), [brief]);
  const ratios = useContrast(spec, panel);
  const checks = auditSpec(spec, ratios).map((check) => describeCheck(check, spec.platform, copy, locale));
  const match = useMemo(() => matchIntent(brief.text, copy.intents), [brief.text, copy]);
  const passed = checks.filter((check) => check.state === 'pass').length;

  const change = (patch: Partial<Brief>) => {
    setBrief((current) => ({ ...current, ...patch }));
    setSaid('result');
  };

  const describe = (text: string) => {
    const found = matchIntent(text, copy.intents);
    setBrief((current) => ({ ...current, text, intent: found?.intent ?? current.intent }));
    setSaid('match');
  };

  const announcement =
    said === 'nothing'
      ? ''
      : said === 'match'
        ? matchSentence(brief.text, match, brief.intent, copy, locale)
        : said === 'result'
          ? fill(copy.result, {
              intent: copy.intents[spec.component].name,
              platform: copy.platforms[spec.platform].name,
              passed: `${passed}`,
              total: `${checks.length}`,
            })
          : said.sentence;

  const pixels = (value: number) => fill(copy.pixels, { value: `${value}` });
  const readout = [
    [copy.readout.panel, spec.sizes.panelRadius],
    [copy.readout.control, spec.sizes.control],
    [copy.readout.smallest, spec.sizes.smallest],
    [copy.readout.gap, spec.sizes.gap],
  ] as const;

  return (
    <div className="space-y-5">
      <p className="flex items-start gap-2.5 type-ui-body text-[var(--muted-foreground)]">
        <Icon name="rule" size="sm" className="mt-0.5 text-[var(--project-accent)]" />
        <span className="measure-reading">{copy.rules}</span>
      </p>

      <div className="grid grid-cols-1 gap-6 @2xl/demo:gap-0 @2xl/demo:overflow-hidden @2xl/demo:rounded-2xl @2xl/demo:border @2xl/demo:border-[var(--border-strong)] @4xl/demo:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="border-[var(--border-strong)] @2xl/demo:border-b @2xl/demo:p-6 @4xl/demo:border-b-0 @4xl/demo:border-e">
          <Composer
            brief={brief}
            match={match}
            copy={copy}
            locale={locale}
            onChange={change}
            onDescribe={describe}
            onPreset={(id) => {
              const preset = PRESETS.find((each) => each.id === id) ?? PRESETS[0];
              change({ ...preset.brief, text: copy.presets[preset.id].text });
            }}
          />
          {/* In one column the preview is below the fold of the controls. */}
          <Button
            type="button"
            variant="tertiary"
            size="sm"
            className="mt-6 w-full border border-[var(--border-strong)] text-[var(--foreground)]! @4xl/demo:hidden"
            onClick={() => {
              previewHeading.current?.focus({ preventScroll: true });
              previewHeading.current?.scrollIntoView({ block: 'start' });
            }}
          >
            {copy.seePreview}
          </Button>
        </div>

        <div className="space-y-8 rounded-2xl bg-[var(--surface-2)] p-3 pt-5 @2xl/demo:rounded-none @2xl/demo:p-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h4 ref={previewHeading} tabIndex={-1} className="scroll-mt-28 type-ui-heading focus:outline-none">
                {copy.preview}
              </h4>
              <p className="type-ui-meta text-[var(--muted-foreground)]">{copy.sample}</p>
            </div>
            {/* A new intent or a new last step starts the sample screen over. */}
            <Preview
              key={`${spec.component}-${spec.action.confirm}`}
              spec={spec}
              copy={copy}
              panel={panel}
            />
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--border-subtle)] @2xl/demo:grid-cols-4">
              {readout.map(([label, value]) => (
                <div key={label} className="bg-[var(--surface-1)] px-3 py-2">
                  <dt className="type-ui-meta text-[var(--muted-foreground)]">{label}</dt>
                  <dd className="type-ui-body font-semibold nums-tabular">{pixels(value)}</dd>
                </div>
              ))}
            </dl>
          </div>

          <Output
            prompt={composePrompt(brief, spec, copy)}
            tokens={tokenJson(spec)}
            checks={checks}
            copy={copy}
            onSay={(sentence) => setSaid({ sentence })}
          />
        </div>
      </div>

      <p role="status" className="sr-only">
        {announcement}
      </p>
    </div>
  );
}
