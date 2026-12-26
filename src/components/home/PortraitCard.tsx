'use client';

import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import Image from 'next/image';
import Icon from '@/components/ui/Icon';
import { getLocaleConfig } from '@/i18n';
import { LINKEDIN_URL } from '@/data/links';
import type { PortraitCopy } from '@/data/portraitCopy';

/*
 * PortraitCard — the hero portrait, made explorable.
 *
 *  - The photo leans toward the pointer with a soft glare and a little
 *    parallax (fine pointers only, never with reduced motion).
 *  - The name is a button: it (or a click on the photo) opens a quick-facts
 *    panel over the photo — current role, live Helsinki time, languages,
 *    and links on. Escape or the close button returns focus to the name.
 *  - The location and each proof item reveal a short explanation on hover,
 *    keyboard focus or tap (WCAG 1.4.13: hoverable, dismissible with
 *    Escape, persistent until you leave).
 * Styles: src/design-system/portrait-card.css.
 */

const HELSINKI = 'Europe/Helsinki';

function useHelsinkiTime(locale: string) {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const format = new Intl.DateTimeFormat(getLocaleConfig(locale).htmlLang, {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: HELSINKI,
    });
    const tick = () => setTime(format.format(new Date()));
    tick();
    const id = window.setInterval(tick, 20_000);
    return () => window.clearInterval(id);
  }, [locale]);
  return time;
}

/** A word or chip that explains itself on hover, focus or tap. */
function InfoTip({
  children,
  detail,
  align = 'center',
  className = '',
}: {
  children: React.ReactNode;
  detail: React.ReactNode;
  align?: 'start' | 'center' | 'end';
  className?: string;
}) {
  const id = useId();
  const [pinned, setPinned] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [active, setActive] = useState(false);

  // Escape dismisses the tip wherever focus is, while it is showing.
  useEffect(() => {
    if (!active && !pinned) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDismissed(true);
        setPinned(false);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [active, pinned]);

  const reset = () => {
    setActive(false);
    setPinned(false);
    setDismissed(false);
  };

  return (
    <span
      className={`portrait-tip portrait-tip--${align} ${className}`.trim()}
      data-pinned={pinned || undefined}
      data-dismissed={dismissed || undefined}
      onPointerEnter={() => setActive(true)}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') reset();
      }}
    >
      {/* eslint-disable-next-line design-system/no-raw-html-elements -- inline text trigger for a tooltip; a DS Button would restyle the text */}
      <button
        type="button"
        className="portrait-tip__trigger"
        aria-describedby={id}
        onClick={() => {
          setDismissed(false);
          setPinned((value) => !value);
        }}
        onFocus={() => setActive(true)}
        onBlur={reset}
      >
        {children}
      </button>
      <span role="tooltip" id={id} className="portrait-tip__bubble">
        {detail}
      </span>
    </span>
  );
}

export interface PortraitPerson {
  role: string;
  location: string;
  /** Short claims under the photo, explained by `portrait.proofDetails`. */
  proof: string[];
  nowRole: string;
  nowCompany: string;
  nowPeriod: string;
  languages: { code: string; name: string; level: string }[];
}

