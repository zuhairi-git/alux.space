'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { useWorld } from '@/context/WorldContext';
import { WORLDS } from '@/worlds/registry';
import type { AppearancePreference } from '@/worlds/types';
import { useTranslations } from '@/hooks/useTranslations';
import { i18n, LOCALE_CONFIG, localizePath, type Locale } from '@/i18n';
import FocusTrap from '@/components/ui/FocusTrap';
import Mark from '@/components/ui/Mark';
import { projectPath, prototypes, publishedProjects } from '@/content/portfolio';
import { postCopy, posts } from '@/content/blog';
import { localize } from '@/content/schema';

interface CommandItem {
  id: string;
  group: 'prototypes' | 'portfolio' | 'writing' | 'navigation' | 'actions';
  title: string;
  subtitle?: string;
  /** A word or two at the end of the row. */
  note?: string;
  /** The world, appearance or language in use now. */
  current?: boolean;
  keywords: string;
  onSelect: () => void;
}

const APPEARANCES: AppearancePreference[] = ['system', 'light', 'dark'];

interface CommandMenuDialogProps {
  open: boolean;
  onClose: () => void;
}

/**
 * The menu itself, with everything it can find: projects, prototypes, posts,
 * pages, worlds and languages. Loaded by CommandMenu the first time it opens,
 * so pages do not carry the catalogue.
 */
