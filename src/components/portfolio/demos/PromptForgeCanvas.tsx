'use client';

import React, { useMemo, useRef, useState } from 'react';
import { Button } from '@/design-system';
import { promptForgeCopy } from '@/content/portfolio/promptforge/demo';
import { localize } from '@/content/schema';
import { Figure } from './parts';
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
    <div className="space-y-10">
      <p className="max-w-3xl type-lead">{copy.rules}</p>

      <div className="grid grid-cols-1 gap-x-14 gap-y-12 @4xl/demo:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div>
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
            variant="secondary"
            className="mt-6 @4xl/demo:hidden"
            onClick={() => {
              previewHeading.current?.focus({ preventScroll: true });
              previewHeading.current?.scrollIntoView({ block: 'start' });
            }}
          >
            {copy.seePreview}
          </Button>
        </div>

        <div className="min-w-0 space-y-12">
          <div className="rule-t-strong space-y-5 pt-4">
            <div>
              <h4 ref={previewHeading} tabIndex={-1} className="scroll-mt-28 type-h3">
                {copy.preview}
              </h4>
              <p className="type-body-sm text-quiet">{copy.sample}</p>
            </div>
            {/* A new intent or a new last step starts the sample screen over. */}
            <Preview
              key={`${spec.component}-${spec.action.confirm}`}
              spec={spec}
              copy={copy}
              panel={panel}
            />
            <dl className="grid grid-cols-2 gap-x-6 gap-y-4 pt-3 @2xl/demo:grid-cols-4">
              {readout.map(([label, value]) => (
                <Figure key={label} size="sm" label={label} value={pixels(value)} />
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
