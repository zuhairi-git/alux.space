'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import ThemeSwitch from '@/components/ThemeSwitch';
import { Button, Icon } from '@/design-system';
import { useLanguage } from '@/context/LanguageContext';
import { localizePath } from '@/i18n';
import { CURRENT_USER, initialsOf } from './data';
import { PersonAvatar } from './parts';

/**
 * The signed-in user's menu: who you are, the site theme, and the ways out of
 * the product (the case study and the two mobile prototypes). A disclosure,
 * not a modal: Escape, a click outside or tabbing away closes it.
 */

const LINK =
  'flex min-h-11 items-center gap-3 rounded-lg px-2 type-ui-body text-[var(--foreground)] transition-colors duration-150 hover:bg-[var(--lanes-hover)]';

export function AccountMenu({ embedded }: { embedded: boolean }) {
  const { locale } = useLanguage();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  return (
    <div
      ref={rootRef}
      className="relative"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          event.stopPropagation();
          setOpen(false);
          buttonRef.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (open && event.relatedTarget && !rootRef.current?.contains(event.relatedTarget as Node)) setOpen(false);
      }}
    >
      <Button
        ref={buttonRef}
        type="button"
        variant="icon"
        size="sm"
        aria-label={`Account ${initialsOf(CURRENT_USER.name)}, ${CURRENT_USER.name}`}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((current) => !current)}
        className="rounded-full!"
      >
        <PersonAvatar name={CURRENT_USER.name} />
      </Button>

      {open && (
        <div
          id={panelId}
          role="group"
          aria-label="Account"
          className="surface-menu absolute end-0 top-full z-40 mt-2 flex w-[min(19rem,calc(100vw-1.5rem))] flex-col gap-3 rounded-2xl p-3"
        >
          <div className="flex items-center gap-3 px-1">
            <PersonAvatar name={CURRENT_USER.name} size="md" />
            <div className="min-w-0">
              <p className="truncate type-ui-body font-semibold text-[var(--foreground)]">{CURRENT_USER.name}</p>
              <p className="truncate type-ui-meta text-[var(--muted-foreground)]">
                {CURRENT_USER.title} · {CURRENT_USER.email}
              </p>
            </div>
          </div>

          {!embedded && (
            <>
              <div className="flex items-center justify-between gap-3 border-t border-[var(--border-subtle)] px-1 pt-3">
                <p className="type-ui-label text-[var(--muted-foreground)]">Theme</p>
                <div className="lanes-site-chrome">
                  <ThemeSwitch />
                </div>
              </div>

              <ul className="flex flex-col border-t border-[var(--border-subtle)] pt-2">
                <li>
                  <Link href={localizePath('/portfolio/workflow', locale)} className={LINK}>
                    <Icon name="arrow_back" size="sm" className="rtl-mirror text-[var(--muted-foreground)]" />
                    <span>Back to the case study</span>
                  </Link>
                </li>
                <li>
                  <Link href="/mobile/workflow/ios" className={LINK}>
                    <Icon name="ios" size="sm" className="text-[var(--muted-foreground)]" />
                    <span>Lanes for iOS</span>
                  </Link>
                </li>
                <li>
                  <Link href="/mobile/workflow/android" className={LINK}>
                    <Icon name="android" size="sm" className="text-[var(--muted-foreground)]" />
                    <span>Lanes for Android</span>
                  </Link>
                </li>
              </ul>
            </>
          )}
        </div>
      )}
    </div>
  );
}
