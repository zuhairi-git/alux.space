'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Segmented from '@/components/ui/Segmented';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslations } from '@/hooks/useTranslations';
import { PrototypeShot } from './ProjectPreview';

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

/** The choice that shows both phones at once. */
const COMPARE = 'compare';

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

/** The app in the frame of the device it is made for: the one round shape on a page, drawn in ink. */
function DeviceFrame({ variant }: { variant: PrototypeVariantSpec }) {
  const shape =
    variant.kind === 'desktop'
      ? 'h-[clamp(480px,66cqw,720px)] rounded-2xl border'
      : `mx-auto max-w-[392px] aspect-[392/780] border-[7px] ${variant.kind === 'ios' ? 'rounded-[50px]' : 'rounded-[36px]'}`;
  return (
    <div
      dir="ltr"
      className={`w-full overflow-hidden border-[var(--border-strong)] bg-[var(--surface-2)] ${shape}`}
    >
      <iframe src={variant.embedUrl} title={variant.label} loading="lazy" className="h-full w-full border-0" />
    </div>
  );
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
  const { locale, isRtl } = useLanguage();
  const { t } = useTranslations(locale);
  const embed = useRoomForStage();
  const [selectedId, setSelectedId] = useState<string>(variants[0]?.id ?? '');

  const current = variants.find((v) => v.id === selectedId) ?? variants[0];
  const iosVariant = variants.find((v) => v.kind === 'ios');
  const androidVariant = variants.find((v) => v.kind === 'android');
  const comparing = embed && selectedId === COMPARE;

  if (!current) return null;

  const openLink = (href: string, label: string) => (
    <Link href={href} className="link type-lead font-semibold inline-block py-1.5">
      {label}
    </Link>
  );

  const name = (variant: PrototypeVariantSpec) => (
    <div>
      <h4 className="type-h3">{variant.label}</h4>
      <p className="type-body-sm text-[var(--muted-foreground)]">{variant.badge}</p>
    </div>
  );

  const notes = (
    <ul className="ruled-list rule-b">
      {current.highlights.map((note) => (
        <li key={note} className="py-3 type-body">
          {note}
        </li>
      ))}
    </ul>
  );

  return (
    // A size container: the stage is placed in pages, embeds and compare views
    // of different widths, so its layout follows its own width.
    <div className="@container/stage rule-t-strong pt-4">
      <h3 className="type-h3">{title || t('stage.heading')}</h3>
      <p className="mt-2 type-body measure-reading">{subtitle || t('stage.sub')}</p>

      <Segmented
        size="lg"
        label={t('stage.choose')}
        options={[
          ...variants.map(({ id, label }) => ({ value: id, label })),
          ...(embed && iosVariant && androidVariant ? [{ value: COMPARE, label: t('stage.compareOff') }] : []),
        ]}
        value={comparing ? COMPARE : current.id}
        onChange={setSelectedId}
        className="mt-5 mb-8"
      />

      {!embed ? (
        /* Compact: a poster and one action. Nothing is embedded. */
        <div className="space-y-5">
          <div className="flex flex-wrap items-end gap-5">
            <PrototypeShot
              id={current.id}
              platform={current.kind === 'desktop' ? 'web' : current.kind}
              className={`shrink-0 ${current.kind === 'desktop' ? 'w-full' : 'w-44'}`}
            />
            {name(current)}
          </div>
          {notes}
          <div>
            {openLink(current.href, t('stage.openPrototype'))}
            <p className="type-body-sm text-[var(--muted-foreground)]">{t('stage.posterHint')}</p>
          </div>
        </div>
      ) : comparing && iosVariant && androidVariant ? (
        <div className="grid items-start gap-8 @4xl/stage:grid-cols-2" dir="ltr">
          {[iosVariant, androidVariant].map((variant) => (
            // Shared rows, so both devices start on one line.
            <div key={variant.id} className="row-span-2 grid grid-rows-subgrid gap-y-4">
              <div dir={isRtl ? 'rtl' : 'ltr'} className="flex flex-wrap content-start items-start justify-between gap-x-6 gap-y-2">
                {name(variant)}
                {openLink(variant.href, t('stage.openStudio'))}
              </div>
              <DeviceFrame variant={variant} />
            </div>
          ))}
        </div>
      ) : current.kind === 'desktop' ? (
        <div className="space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-2">
            {name(current)}
            {openLink(current.href, t('stage.openStudio'))}
          </div>
          <DeviceFrame variant={current} />
        </div>
      ) : (
        <div className="grid items-center gap-10 @3xl/stage:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <DeviceFrame variant={current} />
          <div className="space-y-5">
            {name(current)}
            {notes}
            {openLink(current.href, t('stage.openStudio'))}
          </div>
        </div>
      )}
    </div>
  );
}
