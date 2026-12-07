'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { useTheme, type Theme } from '@/context/ThemeContext';
import { useTranslations } from '@/hooks/useTranslations';
import { i18n, LOCALE_CONFIG, localizePath, type Locale } from '@/i18n';
import Icon from '@/components/ui/Icon';
import FocusTrap from '@/components/ui/FocusTrap';

export const OPEN_COMMAND_MENU_EVENT = 'alux:open-command-menu';

export function triggerCommandMenu() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(OPEN_COMMAND_MENU_EVENT));
  }
}

interface CommandItem {
  id: string;
  group: 'prototypes' | 'portfolio' | 'navigation' | 'actions';
  title: string;
  subtitle: string;
  icon: string;
  badge?: string;
  keywords: string;
  onSelect: () => void;
}

export default function CommandMenu() {
  const router = useRouter();
  const { locale, setLocale } = useLanguage();
  const { theme, setTheme } = useTheme();
  const { t } = useTranslations(locale);

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const closeMenu = useCallback(() => {
    setOpen(false);
    setQuery('');
    setActiveIndex(0);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === 'Escape' && open) {
        e.preventDefault();
        closeMenu();
      }
    };
    const onCustomOpen = () => setOpen(true);

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener(OPEN_COMMAND_MENU_EVENT, onCustomOpen);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener(OPEN_COMMAND_MENU_EVENT, onCustomOpen);
    };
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
      // Live Prototype Apps
      {
        id: 'proto-workflow-portal',
        group: 'prototypes',
        title: 'Workflow Collaboration Portal',
        subtitle: 'Desktop Web Workspace · Copilot, KPIs, Workspaces & Audit Logs',
        icon: 'laptop_windows',
        badge: 'Desktop App',
        keywords: 'workflow admin portal desktop web collaboration copilot table',
        onSelect: () => navigate('/portfolio/workflow/admin'),
      },
      {
        id: 'proto-workflow-ios',
        group: 'prototypes',
        title: 'Workflow Platform — iOS 26',
        subtitle: 'Liquid Glass Mobile App · Alux Device Studio',
        icon: 'ios',
        badge: 'iOS 26',
        keywords: 'workflow ios iphone liquid glass mobile prototype',
        onSelect: () => navigate('/mobile/workflow/ios', true),
      },
      {
        id: 'proto-workflow-android',
        group: 'prototypes',
        title: 'Workflow Platform — Android 16',
        subtitle: 'Material 3 Expressive Mobile App · Alux Device Studio',
        icon: 'android',
        badge: 'Android 16',
        keywords: 'workflow android pixel material expressive mobile prototype',
        onSelect: () => navigate('/mobile/workflow/android', true),
      },
      {
        id: 'proto-market-ios',
        group: 'prototypes',
        title: 'AI Market Intelligence — iOS 26',
        subtitle: 'Financial Terminal, Scrubbable Charts & Cited Copilot',
        icon: 'candlestick_chart',
        badge: 'iOS 26',
        keywords: 'market intelligence finance stocks nvda ios mobile prototype',
        onSelect: () => navigate('/mobile/market-intelligence/ios', true),
      },
      {
        id: 'proto-market-android',
        group: 'prototypes',
        title: 'AI Market Intelligence — Android 16',
        subtitle: 'Material 3 Expressive Financial Research App',
        icon: 'insights',
        badge: 'Android 16',
        keywords: 'market intelligence finance stocks android mobile prototype',
        onSelect: () => navigate('/mobile/market-intelligence/android', true),
      },
      {
        id: 'proto-jobs-ios',
        group: 'prototypes',
        title: 'Career Coach & Job Seeker — iOS 26',
        subtitle: 'Explainable Match Scoring & Mock Interview Coach',
        icon: 'work_history',
        badge: 'iOS 26',
        keywords: 'job seeker career coach cv ios mobile prototype',
        onSelect: () => navigate('/mobile/jobseeking/ios', true),
      },
      {
        id: 'proto-jobs-android',
        group: 'prototypes',
        title: 'Career Coach & Job Seeker — Android 16',
        subtitle: 'Material 3 Expressive Local Job Discovery',
        icon: 'work',
        badge: 'Android 16',
        keywords: 'job seeker career coach android mobile prototype',
        onSelect: () => navigate('/mobile/jobseeking/android', true),
      },

      // Portfolio Case Studies
      {
        id: 'cs-workflow',
        group: 'portfolio',
        title: t('portfolio.cases.collaboration'),
        subtitle: 'Multi-platform AI workspace ecosystem (iOS, Android, Desktop)',
        icon: 'groups',
        badge: 'Flagship',
        keywords: 'workflow collaboration platform case study',
        onSelect: () => navigate('/portfolio/workflow'),
      },
      {
        id: 'cs-market',
        group: 'portfolio',
        title: t('portfolio.cases.marketIntelligence'),
        subtitle: 'Source-grounded financial AI research experience',
        icon: 'candlestick_chart',
        badge: 'Flagship',
        keywords: 'market intelligence financial enterprise case study',
        onSelect: () => navigate('/portfolio/market-intelligence'),
      },
      {
        id: 'cs-jobs',
        group: 'portfolio',
        title: t('portfolio.cases.jobseeking'),
        subtitle: 'Explainable job matching & conversational career coaching',
        icon: 'work_history',
        badge: 'Flagship',
        keywords: 'job seeking career coach case study',
        onSelect: () => navigate('/portfolio/jobseeking'),
      },
      {
        id: 'cs-healthcare',
        group: 'portfolio',
        title: t('portfolio.cases.healthcare'),
        subtitle: 'Backlog trade-off simulator, compliance governance & executive deck',
        icon: 'verified',
        badge: 'Strategy + Sim',
        keywords: 'healthcare prioritization buddy compliance simulator deck',
        onSelect: () => navigate('/portfolio/healthcare-prioritization'),
      },
      {
        id: 'cs-accessibility',
        group: 'portfolio',
        title: t('portfolio.cases.accessibility'),
        subtitle: 'WCAG 2.2 AA design system governance from the ground up',
        icon: 'accessibility_new',
        badge: 'Systems',
        keywords: 'inclusive accessibility wcag design system',
        onSelect: () => navigate('/portfolio/accessibility'),
      },
      {
        id: 'cs-game',
        group: 'portfolio',
        title: t('portfolio.cases.gameStrategy'),
        subtitle: 'Player retention telemetry, personas & launch strategy',
        icon: 'rocket_launch',
        badge: 'Strategy',
        keywords: 'game strategy retention telemetry',
        onSelect: () => navigate('/portfolio/game-strategy'),
      },
      {
        id: 'cs-promptforge',
        group: 'portfolio',
        title: t('portfolio.cases.promptforge'),
        subtitle: 'Interactive desktop Prompt-to-Tokenized-UI studio',
        icon: 'auto_awesome',
        badge: 'AI Lab',
        keywords: 'promptforge studio prompt ui generator',
        onSelect: () => navigate('/portfolio/promptforge'),
      },
      {
        id: 'cs-axiom',
        group: 'portfolio',
        title: t('portfolio.cases.axiom'),
        subtitle: 'AI-embedded design tokens & automated accessibility inspector',
        icon: 'token',
        badge: 'AI Systems',
        keywords: 'axiom ai design system tokens inspector',
        onSelect: () => navigate('/portfolio/axiom'),
      },
      {
        id: 'cs-delegate',
        group: 'portfolio',
        title: t('portfolio.cases.delegate'),
        subtitle: 'Human-in-the-loop autonomy & trust tiers for AI agents',
        icon: 'smart_toy',
        badge: 'AI UX',
        keywords: 'delegate agentic workflows autonomy trust',
        onSelect: () => navigate('/portfolio/delegate'),
      },
      {
        id: 'cs-intelligence',
        group: 'portfolio',
        title: t('portfolio.cases.intelligenceByDesign'),
        subtitle: 'Measuring real product adoption & latency-trust trade-offs in AI',
        icon: 'insights',
        badge: 'AI Telemetry',
        keywords: 'intelligence by design metrics adoption',
        onSelect: () => navigate('/portfolio/intelligence-by-design'),
      },
      {
        id: 'cs-prompt-ux',
        group: 'portfolio',
        title: t('portfolio.cases.promptAsUx'),
        subtitle: 'Conversational scaffolding, intent repair & structured prompts',
        icon: 'edit_document',
        badge: 'AI Essay',
        keywords: 'prompt as ux conversational ergonomics',
        onSelect: () => navigate('/portfolio/prompt-as-ux'),
      },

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
        subtitle: 'All 11 case studies & interactive product prototypes',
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

    // Theme switchers
    const themeOptions: { key: Theme; icon: string }[] = [
      { key: 'colorful', icon: 'auto_awesome' },
      { key: 'dark', icon: 'dark_mode' },
      { key: 'light', icon: 'light_mode' },
    ];
    for (const opt of themeOptions) {
      list.push({
        id: `theme-${opt.key}`,
        group: 'actions',
        title: `${t(`theme.${opt.key}`)}${theme === opt.key ? ' ✓' : ''}`,
        subtitle: `Switch site appearance to ${opt.key} mode`,
        icon: opt.icon,
        badge: 'Theme',
        keywords: `theme mode ${opt.key} light dark colorful cosmic`,
        onSelect: () => {
          setTheme(opt.key);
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
  }, [closeMenu, locale, navigate, setLocale, setTheme, t, theme]);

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
    const order: CommandItem['group'][] = ['prototypes', 'portfolio', 'navigation', 'actions'];
    return order
      .map((group) => ({
        group,
        label: t(`command.sections.${group}`),
        entries: filtered.filter((i) => i.group === group),
      }))
      .filter((g) => g.entries.length > 0);
  }, [filtered, t]);

  const flatEntries = useMemo(() => grouped.flatMap((g) => g.entries), [grouped]);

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
              <div className="max-h-[62vh] overflow-y-auto p-2">
                {grouped.length === 0 ? (
                  <div className="py-12 text-center text-sm text-[var(--muted-foreground)]">
                    {t('command.empty')}
                  </div>
                ) : (
                  grouped.map((section) => (
                    <div key={section.group} className="mb-3 last:mb-0">
                      <div className="px-3 py-1.5 type-ui-meta font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">
                        {section.label}
                      </div>
                      <div className="space-y-0.5">
                        {section.entries.map((entry) => {
                          const idx = flatEntries.findIndex((f) => f.id === entry.id);
                          const isSelected = idx === activeIndex;
                          return (
                            <button
                              key={entry.id}
                              type="button"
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
                  ))
                )}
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
