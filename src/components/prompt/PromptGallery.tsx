'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import LibraryTop from '@/components/ui/LibraryTop';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslations } from '@/hooks/useTranslations';
import { localizePath } from '@/i18n';
import { PROMPT_CATEGORIES, prompts } from '@/content/prompts';
import PromptRow from './PromptRow';

const ALL = 'all';

/** Opens the prompt the address points at (`/prompt#rice-compliance-matrix`). */
function useOpenFromAddress() {
  useEffect(() => {
    const open = () => {
      const row = document.getElementById(window.location.hash.slice(1));
      if (!(row instanceof HTMLDetailsElement)) return;
      row.open = true;
      row.scrollIntoView({ behavior: 'instant' });
    };
    open();
    window.addEventListener('hashchange', open);
    return () => window.removeEventListener('hashchange', open);
  }, []);
}

export default function PromptGallery() {
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const [category, setCategory] = useState<string>(ALL);
  const [searchQuery, setSearchQuery] = useState('');
  useOpenFromAddress();

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return prompts.filter((prompt) => {
      if (category !== ALL && prompt.category !== category) return false;
      return [prompt.title, prompt.summary, prompt.category, t(`promptsPage.categoryLabels.${prompt.category}`)].some(
        (text) => text.toLowerCase().includes(q)
      );
    });
  }, [category, searchQuery, t]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />

      <main id="main-content" className="pb-[var(--section-gap)]">
        <LibraryTop
          title={t('promptsPage.title')}
          lead={t('promptsPage.subtitle')}
          filter={{
            label: t('promptsPage.categories'),
            value: category,
            onChange: setCategory,
            options: [
              { value: ALL, label: `${t('promptsPage.allCategories')} ${prompts.length}` },
              ...PROMPT_CATEGORIES.map((name) => ({ value: name, label: t(`promptsPage.categoryLabels.${name}`) })),
            ],
          }}
          search={{ placeholder: t('promptsPage.searchPlaceholder'), value: searchQuery, onChange: setSearchQuery }}
        >
          <div className="flex flex-col items-start gap-1 type-lead">
            <Link href={localizePath('/portfolio/promptforge', locale)} className="link py-1.5">
              {t('promptsPage.studioCta')}
            </Link>
            <Link href={localizePath('/portfolio/prompt-as-ux', locale)} className="link py-1.5">
              {t('promptsPage.essayCta')}
            </Link>
          </div>
        </LibraryTop>

        {filtered.length > 0 ? (
          <ul className="index ruled-list rule-b">
            {filtered.map((prompt) => (
              <li key={prompt.id}>
                <PromptRow prompt={prompt} startsOpen={prompt === prompts[0]} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="rule-t-strong rule-b px-page py-7 type-lead">{t('promptsPage.empty')}</p>
        )}
      </main>
    </div>
  );
}
