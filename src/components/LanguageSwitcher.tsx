'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslations } from '@/hooks/useTranslations';
import { getTranslation } from '@/utils/translations';
import { i18n, getLocaleConfig, localizePath, resolveLocaleFromPath } from '@/i18n';
import { LiveRegion } from './ui/LiveRegion';

/**
 * The languages, each by its own name ("Suomi", "العربية"), because that is
 * what a speaker scanning for their language looks for.
 *
 *   LanguageSwitcher  the header's word, which opens a menu.
 *   LanguageList      all of them in a line, the current one highlighted.
 */
export default function LanguageSwitcher() {
  const { locale, setLocale } = useLanguage();
  const router = useRouter();
  const pathname = usePathname();
  const { t } = useTranslations(locale);
  const [open, setOpen] = useState(false);
  const [announcement, setAnnouncement] = useState('');

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  // Move focus into the menu so keyboard users aren't stranded on the trigger.
  useEffect(() => {
    if (open) itemRefs.current[Math.max(0, i18n.locales.indexOf(locale))]?.focus();
  }, [open, locale]);

  const choose = (next: string) => {
    setOpen(false);
    triggerRef.current?.focus();
    if (next === locale) return;
    setLocale(next);
    setAnnouncement(getTranslation(next, 'languageSwitcher.changed', { language: getLocaleConfig(next).label }));
  };

  const onMenuKeyDown = (event: React.KeyboardEvent, index: number) => {
    const last = i18n.locales.length - 1;
    const moves: Record<string, number> = {
      ArrowDown: index === last ? 0 : index + 1,
      ArrowUp: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    };
    const next = moves[event.key];
    if (next === undefined) return;
    event.preventDefault();
    itemRefs.current[next]?.focus();
  };

  // Warm the destination page while the user is deciding, so the language
  // veil is on screen for as short a time as possible.
  const prefetch = (code: string) => {
    if (code !== locale) router.prefetch(localizePath(pathname || '/', code));
  };

  return (
    <>
      <div
        ref={containerRef}
        className="relative type-ui-body"
        onKeyDown={(event) => {
          if (event.key !== 'Escape' || !open) return;
          event.stopPropagation();
          setOpen(false);
          triggerRef.current?.focus();
        }}
        onBlur={(event) => {
          if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget as Node)) setOpen(false);
        }}
      >
        {/* eslint-disable-next-line design-system/no-raw-html-elements -- a plain word, not a button shape */}
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-haspopup="menu"
          aria-expanded={open}
          aria-label={`${t('languageSwitcher.title')}: ${getLocaleConfig(locale).label}`}
          className="inline-flex min-h-11 cursor-pointer items-center"
        >
          <span className="mark-sweep">{getLocaleConfig(locale).label}</span>
        </button>

        {open && (
          <div
            role="menu"
            aria-label={t('languageSwitcher.title')}
            className="surface-menu absolute end-0 top-full z-50 w-52"
          >
            {i18n.locales.map((code, index) => {
              const config = getLocaleConfig(code);
              return (
                // eslint-disable-next-line design-system/no-raw-html-elements -- menu item inside a custom popover
                <button
                  key={code}
                  ref={(node) => {
                    itemRefs.current[index] = node;
                  }}
                  type="button"
                  role="menuitemradio"
                  aria-checked={code === locale}
                  lang={config.htmlLang}
                  tabIndex={-1}
                  onClick={() => choose(code)}
                  onPointerEnter={() => prefetch(code)}
                  onFocus={() => prefetch(code)}
                  onKeyDown={(event) => onMenuKeyDown(event, index)}
                  className="mark-fill flex min-h-11 w-full cursor-pointer items-center px-4 text-start type-ui-body rule-t first:border-t-0 focus-visible:-outline-offset-3! focus-visible:outline-current!"
                >
                  <span className="mark-sweep">{config.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
      <LiveRegion message={announcement} priority="polite" />
    </>
  );
}

/**
 * All the languages as words in a line. Real links to this page in each
 * language; a plain click goes through the language transition.
 */
export function LanguageList({ className = '', onChoose }: { className?: string; onChoose?: () => void }) {
  const { locale, setLocale } = useLanguage();
  const router = useRouter();
  const pathname = usePathname() || '/';
  const { t } = useTranslations(locale);
  // A page outside the languages (the 404 page) has no translation to go to.
  const page = resolveLocaleFromPath(pathname) ? pathname : '/';

  return (
    <ul aria-label={t('languageSwitcher.title')} className={`flex flex-wrap gap-x-[1em] ${className}`}>
      {i18n.locales.map((code) => {
        const config = getLocaleConfig(code);
        const current = code === locale;
        const href = localizePath(page, code);
        return (
          <li key={code}>
            <Link
              href={href}
              hrefLang={config.htmlLang}
              lang={config.htmlLang}
              aria-current={current ? 'true' : undefined}
              prefetch={false}
              scroll={false}
              onPointerEnter={() => !current && router.prefetch(href)}
              onClick={(event) => {
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                onChoose?.();
                if (page !== pathname) return;
                event.preventDefault();
                setLocale(code);
              }}
              className={`inline-flex min-h-11 items-center ${current ? 'font-semibold' : ''}`}
            >
              <span className="mark-sweep">{config.label}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
