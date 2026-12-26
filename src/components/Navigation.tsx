'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import ThemeSwitch from './ThemeSwitch';
import WorldMenuRow from './worlds/WorldMenuRow';
import LanguageSwitcher from './LanguageSwitcher';
import { useLanguage } from '@/context/LanguageContext';
import { useWorld } from '@/context/WorldContext';
import { useTranslations } from '@/hooks/useTranslations';
import { i18n } from '@/i18n';
import { useAnalyticsTracking } from '../../seo/AnalyticsProvider';
import { BrandLogo, Button, Icon } from '@/design-system';
import { triggerCommandMenu } from '@/components/ui/command-menu-event';
import SearchTrigger from '@/components/ui/SearchTrigger';

interface WorkGroupItem {
  href: string;
  labelKey: string;
  icon: string;
  badge?: string;
}

const FLAGSHIP_ECOSYSTEMS: WorkGroupItem[] = [
  { href: '/portfolio/workflow', labelKey: 'portfolio.cases.collaboration', icon: 'groups', badge: 'iOS · Android · Web' },
  { href: '/portfolio/market-intelligence', labelKey: 'portfolio.cases.marketIntelligence', icon: 'candlestick_chart', badge: 'iOS · Android' },
  { href: '/portfolio/jobseeking', labelKey: 'portfolio.cases.jobseeking', icon: 'work_history', badge: 'iOS · Android' },
];

const STRATEGY_SYSTEMS: WorkGroupItem[] = [
  { href: '/portfolio/healthcare-prioritization', labelKey: 'portfolio.cases.healthcare', icon: 'verified', badge: 'Simulator' },
  { href: '/portfolio/accessibility', labelKey: 'portfolio.cases.accessibility', icon: 'accessibility_new', badge: 'WCAG 2.2' },
  { href: '/portfolio/game-strategy', labelKey: 'portfolio.cases.gameStrategy', icon: 'rocket_launch', badge: 'Strategy' },
];

const AI_UX_SERIES: WorkGroupItem[] = [
  { href: '/portfolio/promptforge', labelKey: 'portfolio.cases.promptforge', icon: 'auto_awesome', badge: 'Studio' },
  { href: '/portfolio/axiom', labelKey: 'portfolio.cases.axiom', icon: 'token', badge: 'Inspector' },
  { href: '/portfolio/delegate', labelKey: 'portfolio.cases.delegate', icon: 'smart_toy' },
  { href: '/portfolio/intelligence-by-design', labelKey: 'portfolio.cases.intelligenceByDesign', icon: 'insights' },
  { href: '/portfolio/prompt-as-ux', labelKey: 'portfolio.cases.promptAsUx', icon: 'edit_document' },
];

const GAMES: WorkGroupItem[] = [
  { href: '/portfolio/cue-masters', labelKey: 'portfolio.cases.cueMasters', icon: 'pool-8-ball', badge: 'Sports' },
  { href: '/portfolio/drone-drift', labelKey: 'portfolio.cases.droneDrift', icon: 'rocket_launch', badge: 'Arcade' },
  { href: '/portfolio/flappy-paper', labelKey: 'portfolio.cases.flappyPaper', icon: 'send', badge: 'Arcade' },
  { href: '/portfolio/hollow-county', labelKey: 'portfolio.cases.hollowCounty', icon: 'house-night', badge: '3D' },
  { href: '/portfolio/horizon-racer', labelKey: 'portfolio.cases.horizonRacer', icon: 'flag-checkered', badge: 'Racing' },
  { href: '/portfolio/mug-squads', labelKey: 'portfolio.cases.mugSquads', icon: 'local_cafe', badge: 'RPG' },
  { href: '/portfolio/quanto', labelKey: 'portfolio.cases.quanto', icon: 'rule', badge: 'Learning' },
  { href: '/portfolio/sugar-break', labelKey: 'portfolio.cases.sugarBreak', icon: 'candy', badge: 'Casual' },
  { href: '/portfolio/unhoard', labelKey: 'portfolio.cases.unhoard', icon: 'treasure-chest', badge: 'Puzzle' },
  { href: '/portfolio/warverse', labelKey: 'portfolio.cases.warverse', icon: 'jet-fighter', badge: 'Strategy' },
];

