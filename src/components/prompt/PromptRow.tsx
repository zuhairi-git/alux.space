'use client';

import React, { useEffect, useRef, useState } from 'react';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import Input from '@/components/ui/Input';
import Mark from '@/components/ui/Mark';
import type { PromptBlueprint } from '@/content/schema';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslations } from '@/hooks/useTranslations';

const VARIABLE = /\{\{(\w+)\}\}/g;

/**
 * PromptRow — one prompt as an index row that opens in place: its variables to
 * fill in, and the prompt with the filled-in words highlighted, ready to copy.
 * A native <details>, so it opens without JavaScript.
 */
export default function PromptRow({ prompt, startsOpen }: { prompt: PromptBlueprint; startsOpen: boolean }) {
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const [values, setValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(prompt.variables.map(({ key, defaultVal }) => [key, defaultVal]))
  );
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const valueOf = (key: string) => values[key] ?? `{{${key}}}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(prompt.template.replace(VARIABLE, (_, key) => valueOf(key)));
    } catch {
      return; // Clipboard access was refused. The prompt is still there to select.
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };

  // The prompts themselves are written in English.
  const own = locale === 'en' ? {} : { lang: 'en', dir: 'ltr' as const };

  return (
    <details id={prompt.id} open={startsOpen}>
      <summary className="index-grid index-row index-row--plain index-row--wide mark-fill">
        <h2 className="index-name type-h2">
          <bdi {...own} className="mark-sweep">
            {prompt.title}
          </bdi>
        </h2>
        <span className="index-kind">{t(`promptsPage.categoryLabels.${prompt.category}`)}</span>
        <span className="index-facts">
          <bdi {...own}>{prompt.modelFit}</bdi>
        </span>
        <svg viewBox="0 0 26 26" aria-hidden="true" className="index-sign">
          <path d="M2 13h22" />
          <path d="M13 2v22" className="index-sign__plus" />
        </svg>
      </summary>

      <div className="rule-t grid lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]">
        <div className="px-page py-7 lg:py-9 space-y-8">
          <p {...own} className="type-h3 font-normal text-pretty">
            {prompt.summary}
          </p>

          <fieldset className="space-y-4">
            <legend className="mb-3 type-body">{t('promptsPage.customizeVars')}</legend>
            {prompt.variables.map(({ key }) => (
              <div key={key} dir="ltr">
                <label htmlFor={`${prompt.id}:${key}`} className="block type-ui-data">
                  {`{{${key}}}`}
                </label>
                <Input
                  id={`${prompt.id}:${key}`}
                  type="text"
                  variant="line"
                  value={valueOf(key)}
                  onChange={(event) => setValues((previous) => ({ ...previous, [key]: event.target.value }))}
                />
              </div>
            ))}
          </fieldset>

          <dl className="type-body-sm">
            <dt className="text-quiet">{t('promptsPage.artifact')}</dt>
            <dd>
              <bdi {...own}>{prompt.expectedArtifact}</bdi>
            </dd>
          </dl>
        </div>

        <div className="bg-fill px-page py-7 lg:py-9 flex flex-col items-start justify-between gap-6 max-lg:border-t lg:border-s border-[var(--border-strong)]">
          <pre dir="ltr" tabIndex={0} className="w-full overflow-x-auto whitespace-pre-wrap type-ui-body font-mono-tabular">
            <code className="block max-w-[76ch]">
              {/* split() with a capture group alternates: text, variable, text, variable, … */}
              {prompt.template.split(VARIABLE).map((part, index) =>
                index % 2 === 1 ? <Mark key={index} className="mix-blend-normal">{valueOf(part)}</Mark> : part
              )}
            </code>
          </pre>
          <Button onClick={copy} leftIcon={<Icon name={copied ? 'check' : 'content_copy'} size="sm" />}>
            <span role="status">{copied ? t('promptsPage.copiedBtn') : t('promptsPage.copyBtn')}</span>
          </Button>
        </div>
      </div>
    </details>
  );
}
