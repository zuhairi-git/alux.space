'use client';

import React, { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import AluxMark, { AluxWordmark } from '@/components/ui/AluxMark';
import MotionSwitch from '@/components/ui/MotionSwitch';
import SearchTrigger from '@/components/ui/SearchTrigger';
import { useLanguage } from '@/context/LanguageContext';
import { useWorld } from '@/context/WorldContext';
import { useTranslations } from '@/hooks/useTranslations';
import { localizePath } from '@/i18n';
import { useAnalyticsTracking } from '../../seo/AnalyticsProvider';
import DesignSwitch from './DesignSwitch';
import LanguageSwitcher from './LanguageSwitcher';
import NavigationMenu from './NavigationMenu';
import { AppearanceSwitch, WorldSwitch } from './ThemeSwitch';

const HOME = '/';
/** The design system stands outside the languages. */
const DESIGN = '/design';
const LINKS = [
  { href: '/portfolio', labelKey: 'nav.portfolio' },
  { href: '/blog', labelKey: 'nav.blog' },
  { href: '/audio', labelKey: 'nav.audio' },
  { href: '/prompt', labelKey: 'nav.prompts' },
  { href: DESIGN, labelKey: 'nav.designSystem' },
];

/**
 * The header of every page: the logo, the parts of the
 * site as plain words, then what changes how you see it (world, language,
 * search, motion, light). It has no ground of its own: header.css thickens the
 * air behind it once the page moves. On narrow screens the words are on a
 * whole wall of their own (NavigationMenu.tsx).
 */
export default function Navigation() {
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const { world, openExplorer } = useWorld();
  const { trackEvent } = useAnalyticsTracking();
  const pathname = usePathname() || HOME;

  const [moved, setMoved] = useState(false);
  // The menu belongs to the page and world it was opened in, so it is gone once the next one is there.
  const place = `${world} ${pathname}`;
  const [openedAt, setOpenedAt] = useState<string | null>(null);
  const open = openedAt === place;
  const top = useRef<HTMLSpanElement>(null);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => {
    setOpenedAt(null);
    toggle.current?.focus();
  }, []);

  useEffect(() => {
    if (!top.current) return;
    const observer = new IntersectionObserver((entries) => setMoved(!entries[entries.length - 1].isIntersecting));
    observer.observe(top.current);
    return () => observer.disconnect();
  }, []);

  const hrefOf = (href: string) => (href === DESIGN ? href : localizePath(href, locale));

  /** `page` on the page itself, `true` on the part of the site it belongs to. */
  const currentOf = (href: string): 'page' | 'true' | undefined => {
    const target = hrefOf(href);
    const here = pathname.replace(/\/$/, '') || HOME;
    if (here === target || (href === HOME && here === HOME)) return 'page';
    return href !== HOME && here.startsWith(`${target}/`) ? 'true' : undefined;
  };

  return (
    <>
      <span ref={top} className="site-top" aria-hidden="true" />
      <div className="site-air" data-moved={moved || undefined} aria-hidden="true" />
      <header ref={header} className="site-header">
        <nav id="navigation" tabIndex={-1} aria-label={t('nav.main')} className="site-header__bar">
          <Link
            href={hrefOf(HOME)}
            aria-current={currentOf(HOME)}
            onClick={() => trackEvent('nav_brand_click', 'navigation', 'home')}
            className="site-brand"
          >
            <AluxMark animated={false} sheen={false} />
            <AluxWordmark animated={false} />
            <span className="sr-only" dir="ltr" lang="en">
              Alux
            </span>
          </Link>

          <div className="site-links">
            {LINKS.map(({ href, labelKey }) => (
              <Link
                key={href}
                href={hrefOf(href)}
                aria-current={currentOf(href)}
                onClick={() => trackEvent('nav_click', 'navigation', href)}
                className="site-link"
              >
                {t(labelKey)}
              </Link>
            ))}
          </div>

          <div className="site-tools">
            <div data-wide="">
              <WorldSwitch />
            </div>
            <div data-wide="">
              <LanguageSwitcher />
            </div>
            <SearchTrigger label={t('nav.search')} />
            <div data-wide="">
              <MotionSwitch />
            </div>
            <div data-wide="">
              <DesignSwitch />
            </div>
            <AppearanceSwitch />
            {/* eslint-disable-next-line design-system/no-raw-html-elements -- two lines that cross, not a button shape */}
            <button
              ref={toggle}
              type="button"
              className="site-menu-toggle"
              aria-label={t('nav.menu')}
              aria-expanded={open}
              aria-controls={open ? 'site-menu' : undefined}
              onClick={() => setOpenedAt(open ? null : place)}
            >
              <span />
              <span />
            </button>
          </div>
        </nav>
      </header>
      {/* The header is fixed; this keeps its place in the page. */}
      <div aria-hidden="true" className="site-header-space" />

      {open && (
        <NavigationMenu
          header={header}
          onClose={close}
          // The menu goes first, so the new world is what you see after choosing.
          onOpenWorlds={() => {
            setOpenedAt(null);
            openExplorer(toggle.current);
          }}
        >
          {[{ href: HOME, labelKey: 'nav.home' }, ...LINKS].map(({ href, labelKey }, index) => (
            <li key={href} style={{ '--index': index } as CSSProperties}>
              <Link
                href={hrefOf(href)}
                aria-current={currentOf(href)}
                onClick={() => {
                  trackEvent('nav_click', 'navigation', href);
                  // A link to this very page has nothing to open.
                  if (currentOf(href) === 'page') close();
                }}
              >
                {t(labelKey)}
              </Link>
            </li>
          ))}
        </NavigationMenu>
      )}
    </>
  );
}
