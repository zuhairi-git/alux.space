'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { useWorld } from '@/context/WorldContext';
import { WORLDS } from '@/worlds/registry';
import type { AppearancePreference } from '@/worlds/types';
import { useTranslations } from '@/hooks/useTranslations';
import { i18n, LOCALE_CONFIG, localizePath, type Locale } from '@/i18n';
import Icon from '@/components/ui/Icon';
import FocusTrap from '@/components/ui/FocusTrap';
import { projectPath, prototypes, publishedProjects } from '@/content/portfolio';
import { postCopy, posts } from '@/content/blog';
import { localize } from '@/content/schema';

interface CommandItem {
  id: string;
  group: 'prototypes' | 'portfolio' | 'writing' | 'navigation' | 'actions';
  title: string;
  subtitle: string;
  icon: string;
  badge?: string;
  keywords: string;
  onSelect: () => void;
}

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
          title: `${localize(project.title, locale)} — ${prototype.label}`,
          subtitle: prototype.summary,
          icon: prototype.icon,
          badge: prototype.label,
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
          icon: project.icon,
          badge: t(`portfolioPage.tiers.${project.tier}.badge`),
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
          icon: 'article',
          badge: post.date.slice(0, 4),
          keywords: post.tags.join(' '),
          onSelect: () => navigate(`/blog/${post.slug}`),
        };
      }),

      // Core Pages
      {
        id: 'nav-home',
        group: 'navigation',
        title: t('nav.home'),
        subtitle: 'Executive overview, flagship ecosystems & career trajectory',
        icon: 'home',
        keywords: 'home ali al-zuhairi helsinki overview',
        onSelect: () => navigate('/'),
      },
      {
        id: 'nav-portfolio',
        group: 'navigation',
        title: t('nav.portfolio'),
        subtitle: `All ${publishedProjects.length} case studies & interactive product prototypes`,
        icon: 'work',
        keywords: 'portfolio all projects work',
        onSelect: () => navigate('/portfolio'),
      },
      {
        id: 'nav-blog',
        group: 'navigation',
        title: t('nav.blog'),
        subtitle: t('blogPage.description'),
        icon: 'article',
        keywords: 'blog essays articles writing reading',
        onSelect: () => navigate('/blog'),
      },
      {
        id: 'nav-audio',
        group: 'navigation',
        title: t('nav.audio'),
        subtitle: 'Podcast episodes, narrations & chapters',
        icon: 'podcasts',
        keywords: 'audio podcast listening episodes',
        onSelect: () => navigate('/audio'),
      },
      {
        id: 'nav-prompts',
        group: 'navigation',
        title: t('nav.prompts'),
        subtitle: t('promptsPage.subtitle'),
        icon: 'smart_toy',
        keywords: 'prompts ai lab templates system instructions',
        onSelect: () => navigate('/prompt'),
      },
      {
        id: 'nav-design',
        group: 'navigation',
        title: t('nav.designSystem'),
        subtitle: 'Alux Foundations 2.0 — Live tokens, contrast & component studio',
        icon: 'palette',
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
      icon: 'travel_explore',
      badge: t('worlds.label'),
      keywords: 'world explorer worlds theme switch universe dimension',
      onSelect: () => {
        closeMenu();
        openExplorer(null);
      },
    });
    for (const definition of WORLDS) {
      const name = t(definition.nameKey);
      list.push({
        id: `world-${definition.id}`,
        group: 'actions',
        title: `${t('command.world.travel', { world: name })}${world === definition.id ? ' ✓' : ''}`,
        subtitle: t(definition.taglineKey),
        icon: definition.icon,
        badge: t('worlds.label'),
        keywords: `world theme ${definition.id} ${name} ${definition.id === 'nebula' ? 'cosmic colorful aurora' : ''}`,
        onSelect: () => {
          closeMenu();
          void travelTo(definition.id);
        },
      });
    }
    const appearanceOptions: { key: AppearancePreference; icon: string }[] = [
      { key: 'system', icon: 'contrast' },
      { key: 'light', icon: 'light_mode' },
      { key: 'dark', icon: 'dark_mode' },
    ];
    for (const opt of appearanceOptions) {
      list.push({
        id: `appearance-${opt.key}`,
        group: 'actions',
        title: `${t('command.world.appearanceTo', { mode: t(`appearance.${opt.key}`) })}${appearance === opt.key ? ' ✓' : ''}`,
        subtitle: t('appearance.label'),
        icon: opt.icon,
        badge: t('appearance.label'),
        keywords: `theme mode appearance ${opt.key} light dark system`,
        onSelect: () => {
          setAppearance(opt.key);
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
        title: `${cfg.label} (${cfg.englishLabel})${locale === code ? ' ✓' : ''}`,
        subtitle: cfg.dir === 'rtl' ? 'Right-to-Left (RTL) interface' : 'Left-to-Right (LTR) interface',
        icon: 'travel_explore',
        badge: code.toUpperCase(),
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
        item.subtitle.toLowerCase().includes(q) ||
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

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="command-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={closeMenu}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-start justify-center pt-[10vh] px-4"
        >
          <FocusTrap active={open}>
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={t('nav.search')}
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl surface-floating rounded-2xl overflow-hidden shadow-2xl border border-[var(--border-strong)]"
            >
              {/* Search Bar */}
              <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border-subtle)]">
                <Icon name="search" size="md" tone="primary" />
                <input
                  ref={inputRef}
                  type="text"
                  role="combobox"
                  aria-label={t('nav.search')}
                  aria-autocomplete="list"
                  aria-expanded={flatEntries.length > 0}
                  aria-controls="command-menu-results"
                  aria-activedescendant={activeId ? `command-${activeId}` : undefined}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={handleInputKeyDown}
                  placeholder={t('command.placeholder')}
                  className="w-full bg-transparent text-sm sm:text-base text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={closeMenu}
                  className="font-mono-tabular type-ui-meta px-2 py-1 rounded-md border border-[var(--border-subtle)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer"
                >
                  {t('command.hintClose')}
                </button>
              </div>

              {/* Results */}
              {grouped.length === 0 && (
                <p role="status" className="px-4 py-12 text-center text-sm text-[var(--muted-foreground)]">
                  {t('command.empty')}
                </p>
              )}
              <div
                id="command-menu-results"
                role="listbox"
                aria-label={t('nav.search')}
                className="max-h-[62vh] overflow-y-auto p-2 empty:hidden"
              >
                {grouped.map((section) => (
                    <div
                      key={section.group}
                      role="group"
                      aria-labelledby={`command-group-${section.group}`}
                      className="mb-3 last:mb-0"
                    >
                      <div id={`command-group-${section.group}`} className="px-3 py-1.5 type-ui-meta font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">
                        {section.label}
                      </div>
                      <div className="space-y-0.5">
                        {section.entries.map((entry) => {
                          const idx = flatEntries.findIndex((f) => f.id === entry.id);
                          const isSelected = idx === activeIndex;
                          return (
                            <button
                              key={entry.id}
                              id={`command-${entry.id}`}
                              type="button"
                              role="option"
                              aria-selected={isSelected}
                              tabIndex={-1}
                              onMouseEnter={() => setActiveIndex(idx)}
                              onClick={entry.onSelect}
                              className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-start transition-colors cursor-pointer ${
                                isSelected
                                  ? 'bg-[var(--primary)]/14 text-[var(--foreground)]'
                                  : 'text-[var(--foreground)]/85 hover:bg-[var(--foreground)]/5'
                              }`}
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <span
                                  className={`h-9 w-9 rounded-xl flex items-center justify-center shrink-0 border ${
                                    isSelected
                                      ? 'bg-[var(--primary)] text-[var(--text-on-primary)] border-[var(--primary)]'
                                      : 'bg-[var(--surface-2)] text-[var(--primary)] border-[var(--border-subtle)]'
                                  }`}
                                >
                                  <Icon name={entry.icon} size="sm" />
                                </span>
                                <div className="min-w-0">
                                  <div className="text-sm font-semibold truncate">{entry.title}</div>
                                  <div className="text-xs text-[var(--muted-foreground)] truncate">
                                    {entry.subtitle}
                                  </div>
                                </div>
                              </div>
                              {entry.badge && (
                                <span className="font-mono-tabular type-ui-meta px-2 py-0.5 rounded-md bg-[var(--surface-2)] border border-[var(--border-subtle)] text-[var(--muted-foreground)] shrink-0">
                                  {entry.badge}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
              </div>

              {/* Footer Hints */}
              <div className="px-4 py-2.5 border-t border-[var(--border-subtle)] bg-[var(--surface-2)]/60 flex items-center justify-between type-ui-meta text-[var(--muted-foreground)]">
                <div className="flex items-center gap-4">
                  <span className="inline-flex items-center gap-1.5">
                    <kbd className="font-mono-tabular px-1.5 py-0.5 rounded bg-[var(--surface-1)] border border-[var(--border-subtle)]">↑↓</kbd>
                    {t('command.hintNavigate')}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <kbd className="font-mono-tabular px-1.5 py-0.5 rounded bg-[var(--surface-1)] border border-[var(--border-subtle)]">↵</kbd>
                    {t('command.hintSelect')}
                  </span>
                </div>
                <span className="font-mono-tabular">alux.space · Cmd/Ctrl + K</span>
              </div>
            </motion.div>
          </FocusTrap>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
