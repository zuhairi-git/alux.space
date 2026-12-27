'use client';

import React, { useEffect, useRef, type RefObject } from 'react';
import MotionSwitch from '@/components/ui/MotionSwitch';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslations } from '@/hooks/useTranslations';
import DesignSwitch from './DesignSwitch';
import { LanguageList } from './LanguageSwitcher';
import { AppearanceSwitch, WorldSwitch } from './ThemeSwitch';

const FOCUSABLE = 'a[href], button:not([disabled])';
/** Where the words of the header fit on one line, as in header.css. */
const WIDE_QUERY = '(min-width: 64rem)';

/** Everything beside the path from an element up to the page, apart from what stays in reach. */
function besides(element: HTMLElement, keep: HTMLElement): HTMLElement[] {
  const found: HTMLElement[] = [];
  for (let node: HTMLElement | null = element; node && node !== document.body; node = node.parentElement) {
    for (const child of Array.from(node.parentElement?.children ?? [])) {
      if (child instanceof HTMLElement && child !== node && !child.contains(keep) && !child.inert) found.push(child);
    }
  }
  return found;
}

/**
 * The menu of narrow screens: the parts of the site written large over the page.
 * The header stays in reach above it, and everything else waits. Escape
 * closes it, and so does a window that grows wide.
 */
export default function NavigationMenu({
  header,
  onClose,
  onOpenWorlds,
  children,
}: {
  header: RefObject<HTMLElement | null>;
  onClose: () => void;
  onOpenWorlds: () => void;
  /** The links, as list items. */
  children: React.ReactNode;
}) {
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const menu = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = menu.current;
    const bar = header.current;
    if (!element || !bar) return;
    const behind = besides(element, bar);
    behind.forEach((child) => { child.inert = true; });
    const root = document.documentElement;
    const overflow = root.style.overflow;
    root.style.overflow = 'hidden';
    element.querySelector<HTMLElement>(FOCUSABLE)?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !event.defaultPrevented) {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== 'Tab') return;
      const all = [bar, element]
        .flatMap((part) => Array.from(part.querySelectorAll<HTMLElement>(FOCUSABLE)))
        .filter((item) => item.tabIndex >= 0 && item.getClientRects().length > 0);
      const [first, last] = [all[0], all[all.length - 1]];
      if (document.activeElement !== (event.shiftKey ? first : last)) return;
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    };
    const wide = window.matchMedia(WIDE_QUERY);
    document.addEventListener('keydown', onKeyDown);
    wide.addEventListener('change', onClose);
    return () => {
      behind.forEach((child) => { child.inert = false; });
      root.style.overflow = overflow;
      document.removeEventListener('keydown', onKeyDown);
      wide.removeEventListener('change', onClose);
    };
  }, [header, onClose]);

  return (
    <div ref={menu} id="site-menu" className="site-menu">
      <div className="site-menu__scroll">
        <nav aria-label={t('nav.menu')} className="site-menu__links">
          <ul>{children}</ul>
        </nav>
        <div className="site-menu__foot type-ui-body">
          <LanguageList onChoose={onClose} />
          <div className="site-menu__row">
            <WorldSwitch className="px-0!" onOpen={onOpenWorlds} />
            <MotionSwitch labelled />
            <AppearanceSwitch labelled />
            <DesignSwitch labelled />
          </div>
        </div>
      </div>
    </div>
  );
}