const PRIMARY_LINKS = [
  { href: '/', labelKey: 'nav.home', icon: 'home' },
  { href: '/portfolio', labelKey: 'nav.portfolio', icon: 'work', hasMega: true },
  { href: '/blog', labelKey: 'nav.blog', icon: 'article' },
  { href: '/audio', labelKey: 'nav.audio', icon: 'podcasts' },
  { href: '/prompt', labelKey: 'nav.prompts', icon: 'smart_toy' },
];

export default function Navigation() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [workMenuOpen, setWorkMenuOpen] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const workMenuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const { openExplorer } = useWorld();

  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const { trackEvent } = useAnalyticsTracking();
  const pathname = usePathname() || '/';

  useMotionValueEvent(scrollY, 'change', (latest) => {
    if (latest > lastScrollY && latest > 160 && !workMenuOpen) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    setLastScrollY(latest);
  });

  useEffect(() => {
    setWorkMenuOpen(false);
    setMobileDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!workMenuOpen) return;
    const onOutside = (e: MouseEvent) => {
      if (workMenuRef.current && !workMenuRef.current.contains(e.target as Node)) {
        setWorkMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, [workMenuOpen]);

  const localizedHref = (path: string) => {
    if (path === '/design') return '/design';
    if (path.startsWith('/') && i18n.locales.some((loc) => path === `/${loc}` || path.startsWith(`/${loc}/`))) {
      return path;
    }
    if (path.startsWith('#') || path.startsWith('/#')) {
      return path.startsWith('/#') ? `/${locale}${path}` : `/${locale}/${path}`;
    }
    return path === '/' ? `/${locale}` : `/${locale}${path}`;
  };

  const isActivePath = (href: string) => {
    const target = localizedHref(href).replace(/\/$/, '') || '/';
    const cleanCurrent = pathname.split('#')[0].replace(/\/$/, '') || '/';
    if (href === '/') {
      return cleanCurrent === `/${locale}` || cleanCurrent === '/';
    }
    return cleanCurrent === target || cleanCurrent.startsWith(`${target}/`);
  };

  // The menu entry for the page you are on: tinted and outlined, label in the primary colour.
  const CURRENT_ITEM = 'bg-[var(--primary)]/12 ring-1 ring-inset ring-[var(--primary)]/30';
  const CURRENT_LABEL = 'text-[var(--primary)]';

  return (
    <>
      {/* Desktop Adaptive Editorial Capsule Header. From lg: the links,
          world switch and language switch do not fit a tablet width. */}
      <motion.header
        initial={false}
        animate={{ y: hidden ? -96 : 0, opacity: hidden ? 0 : 1 }}
        transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
        className="hidden lg:block fixed top-4 inset-x-0 z-40 px-4 pointer-events-none"
      >
        <div
          ref={workMenuRef}
          className="mx-auto max-w-6xl pointer-events-auto relative"
        >
          <nav
            aria-label="Main navigation"
            className="surface-floating rounded-2xl px-3.5 py-2 flex items-center justify-between gap-3"
          >
            {/* Brand Identity */}
            <Link
              href={localizedHref('/')}
              onClick={() => trackEvent('nav_brand_click', 'navigation', 'home')}
              className="inline-flex items-center gap-2.5 ps-1 pe-2 py-1 rounded-xl hover:bg-[var(--foreground)]/5 transition-colors"
            >
              <BrandLogo size="sm" tone="primary" label="none" />
              <span className="font-semibold type-ui-body tracking-tight text-[var(--foreground)]">
                Ali Al-Zuhairi
              </span>
            </Link>

            {/* Primary Navigation Links */}
            <div className="flex items-center gap-1">
              {PRIMARY_LINKS.map((item) => {
                const active = isActivePath(item.href);

                if (item.hasMega) {
                  return (
                    <div
                      key={item.href}
                      onMouseEnter={() => setWorkMenuOpen(true)}
                      className="relative"
                    >
                      <Link
                        href={localizedHref(item.href)}
                        onClick={() => setWorkMenuOpen(false)}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl type-ui-body font-medium transition-colors ${
                          active
                            ? 'bg-[var(--primary)]/14 text-[var(--primary)]'
                            : 'text-[var(--foreground)]/75 hover:text-[var(--foreground)] hover:bg-[var(--foreground)]/5'
                        }`}
                      >
                        <span>{t(item.labelKey)}</span>
                        <Icon
                          name="expand_more"
                          size="xs"
                          className={`transition-transform duration-200 ${workMenuOpen ? 'rotate-180' : ''}`}
                        />
                      </Link>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={localizedHref(item.href)}
                    onClick={() => trackEvent('nav_click', 'navigation', item.href)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl type-ui-body font-medium transition-colors ${
                      active
                        ? 'bg-[var(--primary)]/14 text-[var(--primary)]'
                        : 'text-[var(--foreground)]/75 hover:text-[var(--foreground)] hover:bg-[var(--foreground)]/5'
                    }`}
                  >
                    <span>{t(item.labelKey)}</span>
                  </Link>
                );
              })}
            </div>

            {/* Omnibar Trigger + Appearance + Locale */}
            <div className="flex items-center gap-2">
              <SearchTrigger label={t('nav.search')} labelClassName="max-lg:sr-only" />
              <div className="h-5 w-px bg-[var(--border-subtle)]" />
              <ThemeSwitch />
              <LanguageSwitcher />
            </div>
          </nav>

          {/* Structured Portfolio Mega-Popover */}
          <AnimatePresence>
            {workMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.99 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                onMouseLeave={() => setWorkMenuOpen(false)}
                className="mt-2 surface-menu rounded-2xl p-5 shadow-2xl"
              >
                <div className="grid grid-cols-12 gap-5">
                  {/* Column 1: Flagship Product Ecosystems */}
                  <div className="col-span-5 pe-3 border-e border-[var(--border-subtle)]">
                    <div className="flex items-center justify-between mb-3">
                      <span className="editorial-kicker">{t('nav.liveApps')}</span>
                      <Link
                        href={localizedHref('/portfolio')}
                        className="type-ui-meta font-medium text-[var(--primary)] hover:underline inline-flex items-center gap-1"
                      >
                        <span>{t('portfolio.overview')}</span>
                        <Icon name="arrow_forward" size="xs" className="rtl-mirror" />
                      </Link>
                    </div>
                    <div className="space-y-1.5">
                      {FLAGSHIP_ECOSYSTEMS.map((entry) => {
                        const current = isActivePath(entry.href);
                        return (
                        <Link
                          key={entry.href}
                          href={localizedHref(entry.href)}
                          aria-current={current ? 'page' : undefined}
                          className={`flex items-center justify-between gap-3 p-2.5 rounded-xl hover:bg-[var(--primary)]/10 transition-colors group ${current ? CURRENT_ITEM : ''}`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="h-9 w-9 rounded-xl bg-[var(--primary)]/12 text-[var(--primary)] flex items-center justify-center shrink-0">
                              <Icon name={entry.icon} size="sm" />
                            </span>
                            <span className={`type-ui-body font-semibold group-hover:text-[var(--primary)] truncate ${current ? CURRENT_LABEL : 'text-[var(--foreground)]'}`}>
                              {t(entry.labelKey)}
                            </span>
                          </div>
                          {entry.badge && (
                            <span className="type-ui-meta px-2 py-0.5 rounded-md bg-[var(--surface-2)] border border-[var(--border-subtle)] text-[var(--muted-foreground)] shrink-0">
                              {entry.badge}
                            </span>
                          )}
                        </Link>
                        );
                      })}
                    </div>
                  </div>

                  {/* Column 2: Strategy & Systems */}
                  <div className="col-span-4 pe-3 border-e border-[var(--border-subtle)]">
                    <div className="mb-3">
                      <span className="editorial-kicker">{t('nav.strategyCases')}</span>
                    </div>
                    <div className="space-y-1.5">
                      {STRATEGY_SYSTEMS.map((entry) => {
                        const current = isActivePath(entry.href);
                        return (
                        <Link
                          key={entry.href}
                          href={localizedHref(entry.href)}
                          aria-current={current ? 'page' : undefined}
                          className={`flex items-center justify-between gap-2 p-2.5 rounded-xl hover:bg-[var(--foreground)]/5 transition-colors group ${current ? CURRENT_ITEM : ''}`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <Icon name={entry.icon} size="sm" tone="primary" />
                            <span className={`type-ui-body font-medium group-hover:text-[var(--primary)] truncate ${current ? CURRENT_LABEL : 'text-[var(--foreground)]/90'}`}>
                              {t(entry.labelKey)}
                            </span>
                          </div>
                          {entry.badge && (
                            <span className="type-ui-meta text-[var(--muted-foreground)] shrink-0">
                              {entry.badge}
                            </span>
                          )}
                        </Link>
                        );
                      })}
                      <Link
                        href="/design"
                        aria-current={isActivePath('/design') ? 'page' : undefined}
                        className={`flex items-center justify-between gap-2 p-2.5 rounded-xl bg-[var(--surface-2)]/70 hover:bg-[var(--primary)]/12 border border-[var(--border-subtle)] transition-colors mt-2 ${isActivePath('/design') ? CURRENT_ITEM : ''}`}
                      >
                        <div className="flex items-center gap-2.5">
                          <Icon name="palette" size="sm" tone="primary" />
                          <span className="type-ui-meta font-semibold text-[var(--foreground)]">
                            {t('nav.designSystem')}
                          </span>
                        </div>
                        <Icon name="arrow_forward" size="xs" tone="primary" className="rtl-mirror" />
                      </Link>
                    </div>
                  </div>

                  {/* Column 3: AI-Native UX Series */}
                  <div className="col-span-3">
                    <div className="mb-3">
                      <span className="editorial-kicker">{t('nav.aiSeries')}</span>
                    </div>
                    <div className="space-y-1">
                      {AI_UX_SERIES.map((entry) => {
                        const current = isActivePath(entry.href);
                        return (
                        <Link
                          key={entry.href}
                          href={localizedHref(entry.href)}
                          aria-current={current ? 'page' : undefined}
                          className={`flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg hover:bg-[var(--foreground)]/5 transition-colors group ${current ? CURRENT_ITEM : ''}`}
                        >
                          <span className={`type-ui-meta font-medium group-hover:text-[var(--primary)] truncate ${current ? CURRENT_LABEL : 'text-[var(--foreground)]/85'}`}>
                            {t(entry.labelKey)}
                          </span>
                          {entry.badge && (
                            <span className="type-ui-meta px-1.5 py-0.5 rounded bg-[var(--primary)]/12 text-[var(--primary)] shrink-0">
                              {entry.badge}
                            </span>
                          )}
                        </Link>
                        );
                      })}
                    </div>
                  </div>

                  {/* Row: Games, a full-width shelf of their own */}
                  <div className="col-span-12 pt-4 border-t border-[var(--border-subtle)]">
                    <div className="mb-2">
                      <span className="editorial-kicker">{t('nav.games')}</span>
                    </div>
                    <div className="grid grid-cols-5 gap-1">
                      {GAMES.map((entry) => {
                        const current = isActivePath(entry.href);
                        return (
                        <Link
                          key={entry.href}
                          href={localizedHref(entry.href)}
                          aria-current={current ? 'page' : undefined}
                          className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg hover:bg-[var(--foreground)]/5 transition-colors group min-w-0 ${current ? CURRENT_ITEM : ''}`}
                        >
                          <Icon name={entry.icon} size="sm" tone="primary" />
                          <span className="min-w-0">
                            <span className={`block type-ui-meta font-medium group-hover:text-[var(--primary)] truncate ${current ? CURRENT_LABEL : 'text-[var(--foreground)]/85'}`}>
                              {t(entry.labelKey)}
                            </span>
                            {entry.badge && (
                              <span className="block type-ui-meta text-[var(--muted-foreground)] truncate">
                                {entry.badge}
                              </span>
                            )}
                          </span>
                        </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.header>

      {/* Mobile Bottom Dock + Sheet */}
      <div className="lg:hidden">
        <AnimatePresence>
          {mobileDrawerOpen && (
            <motion.div
              key="mobile-nav-sheet"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileDrawerOpen(false)}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end"
            >
              <motion.div
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ type: 'spring', stiffness: 360, damping: 34 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-2xl mx-auto max-h-[82dvh] overflow-y-auto surface-menu rounded-t-3xl p-5 pb-8"
              >
                <div className="w-10 h-1 rounded-full bg-[var(--foreground)]/20 mx-auto mb-5" />
                <div className="flex items-center justify-between gap-3 mb-5 pb-4 border-b border-[var(--border-subtle)]">
                  <div className="flex items-center gap-2.5">
                    <BrandLogo size="sm" tone="primary" label="none" />
                    <span className="font-semibold type-ui-body">Ali Al-Zuhairi</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ThemeSwitch showWorld={false} />
                    <LanguageSwitcher />
                  </div>
                </div>

                {/* The menu closes first, so the new world is what you see
                    after choosing; focus then returns to the menu button. */}
                <div className="mb-3">
                  <WorldMenuRow
                    onOpen={() => {
                      setMobileDrawerOpen(false);
                      openExplorer(menuButtonRef.current);
                    }}
                  />
                </div>

                <div className="mb-4">
                  <Button
                    variant="secondary"
                    size="md"
                    onClick={() => {
                      setMobileDrawerOpen(false);
                      triggerCommandMenu();
                    }}
                    leftIcon={<Icon name="search" size="sm" />}
                    className="w-full justify-start rounded-xl"
                  >
                    {t('nav.search')}
                  </Button>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="editorial-kicker mb-2">{t('nav.liveApps')}</div>
                    <div className="grid grid-cols-1 gap-1.5">
                      {FLAGSHIP_ECOSYSTEMS.map((entry) => (
                        <Link
                          key={entry.href}
                          href={localizedHref(entry.href)}
                          aria-current={isActivePath(entry.href) ? 'page' : undefined}
                          className={`flex items-center justify-between p-3 rounded-xl surface-panel ${isActivePath(entry.href) ? CURRENT_ITEM : ''}`}
                        >
                          <span className={`type-ui-body font-medium ${isActivePath(entry.href) ? CURRENT_LABEL : ''}`}>{t(entry.labelKey)}</span>
                          <span className="type-ui-meta text-[var(--muted-foreground)]">
                            {entry.badge}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="editorial-kicker mb-2">{t('nav.aiSeries')}</div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {[...STRATEGY_SYSTEMS, ...AI_UX_SERIES].map((entry) => (
                        <Link
                          key={entry.href}
                          href={localizedHref(entry.href)}
                          aria-current={isActivePath(entry.href) ? 'page' : undefined}
                          className={`px-2.5 py-3.5 rounded-xl surface-panel type-ui-meta font-medium truncate ${isActivePath(entry.href) ? `${CURRENT_ITEM} ${CURRENT_LABEL}` : ''}`}
                        >
                          {t(entry.labelKey)}
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="editorial-kicker mb-2">{t('nav.games')}</div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {GAMES.map((entry) => (
                        <Link
                          key={entry.href}
                          href={localizedHref(entry.href)}
                          aria-current={isActivePath(entry.href) ? 'page' : undefined}
                          className={`px-2.5 py-3.5 rounded-xl surface-panel type-ui-meta font-medium truncate ${isActivePath(entry.href) ? `${CURRENT_ITEM} ${CURRENT_LABEL}` : ''}`}
                        >
                          {t(entry.labelKey)}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Thumb-friendly Bottom Capsule */}
        <motion.nav
          aria-label="Mobile navigation"
          initial={false}
          animate={{ y: hidden && !mobileDrawerOpen ? 96 : 0 }}
          transition={{ duration: 0.24 }}
          className="fixed bottom-3 inset-x-3 mx-auto max-w-xl z-40 surface-floating rounded-2xl px-2 py-1.5 flex items-center justify-around shadow-2xl"
        >
          {[
            { href: '/', labelKey: 'nav.home', icon: 'home' },
            { href: '/portfolio', labelKey: 'nav.portfolio', icon: 'work' },
            { href: '/blog', labelKey: 'nav.blog', icon: 'article' },
            { href: '/audio', labelKey: 'nav.audio', icon: 'podcasts' },
          ].map((item) => {
            const active = isActivePath(item.href);
            return (
              <Link
                key={item.href}
                href={localizedHref(item.href)}
                className={`flex min-w-0 flex-1 flex-col items-center justify-center gap-0.5 px-0.5 py-1.5 rounded-xl type-ui-meta font-medium transition-colors ${
                  active ? 'text-[var(--primary)] bg-[var(--primary)]/12' : 'text-[var(--muted-foreground)]'
                }`}
              >
                <Icon name={item.icon} size="sm" />
                <span className="max-w-full truncate">{t(item.labelKey)}</span>
              </Link>
            );
          })}
          <Button
            ref={menuButtonRef}
            variant="icon"
            size="sm"
            aria-label="More menu"
            onClick={() => setMobileDrawerOpen((v) => !v)}
            className="shrink-0 rounded-xl"
          >
            <Icon name={mobileDrawerOpen ? 'close' : 'menu'} size="sm" />
          </Button>
        </motion.nav>
      </div>
    </>
  );
}
