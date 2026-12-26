'use client';

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import FocusTrap from '@/components/ui/FocusTrap';
import SearchTrigger from '@/components/ui/SearchTrigger';
import Segmented from '@/components/ui/Segmented';
import TranslationBadge from '@/components/ui/TranslationBadge';
import { triggerCommandMenu } from '@/components/ui/command-menu-event';
import { useLanguage } from '@/context/LanguageContext';
import { useWorld } from '@/context/WorldContext';
import { useTranslations } from '@/hooks/useTranslations';
import { localizePath } from '@/i18n';
import type { AppearancePreference } from '@/worlds/types';
import { useAnalyticsTracking } from '../../seo/AnalyticsProvider';
import LanguageSwitcher, { LanguageList } from './LanguageSwitcher';
import ThemeSwitch from './ThemeSwitch';
import WorldMenuRow from './worlds/WorldMenuRow';

interface NavItem {
  href: string;
  labelKey: string;
}

const HOME: NavItem = { href: '/', labelKey: 'nav.home' };
const PORTFOLIO: NavItem = { href: '/portfolio', labelKey: 'nav.portfolio' };
const DESIGN: NavItem = { href: '/design', labelKey: 'nav.designSystem' };
const SECTIONS: NavItem[] = [
  { href: '/blog', labelKey: 'nav.blog' },
  { href: '/audio', labelKey: 'nav.audio' },
  { href: '/prompt', labelKey: 'nav.prompts' },
];

/** Every work, grouped as the header's panel and the phone menu list them. */
const WORK_GROUPS: { labelKey: string; items: NavItem[] }[] = [
  {
    labelKey: 'nav.liveApps',
    items: [
      { href: '/portfolio/workflow', labelKey: 'portfolio.cases.collaboration' },
      { href: '/portfolio/market-intelligence', labelKey: 'portfolio.cases.marketIntelligence' },
      { href: '/portfolio/jobseeking', labelKey: 'portfolio.cases.jobseeking' },
    ],
  },
  {
    labelKey: 'nav.strategyCases',
    items: [
      { href: '/portfolio/healthcare-prioritization', labelKey: 'portfolio.cases.healthcare' },
      { href: '/portfolio/accessibility', labelKey: 'portfolio.cases.accessibility' },
      { href: '/portfolio/game-strategy', labelKey: 'portfolio.cases.gameStrategy' },
      DESIGN,
    ],
  },
  {
    labelKey: 'nav.aiSeries',
    items: [
      { href: '/portfolio/promptforge', labelKey: 'portfolio.cases.promptforge' },
      { href: '/portfolio/axiom', labelKey: 'portfolio.cases.axiom' },
      { href: '/portfolio/delegate', labelKey: 'portfolio.cases.delegate' },
      { href: '/portfolio/intelligence-by-design', labelKey: 'portfolio.cases.intelligenceByDesign' },
      { href: '/portfolio/prompt-as-ux', labelKey: 'portfolio.cases.promptAsUx' },
    ],
  },
  {
    labelKey: 'nav.games',
    items: [
      { href: '/portfolio/cue-masters', labelKey: 'portfolio.cases.cueMasters' },
      { href: '/portfolio/drone-drift', labelKey: 'portfolio.cases.droneDrift' },
      { href: '/portfolio/flappy-paper', labelKey: 'portfolio.cases.flappyPaper' },
      { href: '/portfolio/hollow-county', labelKey: 'portfolio.cases.hollowCounty' },
      { href: '/portfolio/horizon-racer', labelKey: 'portfolio.cases.horizonRacer' },
      { href: '/portfolio/mug-squads', labelKey: 'portfolio.cases.mugSquads' },
      { href: '/portfolio/quanto', labelKey: 'portfolio.cases.quanto' },
      { href: '/portfolio/sugar-break', labelKey: 'portfolio.cases.sugarBreak' },
      { href: '/portfolio/unhoard', labelKey: 'portfolio.cases.unhoard' },
      { href: '/portfolio/warverse', labelKey: 'portfolio.cases.warverse' },
    ],
  },
];

const APPEARANCES: AppearancePreference[] = ['system', 'light', 'dark'];

/** Where the words of the header fit on one line; narrower screens get the menu. */
const WIDE_QUERY = '(min-width: 1024px)';

const subscribeScroll = (onChange: () => void) => {
  window.addEventListener('scroll', onChange, { passive: true });
  return () => window.removeEventListener('scroll', onChange);
};
const isScrolled = () => window.scrollY > 4;

/** A plus that loses its upright when the thing it opens is open. */
function PlusMinus({ open, size }: { open: boolean; size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
      <path d={open ? 'M2 13h22' : 'M2 13h22M13 2v22'} />
    </svg>
  );
}

/**
 * The bar at the top of every page: the name, then the site's sections, search,
 * language and theme as plain words. It lies flat on the paper and gets a rule
 * once the page moves under it. On a phone it is the name and "Menu", which
 * opens a page of large ruled rows.
 */
