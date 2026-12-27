'use client';

import React, { useEffect, useRef, useState } from 'react';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import Input from '@/components/ui/Input';
import Mark from '@/components/ui/Mark';
import type { PromptBlueprint } from '@/content/schema';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslations } from '@/hooks/useTranslations';
import './prompt.css';

const VARIABLE = /\{\{(\w+)\}\}/g;

/**
 * One prompt as a sheet of paper: what it is for, and when you unfold it the prompt itself,
 * with its variables to fill in, in the accent, ready to copy. A native <details>, so it opens
 * without JavaScript, and downward, so its title stays where you clicked it.
 */
export default function PromptSheet({ prompt, startsOpen }: { prompt: PromptBlueprint; startsOpen: boolean }) {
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
    <details id={prompt.id} open={startsOpen} className="prompt-sheet">
      <summary>
        <span className="prompt-title">
          <h2 className="type-h2">
            <bdi {...own}>{prompt.title}</bdi>
          </h2>
          <span {...own} className="type-body">
            {prompt.summary}
          </span>
        </span>
        <span className="prompt-facts type-body-sm">
          <span>{t(`promptsPage.categoryLabels.${prompt.category}`)}</span>
          <bdi {...own}>{prompt.modelFit}</bdi>
        </span>
        <svg viewBox="0 0 26 26" aria-hidden="true">
          <path d="M2 13h22" />
          <path d="M13 2v22" />
        </svg>
      </summary>

      <div className="prompt-inside">
        <pre dir="ltr" tabIndex={0} className="type-ui-body font-mono-tabular">
          <code>
            {/* split() with a capture group alternates: text, variable, text, variable, … */}
            {prompt.template.split(VARIABLE).map((part, index) =>
              index % 2 === 1 ? <Mark key={index}>{valueOf(part)}</Mark> : part
            )}
          </code>
        </pre>

        <div className="prompt-side">
          <fieldset>
            <legend className="type-body">{t('promptsPage.customizeVars')}</legend>
            {prompt.variables.map(({ key }) => (
              <div key={key} dir="ltr">
                <label htmlFor={`${prompt.id}:${key}`} className="type-ui-data">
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
            <dt>{t('promptsPage.artifact')}</dt>
            <dd>
              <bdi {...own}>{prompt.expectedArtifact}</bdi>
            </dd>
          </dl>
          <Button onClick={copy} leftIcon={<Icon name={copied ? 'check' : 'content_copy'} size="sm" />}>
            <span role="status">{copied ? t('promptsPage.copiedBtn') : t('promptsPage.copyBtn')}</span>
          </Button>
        </div>
      </div>
    </details>
  );
}
