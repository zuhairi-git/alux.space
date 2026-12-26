'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import { Button, Icon, Input } from '@/design-system';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslations } from '@/hooks/useTranslations';
import { localizePath } from '@/i18n';
import { PROMPT_CATEGORIES, prompts } from '@/content/prompts';
import type { PromptBlueprint } from '@/content/schema';

const CATEGORIES = ['All', ...PROMPT_CATEGORIES] as const;

export default function PromptGallery() {
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [varOverrides, setVarOverrides] = useState<Record<string, string>>({});

  const resolveTemplate = (bp: PromptBlueprint) => {
    let out = bp.template;
    for (const v of bp.variables) {
      const val = varOverrides[`${bp.id}:${v.key}`] ?? v.defaultVal;
      out = out.replace(new RegExp(`\\{\\{${v.key}\\}\\}`, 'g'), val);
    }
    return out;
  };

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return prompts.filter((bp) => {
      const catOk = selectedCategory === 'All' || bp.category === selectedCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        bp.title.toLowerCase().includes(q) ||
        bp.summary.toLowerCase().includes(q) ||
        bp.category.toLowerCase().includes(q) ||
        t(`promptsPage.categoryLabels.${bp.category}`).toLowerCase().includes(q)
      );
    });
  }, [searchQuery, selectedCategory, t]);

  const handleCopy = async (bp: PromptBlueprint) => {
    const resolved = resolveTemplate(bp);
    try {
      await navigator.clipboard.writeText(resolved);
      setCopiedId(bp.id);
      window.setTimeout(() => setCopiedId((curr) => (curr === bp.id ? null : curr)), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const searchPlaceholder = t('promptsPage.searchPlaceholder');

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />

      <main id="main-content" className="pt-10 lg:pt-36 pb-24 container mx-auto px-4 max-w-6xl space-y-10">
        {/* Header + PromptForge Studio Bridge */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-3">
            <p className="editorial-kicker">{t('promptsPage.kicker')}</p>
            <h1 className="type-h1">{t('promptsPage.title')}</h1>
            <p className="type-lead measure-lead text-[var(--muted-foreground)]">
              {t('promptsPage.subtitle')}
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-2.5">
            <Link
              href={localizePath('/portfolio/promptforge', locale)}
              className="ds-btn ds-btn--primary inline-flex items-center gap-2 min-h-11 px-4 rounded-xl [background:var(--btn-primary-gradient)] text-[var(--text-on-primary)] type-ui-label font-semibold shadow-md hover:opacity-95 transition-opacity"
            >
              <Icon name="auto_awesome" size="xs" />
              <span>{t('promptsPage.studioCta')}</span>
            </Link>
            <Link
              href={localizePath('/portfolio/prompt-as-ux', locale)}
              className="ds-btn ds-btn--secondary inline-flex items-center gap-2 min-h-11 px-4 rounded-xl surface-panel hover:border-[var(--primary)]/50 type-ui-label font-semibold transition-colors"
            >
              <span>{t('promptsPage.essayCta')}</span>
            </Link>
          </div>
        </div>

        {/* Category & Search Toolbar */}
        <div className="surface-panel rounded-2xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div
            role="group"
            aria-label={t('promptsPage.categories')}
            className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 no-scrollbar"
          >
            {CATEGORIES.map((cat) => (
              <Button
                key={cat}
                variant={selectedCategory === cat ? 'primary' : 'tertiary'}
                size="sm"
                aria-pressed={selectedCategory === cat}
                onClick={() => setSelectedCategory(cat)}
                className="rounded-xl shrink-0"
              >
                {cat === 'All' ? t('promptsPage.allCategories') : t(`promptsPage.categoryLabels.${cat}`)}
              </Button>
            ))}
          </div>

          <div className="w-full md:w-72 shrink-0">
            <Input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={searchPlaceholder}
              aria-label={searchPlaceholder}
            />
          </div>
        </div>

        {/* Interactive Blueprint Cards */}
        <div className="space-y-6">
          {filtered.map((bp) => {
            const resolved = resolveTemplate(bp);
            const isCopied = copiedId === bp.id;
            return (
              <article
                key={bp.id}
                id={bp.id}
                className="scroll-mt-28 surface-panel rounded-3xl max-sm:rounded-2xl p-6 sm:p-8 space-y-5 border-[var(--border-subtle)]"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    {/* One kicker; the model fit is plain supporting text, not mono. */}
                    <p className="editorial-kicker">{t(`promptsPage.categoryLabels.${bp.category}`)}</p>
                    <h2 className="type-h3">{bp.title}</h2>
                    <p className="type-body-sm measure-reading text-[var(--muted-foreground)]">
                      {bp.summary}
                    </p>
                    <p className="type-caption text-[var(--muted-foreground)]">{bp.modelFit}</p>
                  </div>

                  <Button
                    variant={isCopied ? 'primary' : 'secondary'}
                    size="sm"
                    onClick={() => handleCopy(bp)}
                    leftIcon={<Icon name={isCopied ? 'check' : 'content_copy'} size="xs" />}
                    className="rounded-xl shrink-0 self-start"
                  >
                    {isCopied ? t('promptsPage.copiedBtn') : t('promptsPage.copyBtn')}
                  </Button>
                </div>

                {/* Live Variable Slot Editor */}
                <div className="rounded-2xl surface-elevated p-4 space-y-3">
                  <div className="type-ui-label text-[var(--muted-foreground)]">
                    {t('promptsPage.customizeVars')}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" dir="ltr">
                    {bp.variables.map((v) => {
                      const stateKey = `${bp.id}:${v.key}`;
                      return (
                        <div key={v.key} className="space-y-1">
                          <label htmlFor={stateKey} className="block type-ui-data text-[var(--primary)]">
                            {`{{${v.key}}}`}
                          </label>
                          <Input
                            id={stateKey}
                            type="text"
                            value={varOverrides[stateKey] ?? v.defaultVal}
                            onChange={(e) =>
                              setVarOverrides((prev) => ({ ...prev, [stateKey]: e.target.value }))
                            }
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* The prompt: mono at interface size, wrapped at 72 characters. */}
                <pre
                  dir="ltr"
                  tabIndex={0}
                  className="rounded-2xl bg-[var(--surface-2)] border border-[var(--border-subtle)] p-4 sm:p-5 overflow-x-auto type-ui-body font-mono-tabular text-[var(--foreground)] whitespace-pre-wrap"
                >
                  <code className="block max-w-[72ch]">{resolved}</code>
                </pre>

                <p className="flex items-center gap-1.5 type-caption text-[var(--muted-foreground)]">
                  <Icon name="verified" size="xs" tone="primary" />
                  <span>
                    {t('promptsPage.artifact')}:{' '}
                    <strong className="text-[var(--foreground)]">{bp.expectedArtifact}</strong>
                  </span>
                </p>
              </article>
            );
          })}
        </div>
      </main>
    </div>
  );
}