export default function Navigation() {
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const { definition, appearance, setAppearance, openExplorer } = useWorld();
  const { trackEvent } = useAnalyticsTracking();
  const pathname = usePathname() || '/';
  const scrolled = useSyncExternalStore(subscribeScroll, isScrolled, () => false);

  const [worksOpen, setWorksOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuWorksOpen, setMenuWorksOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const worksButtonRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    setWorksOpen(false);
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!worksOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setWorksOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [worksOpen]);

  // The menu covers the page, so the page behind it stays still. A window that
  // grows wide enough for the full header closes it.
  useLayoutEffect(() => {
    if (!menuOpen) return;
    const root = document.documentElement;
    const overflow = root.style.overflow;
    root.style.overflow = 'hidden';
    const wide = window.matchMedia(WIDE_QUERY);
    wide.addEventListener('change', closeMenu);
    return () => {
      root.style.overflow = overflow;
      wide.removeEventListener('change', closeMenu);
    };
  }, [menuOpen, closeMenu]);

  const hrefOf = (href: string) => (href === DESIGN.href ? href : localizePath(href, locale));

  /** `page` on the page itself, `true` on the section it belongs to. */
  const currentOf = (href: string): 'page' | 'true' | undefined => {
    const target = hrefOf(href);
    const here = pathname.replace(/\/$/, '') || '/';
    if (here === target || (href === HOME.href && here === '/')) return 'page';
    return href !== HOME.href && here.startsWith(`${target}/`) ? 'true' : undefined;
  };

  const sectionLink = (item: NavItem) => {
    const current = currentOf(item.href);
    return (
      <Link
        href={hrefOf(item.href)}
        aria-current={current}
        onClick={() => trackEvent('nav_click', 'navigation', item.href)}
        className="inline-flex min-h-11 items-center"
      >
        <span className={current ? 'underline decoration-2 underline-offset-[0.35em]' : 'mark-sweep'}>
          {t(item.labelKey)}
        </span>
      </Link>
    );
  };

  const brand = (
    <Link
      href={hrefOf(HOME.href)}
      aria-current={currentOf(HOME.href)}
      onClick={() => trackEvent('nav_brand_click', 'navigation', 'home')}
      className="inline-flex min-h-11 shrink-0 items-center font-semibold"
    >
      <span dir="ltr">Ali Al-Zuhairi</span>
    </Link>
  );

  /** A large row of the phone menu, filled when it is the current page. */
  const insetFocus = 'focus-visible:-outline-offset-3! focus-visible:outline-current!';
  const menuRow = `flex min-h-16 flex-1 items-center py-2 px-page type-h2 text-start mark-fill ${insetFocus}`;
  const menuLink = (item: NavItem) => (
    <Link
      href={hrefOf(item.href)}
      aria-current={currentOf(item.href)}
      onClick={() => {
        closeMenu();
        trackEvent('nav_click', 'navigation', item.href);
      }}
      className={menuRow}
    >
      {t(item.labelKey)}
    </Link>
  );

  /** The works of one group under a quiet label. */
  const workGroup = (group: (typeof WORK_GROUPS)[number], id: string, listClass: string, linkClass: string) => (
    <>
      <p id={id} className="self-end pb-2 type-ui-meta text-[var(--muted-foreground)]">
        {t(group.labelKey)}
      </p>
      <ul aria-labelledby={id} className={listClass}>
        {group.items.map((item) => (
          <li key={item.href} className="break-inside-avoid">
            <Link
              href={hrefOf(item.href)}
              aria-current={currentOf(item.href)}
              onClick={() => {
                setWorksOpen(false);
                closeMenu();
              }}
              className={linkClass}
            >
              <span className="mark-sweep">{t(item.labelKey)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed inset-x-0 top-0 z-40 bg-[var(--background)] text-[var(--foreground)] ${
          scrolled || worksOpen ? 'rule-b' : ''
        }`}
        onKeyDown={(event) => {
          if (event.key !== 'Escape' || !worksOpen) return;
          setWorksOpen(false);
          worksButtonRef.current?.focus();
        }}
        onBlur={(event) => {
          if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget as Node)) setWorksOpen(false);
        }}
      >
        <nav
          id="navigation"
          tabIndex={-1}
          aria-label={t('nav.main')}
          className="flex h-[var(--header-height)] items-center justify-between gap-x-8 px-page type-ui-body outline-none"
        >
          {brand}

          <div className="hidden items-center gap-x-5 lg:flex xl:gap-x-7">
            <div className="flex items-center">
              {sectionLink(PORTFOLIO)}
              {/* eslint-disable-next-line design-system/no-raw-html-elements -- a bare plus beside the word it opens */}
              <button
                ref={worksButtonRef}
                type="button"
                aria-label={t('portfolio.overview')}
                aria-expanded={worksOpen}
                aria-controls="header-works"
                onClick={() => setWorksOpen((open) => !open)}
                className="-me-2 grid h-11 w-8 cursor-pointer place-items-center hover:bg-[var(--mark)] hover:text-[var(--mark-ink)]"
              >
                <PlusMinus open={worksOpen} size={12} />
              </button>
              {/* Beside its button for Tab; placed under the whole bar. */}
              {worksOpen && (
                <div
                  id="header-works"
                  className="absolute inset-x-0 top-full hidden max-h-[calc(100dvh-var(--header-height))] grid-cols-5 gap-x-8 overflow-y-auto border-t bg-[var(--background)] px-page pb-10 pt-6 rule-b-strong lg:grid xl:gap-x-10"
                >
                  {WORK_GROUPS.map((group) => (
                    // The rows are shared, so every list starts on the same line.
                    <div
                      key={group.labelKey}
                      className={`row-span-2 grid grid-rows-subgrid ${group.items.length > 5 ? 'col-span-2' : ''}`}
                    >
                      {workGroup(
                        group,
                        `header-works-${group.labelKey}`,
                        `self-start rule-t-strong ${group.items.length > 5 ? 'columns-2 gap-x-8 xl:gap-x-10' : ''}`,
                        'flex min-h-12 items-center py-2 type-ui-heading rule-b',
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
            {SECTIONS.map((item) => (
              <React.Fragment key={item.href}>{sectionLink(item)}</React.Fragment>
            ))}
            <SearchTrigger label={t('nav.search')} />
            <LanguageSwitcher />
            <ThemeSwitch />
          </div>

          {/* eslint-disable-next-line design-system/no-raw-html-elements -- a plain word in the bar, not a button shape */}
          <button
            ref={menuButtonRef}
            type="button"
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
            className="inline-flex min-h-11 cursor-pointer items-center font-semibold lg:hidden"
          >
            {t('nav.menu')}
          </button>
        </nav>
      </header>

      {/* The bar is fixed; this keeps its place in the page. */}
      <div aria-hidden="true" className="h-[var(--header-height)]" />
      <TranslationBadge />

      {menuOpen && (
        <FocusTrap active initialFocus="[data-menu-close]">
          <div
            role="dialog"
            aria-modal="true"
            aria-label={t('nav.menu')}
            onKeyDown={(event) => {
              if (event.key === 'Escape') closeMenu();
            }}
            className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-[var(--background)] pb-[max(1.5rem,env(safe-area-inset-bottom))] text-[var(--foreground)] lg:hidden"
          >
            <div className="sticky top-0 z-10 flex h-[var(--header-height)] items-center justify-between bg-[var(--background)] px-page type-ui-body">
              {brand}
              {/* eslint-disable-next-line design-system/no-raw-html-elements -- a plain word in the bar, not a button shape */}
              <button
                type="button"
                data-menu-close=""
                onClick={closeMenu}
                className="inline-flex min-h-11 cursor-pointer items-center font-semibold"
              >
                {t('close')}
              </button>
            </div>

            <nav aria-label={t('nav.menu')}>
              <ul className="ruled-list rule-b">
                <li className="flex">{menuLink(HOME)}</li>
                <li>
                  <div className="flex">
                    {menuLink(PORTFOLIO)}
                    {/* eslint-disable-next-line design-system/no-raw-html-elements -- a bare plus at the end of the row it opens */}
                    <button
                      type="button"
                      aria-label={t('portfolio.overview')}
                      aria-expanded={menuWorksOpen}
                      aria-controls="menu-works"
                      onClick={() => setMenuWorksOpen((open) => !open)}
                      className={`grid w-16 shrink-0 cursor-pointer place-items-center mark-fill ${insetFocus}`}
                    >
                      <PlusMinus open={menuWorksOpen} size={24} />
                    </button>
                  </div>
                  <div id="menu-works" hidden={!menuWorksOpen} className="gap-x-10 px-page pb-6 rule-t sm:columns-2">
                    {WORK_GROUPS.map((group) => (
                      <div key={group.labelKey} className="break-inside-avoid pt-5">
                        {workGroup(group, `menu-works-${group.labelKey}`, '', 'flex min-h-11 items-center type-h4')}
                      </div>
                    ))}
                  </div>
                </li>
                {[...SECTIONS, DESIGN].map((item) => (
                  <li key={item.href} className="flex">
                    {menuLink(item)}
                  </li>
                ))}
                <li className="flex">
                  {/* eslint-disable-next-line design-system/no-raw-html-elements -- a row like the links around it */}
                  <button
                    type="button"
                    onClick={() => {
                      closeMenu();
                      triggerCommandMenu();
                    }}
                    className={`${menuRow} cursor-pointer`}
                  >
                    {t('nav.search')}
                  </button>
                </li>
              </ul>
            </nav>

            <div className="flex flex-col gap-y-3 px-page pt-5">
              <LanguageList className="type-lead" onChoose={closeMenu} />
              {definition.appearances.length > 1 && (
                <Segmented
                  label={t('appearance.label')}
                  value={appearance}
                  onChange={setAppearance}
                  options={APPEARANCES.map((mode) => ({ value: mode, label: t(`appearance.${mode}`) }))}
                />
              )}
              {/* The menu closes first, so the new world is what you see after
                  choosing; focus then returns to the menu button. */}
              <WorldMenuRow
                onOpen={() => {
                  closeMenu();
                  openExplorer(menuButtonRef.current);
                }}
              />
            </div>
          </div>
        </FocusTrap>
      )}
    </>
  );
}
