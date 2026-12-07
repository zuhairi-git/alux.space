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
        bp.category.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, selectedCategory]);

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

  const ui = {
    kicker:
      locale === 'fi'
        ? 'AI UX & KEHOTEARKKITEHTUURI'
        : locale === 'ar'
        ? 'مختبر هندسة الأوامر وتجربة الذكاء الاصطناعي'
        : 'AI UX & PROMPT ARCHITECTURE LAB',
    copyBtn: locale === 'fi' ? 'Kopioi kehote' : locale === 'ar' ? 'نسخ الأمر المهيكل' : 'Copy Prompt',
    copiedBtn: locale === 'fi' ? 'Kopioitu!' : locale === 'ar' ? 'تم النسخ!' : 'Copied!',
    customizeVars:
      locale === 'fi'
        ? 'Muokkaa muuttujia livenä:'
        : locale === 'ar'
        ? 'خصّص المتغيرات مباشرة:'
        : 'Customize variables live:',
    studioCta:
      locale === 'fi'
        ? 'Avaa PromptForge Desktop Studio'
        : locale === 'ar'
        ? 'افتح استوديو PromptForge التفاعلي'
        : 'Open PromptForge Desktop Studio',
    essayCta:
      locale === 'fi'
        ? 'Lue: Prompt as UX -tutkimus'
        : locale === 'ar'
        ? 'اقرأ دراسة: الأوامر كتجربة مستخدم'
        : 'Read: Prompt as UX Case Study',
    searchPlaceholder:
      locale === 'fi'
        ? 'Hae kehotemalleja...'
        : locale === 'ar'
        ? 'ابحث في قوالب الأوامر...'
        : 'Search prompt blueprints...',
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />

      <main className="pt-28 md:pt-36 pb-24 container mx-auto px-4 max-w-6xl space-y-10">
        {/* Header + PromptForge Studio Bridge */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-3">
            <p className="editorial-kicker">{ui.kicker}</p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.1]">
              {t('promptsPage.title')}
            </h1>
            <p className="text-base sm:text-lg text-[var(--muted-foreground)] leading-relaxed">
              {t('promptsPage.subtitle')}
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-2.5">
            <Link
              href={localizePath('/portfolio/promptforge', locale)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl [background:var(--btn-primary-gradient)] text-[var(--text-on-primary)] text-xs sm:text-sm font-semibold shadow-md hover:opacity-95 transition-opacity"
            >
              <Icon name="auto_awesome" size="xs" />
              <span>{ui.studioCta}</span>
            </Link>
            <Link
              href={localizePath('/portfolio/prompt-as-ux', locale)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl surface-panel hover:border-[var(--primary)]/50 text-xs sm:text-sm font-semibold transition-colors"
            >
              <span>{ui.essayCta}</span>
            </Link>
          </div>
        </div>

        {/* Category & Search Toolbar */}
        <div className="surface-panel rounded-2xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 no-scrollbar">
            {CATEGORIES.map((cat) => (
              <Button
                key={cat}
                variant={selectedCategory === cat ? 'primary' : 'tertiary'}
                size="sm"
                onClick={() => setSelectedCategory(cat)}
                className="rounded-xl shrink-0"
              >
                {cat}
              </Button>
            ))}
          </div>

          <div className="w-full md:w-72 shrink-0">
            <Input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={ui.searchPlaceholder}
              aria-label={ui.searchPlaceholder}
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
                className="surface-panel rounded-3xl p-6 sm:p-8 space-y-5 border-[var(--border-subtle)] hover:border-[var(--primary)]/40 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="space-y-1.5 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="editorial-kicker px-2.5 py-1 rounded-md bg-[var(--primary)]/12">
                        {bp.category}
                      </span>
                      <span className="font-mono-tabular text-xs text-[var(--muted-foreground)]">
                        {bp.modelFit}
                      </span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-bold tracking-tight">{bp.title}</h2>
                    <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">
                      {bp.summary}
                    </p>
                  </div>

                  <Button
                    variant={isCopied ? 'primary' : 'secondary'}
                    size="sm"
                    onClick={() => handleCopy(bp)}
                    leftIcon={<Icon name={isCopied ? 'check' : 'content_copy'} size="xs" />}
                    className="rounded-xl shrink-0 self-start"
                  >
                    {isCopied ? ui.copiedBtn : ui.copyBtn}
                  </Button>
                </div>

                {/* Live Variable Slot Editor */}
                <div className="rounded-2xl surface-elevated p-4 space-y-3" dir="ltr">
                  <div className="text-xs font-semibold text-[var(--muted-foreground)]">
                    {ui.customizeVars}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {bp.variables.map((v) => {
                      const stateKey = `${bp.id}:${v.key}`;
                      return (
                        <div key={v.key} className="space-y-1">
                          <label
                            htmlFor={stateKey}
                            className="block font-mono-tabular type-micro text-[var(--primary)]"
                          >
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

                {/* Rendered Prompt Code Block */}
                <pre
                  dir="ltr"
                  className="rounded-2xl bg-[var(--surface-2)] border border-[var(--border-subtle)] p-4 sm:p-5 overflow-x-auto text-xs sm:text-sm font-mono-tabular leading-relaxed text-[var(--foreground)]/90 whitespace-pre-wrap"
                >
                  {resolved}
                </pre>

                <div className="flex items-center justify-between text-xs text-[var(--muted-foreground)] pt-1">
                  <span className="inline-flex items-center gap-1.5">
                    <Icon name="verified" size="xs" tone="primary" />
                    <span>Output Artifact: <strong className="text-[var(--foreground)]">{bp.expectedArtifact}</strong></span>
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </main>
    </div>
  );
}
