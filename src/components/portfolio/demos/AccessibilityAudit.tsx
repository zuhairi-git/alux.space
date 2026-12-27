'use client';

import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { Button } from '@/design-system';
import { LiveRegion } from '@/components/ui/LiveRegion';
import { auditCopy } from '@/content/portfolio/accessibility/demo';
import { localize } from '@/content/schema';
import { formatRatio } from '@/utils/color-contrast';
import CheckRow from './accessibility-audit/CheckRow';
import { auditSample, CHECK_IDS, type Audit, type CheckId, type Finding } from './accessibility-audit/engine';
import type { CheckState } from './accessibility-audit/Pin';
import SampleCard, { INITIAL_SAMPLE, type Fixes } from './accessibility-audit/SampleCard';
import Bench from './Bench';
import { Lamps } from './parts';
import type { DemoProps } from './index';

const setAll = (on: boolean) => Object.fromEntries(CHECK_IDS.map((id) => [id, on])) as Fixes;

const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ''));

/** Keeps a ratio, a size or a tag in one piece inside right-to-left text. */
const isolate = (text: string) => `\u2068${text}\u2069`;

/** The measurements as text: "2.31:1" (with a decimal comma in Finnish), "18 × 18 px", "h6". */
function inWords({ values }: Finding, locale: string): Record<string, string | number> {
  const ratio = (value: string) => isolate(locale === 'fi' ? value.replace('.', ',') : value);
  const words: Record<string, string | number> = { ...values };
  if ('ratio' in values) words.ratio = ratio(formatRatio(Number(values.ratio)));
  if ('need' in values) words.need = ratio(`${values.need}:1`);
  if ('width' in values) {
    words.size = isolate(`${values.width} × ${values.height} px`);
    words.needSize = isolate('24 × 24 px');
  }
  for (const key of ['level', 'previous', 'expected']) if (key in values) words[key] = isolate(`h${values[key]}`);
  if ('name' in values) words.name = isolate(String(values.name));
  return words;
}

/**
 * Accessibility audit — a small booking card with six common faults, and an
 * audit that measures the card in the visitor's browser.
 *
 * The server renders the card and the checks without results; the first
 * measurement happens after mount. From then on the audit runs after every
 * change to the card, and again when the theme or the width changes.
 */
export default function AccessibilityAudit({ locale }: DemoProps) {
  const copy = localize(auditCopy, locale);
  const [fixes, setFixes] = useState<Fixes>(() => setAll(false));
  const [sample, setSample] = useState(INITIAL_SAMPLE);
  const [audit, setAudit] = useState<Audit | null>(null);
  const [message, setMessage] = useState('');
  const sampleRef = useRef<HTMLDivElement>(null);
  /** What the visitor just did, so that only their own changes are announced. */
  const changed = useRef<CheckId | 'all' | null>(null);
  const titleId = useId();
  const noteId = useId();

  const passed = audit ? CHECK_IDS.filter((id) => audit[id].pass).length : 0;
  const countOf = (value: number) => fill(copy.result.count, { passed: value, total: CHECK_IDS.length });

  const measuredText = (id: CheckId, finding: Finding) =>
    fill(finding.pass ? copy.checks[id].passes : copy.checks[id].fails, inWords(finding, locale));

  const measure = useCallback(() => {
    if (!sampleRef.current) return null;
    const next = auditSample(sampleRef.current);
    // The pins change with the result, so an unchanged result must not render again.
    setAudit((current) => (JSON.stringify(current) === JSON.stringify(next) ? current : next));
    return next;
  }, []);

  useEffect(() => {
    const result = measure();
    const change = changed.current;
    changed.current = null;
    if (!result || !change) return;
    const count = countOf(CHECK_IDS.filter((id) => result[id].pass).length);
    const text =
      change === 'all'
        ? fill(copy.result.announceAll, { count })
        : fill(copy.result.announceOne, {
            title: copy.checks[change].title,
            measured: measuredText(change, result[change]),
            count,
          });
    setMessage(text.replace(/[\u2068\u2069]/g, ''));
    // Only a change to the card runs this; the copy it reads never changes on its own.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fixes, sample, locale]);

  useEffect(() => {
    if (!sampleRef.current) return;
    let timer = 0;
    // A theme change fades its colours in; measure when they have settled.
    const later = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(measure, 400);
    };
    const theme = new MutationObserver(later);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'style', 'data-world'] });
    const size = new ResizeObserver(later);
    size.observe(sampleRef.current);
    return () => {
      window.clearTimeout(timer);
      theme.disconnect();
      size.disconnect();
    };
  }, [measure]);

  const fix = (id: CheckId, on: boolean) => {
    changed.current = id;
    setFixes((current) => ({ ...current, [id]: on }));
  };
  const fixAll = () => {
    changed.current = 'all';
    setFixes(setAll(true));
  };
  const reset = () => {
    changed.current = 'all';
    setFixes(setAll(false));
    setSample(INITIAL_SAMPLE);
  };

  const states = Object.fromEntries(
    CHECK_IDS.map((id): [CheckId, CheckState] => [id, !audit ? 'pending' : audit[id].pass ? 'passed' : 'open'])
  ) as Record<CheckId, CheckState>;

  return (
    <Bench note={<p>{copy.result.limits}</p>}>
      <div className="grid gap-x-16 gap-y-12 @4xl/demo:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="@4xl/demo:sticky @4xl/demo:top-24 @4xl/demo:self-start">
          <h4 id={titleId} className="type-h3">
            {copy.sample.title}
          </h4>
          <p id={noteId} className="mt-1 type-body-sm text-quiet">
            {copy.sample.note}
          </p>
          <div
            ref={sampleRef}
            role="group"
            aria-labelledby={titleId}
            aria-describedby={noteId}
            data-audit-sample
            className="in-view bg-background mt-6 -mx-2 px-4 py-3 sm:mx-0 sm:px-6 sm:py-5"
          >
            <SampleCard
              copy={copy.sample}
              fixes={fixes}
              states={states}
              sample={sample}
              onSample={(change) => setSample((current) => ({ ...current, ...change }))}
            />
          </div>
        </div>

        <div className="min-w-0">
          <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-4">
            <div>
              <h4 className="type-h3">{copy.result.title}</h4>
              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
                <Lamps total={CHECK_IDS.length} filled={passed} />
                <p data-audit-count className="type-body-sm nums-tabular text-quiet">
                  {audit ? countOf(passed) : copy.result.pending}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <Button onClick={fixAll}>{copy.result.fixAll}</Button>
              <Button variant="tertiary" onClick={reset}>
                {copy.result.reset}
              </Button>
            </div>
          </div>

          <ol className="mt-9 space-y-9">
            {CHECK_IDS.map((id, index) => (
              <CheckRow
                key={id}
                id={id}
                number={index + 1}
                copy={copy}
                finding={audit?.[id]}
                measured={audit ? measuredText(id, audit[id]) : undefined}
                fixed={fixes[id]}
                onFix={(on) => fix(id, on)}
              />
            ))}
          </ol>
        </div>
      </div>

      <LiveRegion message={message} />
    </Bench>
  );
}
