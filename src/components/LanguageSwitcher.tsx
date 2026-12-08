'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname, useRouter } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslations } from '@/hooks/useTranslations';
import { getTranslation } from '@/utils/translations';
import { i18n, getLocaleConfig, localizePath } from '@/i18n';
import Tooltip from './ui/Tooltip';
import { LiveRegion } from './ui/LiveRegion';

/**
 * Language picker.
 *
 * A menu rather than a two-way toggle: the site is built for an arbitrary
 * number of locales, and a toggle can only ever express two. Each language is
 * labelled with its own endonym ("Suomi", "العربية") because that is what a
 * speaker scanning for their language actually looks for.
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

  const activeConfig = getLocaleConfig(locale);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  // Move focus into the menu so keyboard users aren't stranded on the trigger.
  useEffect(() => {
    if (open) {
      const activeIndex = Math.max(0, i18n.locales.indexOf(locale));
      itemRefs.current[activeIndex]?.focus();
    }
  }, [open, locale]);

  const choose = (next: string) => {
    setOpen(false);
    triggerRef.current?.focus();
    if (next === locale) return;

    setLocale(next);
    setAnnouncement(getTranslation(next, 'languageSwitcher.changed', {
      language: getLocaleConfig(next).label,
    }));
  };

  const handleMenuKeyDown = (event: React.KeyboardEvent, index: number) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();

    const delta = event.key === 'ArrowDown' ? 1 : -1;
    const count = i18n.locales.length;
    const next = (index + delta + count) % count;
    itemRefs.current[next]?.focus();
  };

  // Colours come from the active world's control tokens (engine.css), so
  // this component has no per-theme branches.
  const triggerStyles =
    'bg-[var(--control-bg)] text-[var(--control-fg)] hover:bg-[var(--control-bg-hover)] hover:text-[var(--control-fg-hover)]';
  const menuStyles = 'bg-[var(--menu-bg)] border-[var(--menu-border)]';

  // Warm the destination page while the user is deciding, so the language
  // veil is on screen for as short a time as possible.
  const prefetch = (code: string) => {
    if (code !== locale) router.prefetch(localizePath(pathname || '/', code));
  };

  return (
    <>
      <div ref={containerRef} className="relative">
        <Tooltip text={t('languageSwitcher.title')}>
          {/* eslint-disable-next-line design-system/no-raw-html-elements -- animated language menu trigger with AnimatePresence and custom round styling */}
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-haspopup="menu"
            aria-expanded={open}
            aria-label={`${t('languageSwitcher.title')}: ${activeConfig.label}`}
            className={`
              relative flex items-center justify-center w-10 h-10 max-md:w-11 max-md:h-11 rounded-full transition-all duration-200 type-ui-body font-bold
              focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2
              ${triggerStyles}
            `}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={locale}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.5, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {locale.toUpperCase()}
              </motion.span>
            </AnimatePresence>
          </button>
        </Tooltip>

        <AnimatePresence>
          {open && (
            <motion.div
              role="menu"
              aria-label={t('languageSwitcher.title')}
              initial={{ opacity: 0, y: -6, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.96 }}
              transition={{ duration: 0.15 }}
              className={`ds-menu absolute end-0 top-full mt-2 min-w-[10rem] overflow-hidden rounded-xl border shadow-lg z-50 ${menuStyles}`}
            >
              {i18n.locales.map((code, index) => {
                const config = getLocaleConfig(code);
                const isActive = code === locale;

                return (
                  // eslint-disable-next-line design-system/no-raw-html-elements -- menu item inside a custom popover
                  <button
                    key={code}
                    ref={(node) => {
                      itemRefs.current[index] = node;
                    }}
                    type="button"
                    role="menuitemradio"
                    aria-checked={isActive}
                    lang={config.htmlLang}
                    onClick={() => choose(code)}
                    onPointerEnter={() => prefetch(code)}
                    onFocus={() => prefetch(code)}
                    onKeyDown={(event) => handleMenuKeyDown(event, index)}
                    className={`
                      flex w-full items-center justify-between gap-3 px-4 py-2.5 text-sm text-start transition-colors
                      focus:outline-none focus:bg-primary/10
                      ${isActive
                        ? 'font-semibold text-[var(--primary)] bg-primary/5'
                        : 'text-[var(--menu-item-fg)] hover:bg-[var(--menu-item-hover)]'
                      }
                    `}
                  >
                    <span dir={config.dir}>{config.label}</span>
                    <span className="text-xs opacity-60">{code.toUpperCase()}</span>
                  </button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <LiveRegion message={announcement} priority="polite" />
    </>
  );
}