export default function PortraitCard({
  person,
  portrait,
  locale,
}: {
  person: PortraitPerson;
  portrait: PortraitCopy;
  locale: string;
}) {
  const [open, setOpen] = useState(false);
  const mediaRef = useRef<HTMLDivElement>(null);
  const whoRef = useRef<HTMLButtonElement>(null);
  const frame = useRef(0);
  const panelId = useId();
  const time = useHelsinkiTime(locale);
  const timeLine = time ? portrait.localTime.replace('{{time}}', time) : null;

  const close = useCallback((restoreFocus: boolean) => {
    setOpen(false);
    if (restoreFocus) whoRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close(true);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, close]);

  // Tilt + glare: written as custom properties once per frame.
  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || open) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const node = mediaRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      node.style.setProperty('--px', px.toFixed(3));
      node.style.setProperty('--py', py.toFixed(3));
      node.dataset.tilting = 'true';
    });
  };
  const resetTilt = useCallback(() => {
    cancelAnimationFrame(frame.current);
    const node = mediaRef.current;
    if (!node) return;
    node.style.setProperty('--px', '0');
    node.style.setProperty('--py', '0');
    delete node.dataset.tilting;
  }, []);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);
  useEffect(() => {
    if (open) resetTilt();
  }, [open, resetTilt]);

  return (
    <div className="portrait-card relative mx-auto max-w-sm lg:max-w-none surface-panel rounded-3xl p-4 sm:p-5">
      <div
        ref={mediaRef}
        className="portrait-card__media"
        data-open={open || undefined}
        onPointerMove={onPointerMove}
        onPointerLeave={resetTilt}
        onClick={(event) => {
          // The photo is a large, mouse-friendly target for the same toggle
          // as the name button (which is the keyboard path).
          if ((event.target as HTMLElement).closest('a, button, [role="tooltip"]')) return;
          setOpen((value) => !value);
        }}
      >
        <div className="portrait-card__photo">
          <Image
            src="/images/me/ali.webp"
            alt="Ali Al-Zuhairi"
            fill
            priority
            sizes="(max-width: 1024px) 384px, 440px"
            className="object-cover object-top"
          />
        </div>
        <span className="portrait-card__glare" aria-hidden="true" />
        <span className="portrait-card__shade" aria-hidden="true" />

        <div className="portrait-card__id">
          {/* eslint-disable-next-line design-system/no-raw-html-elements -- the name itself is the disclosure toggle */}
          <button
            ref={whoRef}
            type="button"
            className="portrait-card__who"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="portrait-card__name">
              Ali Al-Zuhairi
              <Icon name="info" size="xs" className="portrait-card__info" />
            </span>
            <span className="portrait-card__role">{person.role}</span>
            <span className="portrait-card__hint" aria-hidden="true">
              {portrait.factsTitle}
            </span>
          </button>

          <InfoTip
            align="end"
            className="portrait-card__place"
            detail={
              <span className="inline-flex items-center gap-1.5">
                <Icon name="schedule" size="xs" />
                {timeLine ?? person.location}
              </span>
            }
          >
            {person.location}
          </InfoTip>
        </div>

        <section id={panelId} className="portrait-card__facts" aria-label={portrait.factsTitle}>
          <div className="portrait-card__facts-head">
            <p className="portrait-card__kicker">{portrait.factsTitle}</p>
            {/* eslint-disable-next-line design-system/no-raw-html-elements -- compact close control on the photo overlay */}
            <button type="button" className="portrait-card__close" onClick={() => close(true)} aria-label={portrait.close}>
              <Icon name="close" size="xs" />
            </button>
          </div>
          <p className="portrait-card__now">{person.nowRole}</p>
          <p className="portrait-card__meta">
            {person.nowCompany} · {person.nowPeriod}
          </p>
          {timeLine && (
            <p className="portrait-card__clock">
              <Icon name="schedule" size="xs" />
              <span>{timeLine}</span>
            </p>
          )}
          <div className="portrait-card__langs" aria-label={portrait.languages} role="group">
            <Icon name="translate" size="xs" />
            {person.languages.map((lang) => (
              <span key={lang.code} className="portrait-card__lang" title={`${lang.name} · ${lang.level}`}>
                <strong>{lang.code}</strong> {lang.level}
              </span>
            ))}
          </div>
          <div className="portrait-card__links">
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="portrait-card__link">
              LinkedIn
              <Icon name="open_in_new" size="xs" />
            </a>
            <a href="#work-experience" className="portrait-card__link" onClick={() => setOpen(false)}>
              {portrait.experience}
              <Icon name="arrow_forward" size="xs" className="rtl-mirror" />
            </a>
          </div>
        </section>
      </div>

      <div className="portrait-card__proof">
        <Icon name="verified" size="xs" tone="primary" />
        {person.proof.map((label, index) => (
          <React.Fragment key={label}>
            {index > 0 && <span aria-hidden="true">·</span>}
            {portrait.proofDetails[index] ? (
              <InfoTip
                align={index === 0 ? 'start' : index === person.proof.length - 1 ? 'end' : 'center'}
                detail={portrait.proofDetails[index]}
              >
                {label}
              </InfoTip>
            ) : (
              <span>{label}</span>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