export default function CommandMenuDialog({ open, onClose }: CommandMenuDialogProps) {
  const router = useRouter();
  const { locale, setLocale } = useLanguage();
  const { world, appearance, travelTo, setAppearance, openExplorer } = useWorld();
  const { t } = useTranslations(locale);

  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const closeMenu = useCallback(() => {
    onClose();
    setQuery('');
    setActiveIndex(0);
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      e.preventDefault();
      closeMenu();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, closeMenu]);

  useEffect(() => {
    if (open) {
      const id = window.setTimeout(() => inputRef.current?.focus(), 40);
      return () => window.clearTimeout(id);
    }
  }, [open]);

  const navigate = useCallback(
    (path: string, raw = false) => {
      closeMenu();
      router.push(raw ? path : localizePath(path, locale));
    },
    [closeMenu, locale, router]
  );

  const items = useMemo<CommandItem[]>(() => {
    const list: CommandItem[] = [
      // Live prototype apps, from the portfolio content
      ...prototypes.map(
        ({ project, prototype }): CommandItem => ({
          id: `proto-${prototype.id}`,
          group: 'prototypes',
          title: localize(project.title, locale),
          note: prototype.label,
          keywords: prototype.keywords.join(' '),
          onSelect: () => navigate(prototype.href, !prototype.localizedRoute),
        })
      ),

      // Case studies, from the portfolio content
      ...publishedProjects.map(
        (project): CommandItem => ({
          id: `cs-${project.slug}`,
          group: 'portfolio',
          title: localize(project.title, locale),
          subtitle: localize(project.summary, locale),
          note: t(`portfolioPage.tiers.${project.tier}.badge`),
          keywords: project.keywords.join(' '),
          onSelect: () => navigate(projectPath(project)),
        })
      ),

      // Articles, from the blog content
      ...posts.map((post): CommandItem => {
        const copy = postCopy(post, locale);
        return {
          id: `post-${post.slug}`,
          group: 'writing',
          title: copy.title,
          subtitle: copy.description,
          note: post.date.slice(0, 4),
          keywords: post.tags.join(' '),
          onSelect: () => navigate(`/blog/${post.slug}`),
        };
      }),

      // Core Pages
      {
        id: 'nav-home',
        group: 'navigation',
        title: t('nav.home'),
        keywords: 'home ali al-zuhairi helsinki overview',
        onSelect: () => navigate('/'),
      },
      {
        id: 'nav-portfolio',
        group: 'navigation',
        title: t('nav.portfolio'),
        subtitle: t('portfolioPage.description', { count: publishedProjects.length }),
        keywords: 'portfolio all projects work',
        onSelect: () => navigate('/portfolio'),
      },
      {
        id: 'nav-blog',
        group: 'navigation',
        title: t('nav.blog'),
        subtitle: t('blogPage.description'),
        keywords: 'blog essays articles writing reading',
        onSelect: () => navigate('/blog'),
      },
      {
        id: 'nav-audio',
        group: 'navigation',
        title: t('nav.audio'),
        keywords: 'audio podcast listening episodes',
        onSelect: () => navigate('/audio'),
      },
      {
        id: 'nav-prompts',
        group: 'navigation',
        title: t('nav.prompts'),
        subtitle: t('promptsPage.subtitle'),
        keywords: 'prompts ai lab templates system instructions',
        onSelect: () => navigate('/prompt'),
      },
      {
        id: 'nav-design',
        group: 'navigation',
        title: t('nav.designSystem'),
        keywords: 'design system tokens typography colors components',
        onSelect: () => navigate('/design', true),
      },
    ];

    // World Explorer, worlds and appearance
    list.push({
      id: 'world-explorer',
      group: 'actions',
      title: t('command.world.openExplorer'),
      subtitle: t('command.world.openExplorerSubtitle'),
      keywords: 'world explorer worlds theme switch universe dimension',
      onSelect: () => {
        closeMenu();
        // Once the focus is back where the search was opened from: closing the worlds returns there.
        requestAnimationFrame(() => openExplorer());
      },
    });
    for (const definition of WORLDS) {
      const name = t(definition.nameKey);
      list.push({
        id: `world-${definition.id}`,
        group: 'actions',
        title: t('command.world.travel', { world: name }),
        current: world === definition.id,
        subtitle: t(definition.taglineKey),
        keywords: `world theme ${definition.id} ${name} ${definition.id === 'nebula' ? 'cosmic colorful aurora' : ''}`,
        onSelect: () => {
          closeMenu();
          void travelTo(definition.id);
        },
      });
    }
    for (const mode of APPEARANCES) {
      list.push({
        id: `appearance-${mode}`,
        group: 'actions',
        title: t('command.world.appearanceTo', { mode: t(`appearance.${mode}`) }),
        current: appearance === mode,
        keywords: `theme mode appearance ${mode} light dark system`,
        onSelect: () => {
          setAppearance(mode);
          closeMenu();
        },
      });
    }

    // Locale switchers
    for (const code of i18n.locales as Locale[]) {
      const cfg = LOCALE_CONFIG[code];
      list.push({
        id: `lang-${code}`,
        group: 'actions',
        title: cfg.label,
        subtitle: cfg.englishLabel,
        current: locale === code,
        keywords: `language locale ${code} ${cfg.label} ${cfg.englishLabel} rtl`,
        onSelect: () => {
          setLocale(code);
          closeMenu();
        },
      });
    }

    return list;
  }, [appearance, closeMenu, locale, navigate, openExplorer, setAppearance, setLocale, t, travelTo, world]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle?.toLowerCase().includes(q) ||
        item.note?.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const grouped = useMemo(() => {
    const order: CommandItem['group'][] = ['prototypes', 'portfolio', 'writing', 'navigation', 'actions'];
    return order
      .map((group) => ({
        group,
        label: t(`command.sections.${group}`),
        entries: filtered.filter((i) => i.group === group),
      }))
      .filter((g) => g.entries.length > 0);
  }, [filtered, t]);

  const flatEntries = useMemo(() => grouped.flatMap((g) => g.entries), [grouped]);

  const activeId = open ? flatEntries[activeIndex]?.id : undefined;
  useEffect(() => {
    if (activeId) document.getElementById(`command-${activeId}`)?.scrollIntoView({ block: 'nearest' });
  }, [activeId]);

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (flatEntries.length ? (prev + 1) % flatEntries.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) =>
        flatEntries.length ? (prev - 1 + flatEntries.length) % flatEntries.length : 0
      );
    } else if (e.key === 'Enter' && flatEntries[activeIndex]) {
      e.preventDefault();
      flatEntries[activeIndex].onSelect();
    }
  };

  if (!open) return null;

  return (
    <div
      onClick={closeMenu}
      className="ds-backdrop fixed inset-0 z-50 flex items-start justify-center sm:px-6 sm:pt-[8vh]"
    >
      <FocusTrap active>
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t('nav.search')}
          onClick={(e) => e.stopPropagation()}
          className="surface-menu flex h-dvh w-screen flex-col overflow-hidden text-[var(--foreground)] sm:h-auto sm:max-h-[84dvh] sm:w-[min(46rem,calc(100vw-3rem))]"
        >
          <div className="flex shrink-0 items-center gap-x-4 px-5 sm:px-6">
            <input
              ref={inputRef}
              type="text"
              role="combobox"
              aria-label={t('command.placeholder')}
              aria-autocomplete="list"
              aria-expanded={flatEntries.length > 0}
              aria-controls="command-menu-results"
              aria-activedescendant={activeId ? `command-${activeId}` : undefined}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleInputKeyDown}
              placeholder={t('nav.search')}
              className="h-16 min-w-0 flex-1 text-ellipsis bg-transparent type-h3 placeholder:text-[var(--muted-foreground)] focus-visible:shadow-none! focus-visible:outline-none!"
            />
            <button
              type="button"
              onClick={closeMenu}
              className="inline-flex min-h-11 shrink-0 cursor-pointer items-center type-ui-label"
            >
              <span className="mark-sweep">{t('close')}</span>
            </button>
          </div>

          {grouped.length === 0 && (
            <p role="status" className="px-5 py-8 type-lead sm:px-6">
              {t('command.empty')}
            </p>
          )}
          <div
            id="command-menu-results"
            role="listbox"
            // Moved through from the input; not a tab stop of its own.
            tabIndex={-1}
            aria-label={t('nav.search')}
            className="min-h-0 flex-1 overflow-y-auto overscroll-contain empty:hidden"
          >
            {grouped.map((section) => (
              <div key={section.group} role="group" aria-labelledby={`command-group-${section.group}`} className="pb-4">
                <div
                  id={`command-group-${section.group}`}
                  className="px-5 pb-2 pt-3 type-ui-meta text-[var(--muted-foreground)] sm:px-6"
                >
                  {section.label}
                </div>
                {section.entries.map((entry) => {
                  const idx = flatEntries.indexOf(entry);
                  const selected = idx === activeIndex;
                  return (
                    <button
                      key={entry.id}
                      id={`command-${entry.id}`}
                      type="button"
                      role="option"
                      aria-selected={selected}
                      tabIndex={-1}
                      onPointerMove={(e) => e.pointerType === 'mouse' && setActiveIndex(idx)}
                      onClick={entry.onSelect}
                      className="mark-fill flex min-h-14 w-full cursor-pointer items-center justify-between gap-x-6 px-5 py-2 text-start transition-none rule-t sm:px-6"
                    >
                      <span className="min-w-0">
                        <span className="block type-ui-heading">
                          {entry.current && !selected ? <Mark>{entry.title}</Mark> : entry.title}
                        </span>
                        {entry.subtitle && (
                          <span className="block truncate type-ui-meta text-[var(--muted-foreground)]">
                            {entry.subtitle}
                          </span>
                        )}
                      </span>
                      {entry.note && (
                        <span className="shrink-0 type-ui-meta">{entry.note}</span>
                      )}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>

          <div className="hidden shrink-0 gap-x-6 px-6 py-3 type-ui-meta text-[var(--muted-foreground)] rule-t sm:flex">
            <span>
              <kbd className="font-[inherit]">↑↓</kbd> {t('command.hintNavigate')}
            </span>
            <span>
              <kbd className="font-[inherit]">↵</kbd> {t('command.hintSelect')}
            </span>
          </div>
        </div>
      </FocusTrap>
    </div>
  );
}
