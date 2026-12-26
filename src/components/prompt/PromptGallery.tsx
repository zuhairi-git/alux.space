'use client';

import React, { useEffect, useMemo, useState, type CSSProperties } from 'react';
import Navigation from '@/components/Navigation';
import ArrowLink from '@/components/ui/ArrowLink';
import LibraryTop, { LibraryTools } from '@/components/ui/LibraryTop';
import { useLanguage } from '@/context/LanguageContext';
import Opening from '@/design-system/space/Opening';
import { useTranslations } from '@/hooks/useTranslations';
import { localizePath } from '@/i18n';
import { PROMPT_CATEGORIES, prompts } from '@/content/prompts';
import PromptSheet from './PromptSheet';
import './prompt.css';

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
    <div className="min-h-screen">
      <Navigation />

      <main id="main-content" className="read-room prompt-room">
        <LibraryTop
          title={t('promptsPage.title')}
          lead={t('promptsPage.subtitle')}
          opening={
            <span className="lit-door" style={{ '--w': 520, '--h': 660 } as CSSProperties} aria-hidden="true">
              <Opening />
            </span>
          }
          standing={
            <LibraryTools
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
            />
          }
        >
          <ArrowLink href={localizePath('/portfolio/promptforge', locale)}>{t('promptsPage.studioCta')}</ArrowLink>
          <ArrowLink href={localizePath('/portfolio/prompt-as-ux', locale)}>{t('promptsPage.essayCta')}</ArrowLink>
        </LibraryTop>

        {filtered.length > 0 ? (
          <ul className="prompt-pile">
            {filtered.map((prompt) => (
              <li key={prompt.id}>
                <PromptSheet prompt={prompt} startsOpen={prompt === prompts[0]} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="prompt-pile type-lead">{t('promptsPage.empty')}</p>
        )}
      </main>
    </div>
  );
}
