'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Button, Icon } from '@/design-system';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslations } from '@/hooks/useTranslations';
import ProjectCover from './ProjectCover';
import { useProject } from './ProjectScope';

export interface PrototypeVariantSpec {
  id: string;
  label: string;
  badge: string;
  href: string;
  embedUrl: string;
  kind: 'ios' | 'android' | 'desktop';
  highlights: string[];
}

interface InteractivePrototypeStageProps {
  variants: PrototypeVariantSpec[];
  title?: string;
  subtitle?: string;
}

const KIND_ICON = { ios: 'ios', android: 'android', desktop: 'laptop_windows' } as const;

/** True from the medium breakpoint up. False on the server and on first paint. */
function useRoomForStage(): boolean {
  const [room, setRoom] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(min-width: 768px)');
    const update = () => setRoom(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return room;
}

/**
 * InteractivePrototypeStage — the running prototype inside a case study.
 *
 * From 768px the prototype is embedded and can be used in place. Below that a
 * device frame inside a phone page is a scroll trap, so the stage shows a
 * poster with one action that opens the prototype full screen; the app is not
 * loaded until the visitor asks for it.
 */
export default function InteractivePrototypeStage({
  variants,
  title,
  subtitle,
}: InteractivePrototypeStageProps) {
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const project = useProject();
  const embed = useRoomForStage();
  const [selectedId, setSelectedId] = useState<string>(variants[0]?.id ?? '');
  const [compareDualMobile, setCompareDualMobile] = useState(false);

  const current = variants.find((v) => v.id === selectedId) ?? variants[0];
  const iosVariant = variants.find((v) => v.kind === 'ios');
  const androidVariant = variants.find((v) => v.kind === 'android');
  const canCompare = Boolean(iosVariant && androidVariant);

  if (!current) return null;

  const openLink = (href: string, label: string) => (
    <Link
      href={href}
      className="ds-btn ds-btn--primary inline-flex items-center gap-2 h-11 px-5 rounded-xl [background:var(--btn-primary-gradient)] text-[var(--text-on-primary)] type-ui-label font-semibold shadow-md hover:opacity-95 transition-opacity"
    >
      <span>{label}</span>
      <Icon name="arrow_forward" size="xs" className="rtl-mirror" />
    </Link>
  );

  const notes = (
    <ul className="space-y-3">
      {current.highlights.map((note) => (
        <li
          key={note}
          className="rounded-2xl surface-elevated p-3.5 flex items-start gap-2.5 type-body-sm text-[var(--foreground)]"
        >
          <Icon name="verified" size="sm" tone="primary" className="mt-0.5 shrink-0" />
          <span>{note}</span>
        </li>
      ))}
    </ul>
  );

  return (
    // A size container: the stage is placed in pages, embeds and compare views
    // of different widths, so its layout follows its own width.
    <div className="@container/stage surface-panel rounded-3xl max-sm:rounded-2xl p-5 sm:p-8 space-y-6 border-[var(--project-rule)]">
      {/* Toolbar */}
      <div className="flex flex-col @3xl/stage:flex-row @3xl/stage:items-center justify-between gap-4 pb-5 border-b border-[var(--border-subtle)]">
        <div className="space-y-1">
          <span className="editorial-kicker">{t('stage.kicker')}</span>
          <h3 className="type-h3">{title || t('stage.heading')}</h3>
          <p className="type-body-sm measure-reading text-[var(--muted-foreground)]">
            {subtitle || t('stage.sub')}
          </p>
        </div>

        <div role="group" aria-label={t('stage.choose')} className="flex flex-wrap items-center gap-2">
          {variants.map((v) => {
            const active = !compareDualMobile && v.id === current.id;
            return (
              <Button
                key={v.id}
                variant={active ? 'primary' : 'tertiary'}
                size="sm"
                aria-pressed={active}
                onClick={() => {
                  setCompareDualMobile(false);
                  setSelectedId(v.id);
                }}
                leftIcon={<Icon name={KIND_ICON[v.kind]} size="xs" />}
                className="rounded-xl border border-[var(--border-subtle)]"
              >
                <span>{v.label}</span>
              </Button>
            );
          })}

          {canCompare && embed && (
            <Button
              variant={compareDualMobile ? 'primary' : 'secondary'}
              size="sm"
              aria-pressed={compareDualMobile}
              onClick={() => setCompareDualMobile((c) => !c)}
              leftIcon={<Icon name="contrast" size="xs" />}
              className="rounded-xl hidden @4xl/stage:inline-flex"
            >
              {compareDualMobile ? t('stage.compareOn') : t('stage.compareOff')}
            </Button>
          )}
        </div>
      </div>

      {!embed ? (
        /* Compact: a poster and one action. Nothing is embedded. */
        <div className="space-y-5">
          <div className="flex items-center gap-4">
            <div
              className={`relative shrink-0 overflow-hidden border-4 border-[var(--border-strong)] bg-[var(--surface-2)] ${
                current.kind === 'desktop' ? 'w-32 aspect-[16/10] rounded-xl' : 'w-20 aspect-[392/780] rounded-2xl'
              }`}
            >
              {project && <ProjectCover slug={project} className="absolute inset-0" />}
            </div>
            <div className="space-y-1.5 min-w-0">
              <span className="type-ui-data px-2 py-0.5 rounded-md bg-[var(--project-tint)] text-[var(--project-accent)]">
                {current.badge}
              </span>
              <h4 className="type-h4">{current.label}</h4>
            </div>
          </div>
          {notes}
          <div className="space-y-2">
            {openLink(current.href, t('stage.openPrototype'))}
            <p className="type-caption text-[var(--muted-foreground)]">{t('stage.posterHint')}</p>
          </div>
        </div>
      ) : compareDualMobile && iosVariant && androidVariant ? (
        <div className="grid grid-cols-1 @4xl/stage:grid-cols-2 gap-6 items-start" dir="ltr">
          {[iosVariant, androidVariant].map((v) => (
            <div key={v.id} className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 px-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Icon name={KIND_ICON[v.kind]} size="sm" tone="primary" />
                  <span className="type-ui-label font-semibold">{v.label}</span>
                  <span className="type-ui-data px-2 py-0.5 rounded bg-[var(--project-tint)] text-[var(--project-accent)]">
                    {v.badge}
                  </span>
                </div>
                <Link
                  href={v.href}
                  className="type-ui-label text-[var(--primary)] hover:underline inline-flex items-center gap-1"
                >
                  <span>{t('stage.openStudio')}</span>
                  <Icon name="arrow_forward" size="xs" className="rtl-mirror" />
                </Link>
              </div>
              <div className="mx-auto w-full max-w-[400px] aspect-[400/760] rounded-[44px] overflow-hidden border-[6px] border-[var(--border-strong)] bg-[var(--surface-2)] shadow-2xl">
                <iframe src={v.embedUrl} title={v.label} loading="lazy" className="w-full h-full border-0" />
              </div>
            </div>
          ))}
        </div>
      ) : current.kind === 'desktop' ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <Icon name="laptop_windows" size="sm" tone="primary" />
              <span className="type-ui-label font-semibold">{current.label}</span>
              <span className="type-ui-meta text-[var(--muted-foreground)]">· {current.badge}</span>
            </div>
            {openLink(current.href, t('stage.openStudio'))}
          </div>
          <div
            dir="ltr"
            className="w-full h-[clamp(480px,66cqw,720px)] rounded-2xl overflow-hidden border border-[var(--border-strong)] bg-[var(--surface-2)] shadow-2xl"
          >
            <iframe
              src={current.embedUrl}
              title={current.label}
              loading="lazy"
              className="w-full h-full border-0"
            />
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 @3xl/stage:grid-cols-12 gap-8 items-center">
          {/* Embedded Mobile Device Frame */}
          <div className="@3xl/stage:col-span-7 flex justify-center" dir="ltr">
            <div
              className={`w-full max-w-[392px] aspect-[392/780] overflow-hidden border-[7px] border-[var(--border-strong)] bg-[var(--surface-2)] shadow-2xl relative ${
                current.kind === 'ios' ? 'rounded-[50px]' : 'rounded-[36px]'
              }`}
            >
              <iframe
                src={current.embedUrl}
                title={current.label}
                loading="lazy"
                className="w-full h-full border-0"
              />
            </div>
          </div>

          {/* Platform notes */}
          <div className="@3xl/stage:col-span-5 space-y-5">
            <div className="space-y-2">
              <span className="type-ui-data px-2.5 py-1 rounded-md bg-[var(--project-tint)] text-[var(--project-accent)]">
                {current.badge}
              </span>
              <h4 className="type-h4">{current.label}</h4>
              <p className="type-micro text-[var(--muted-foreground)]">{t('stage.uxNotes')}</p>
            </div>
            {notes}
            <div className="pt-2">{openLink(current.href, t('stage.openStudio'))}</div>
          </div>
        </div>
      )}
    </div>
  );
}
