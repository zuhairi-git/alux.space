'use client';

import React, { useEffect, useState } from 'react';
import ArrowLink from '@/components/ui/ArrowLink';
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

/** The app in the frame of the device it is made for. */
function DeviceFrame({ variant }: { variant: PrototypeVariantSpec }) {
  return (
    <div dir="ltr" className={`case-device case-device--live case-device--${variant.kind}`}>
      <iframe src={variant.embedUrl} title={variant.label} loading="lazy" />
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

  // Words of the page in a study that can be in another language, with their own direction.
  const own = (key: string) => <bdi lang={locale}>{t(key)}</bdi>;

  const openLink = (href: string, label: React.ReactNode) => (
    <ArrowLink href={href} className="type-body">
      {label}
    </ArrowLink>
  );

  const name = (variant: PrototypeVariantSpec) => (
    <div>
      <h4 className="case-item-name">{variant.label}</h4>
      <p className="case-meta">{variant.badge}</p>
    </div>
  );

  const notes = (
    <ul className="case-list case-list--plain">
      {current.highlights.map((note) => (
        <li key={note} className="case-body">
          {note}
        </li>
      ))}
    </ul>
  );

  return (
    // A size container: the stage is placed in pages, embeds and compare views
    // of different widths, so its layout follows its own width.
    <div className="case-stage">
      <div className="case-beside">
        <h3 className="case-subhead">{title || own('stage.heading')}</h3>
        <p className="case-reading">{subtitle || own('stage.sub')}</p>
      </div>

      <Segmented
        size="lg"
        label={t('stage.choose')}
        options={[
          ...variants.map(({ id, label }) => ({ value: id, label })),
          ...(embed && iosVariant && androidVariant ? [{ value: COMPARE, label: `\u2068${t('stage.compareOff')}\u2069` }] : []),
        ]}
        value={comparing ? COMPARE : current.id}
        onChange={setSelectedId}
        className="case-stage-choice"
      />

      {!embed ? (
        /* Compact: a poster and one action. Nothing is embedded. */
        <div className="case-stage-poster" data-kind={current.kind}>
          <div className="case-stage-shot">
            <PrototypeShot id={current.id} platform={current.kind === 'desktop' ? 'web' : current.kind} />
          </div>
          {name(current)}
          <div>
            {openLink(current.href, own('stage.openPrototype'))}
            <p className="case-small">{own('stage.posterHint')}</p>
          </div>
          {notes}
        </div>
      ) : comparing && iosVariant && androidVariant ? (
        <div className="case-stage-both" dir="ltr">
          {[iosVariant, androidVariant].map((variant) => (
            // Shared rows, so both devices start on one line.
            <div key={variant.id}>
              <div dir={isRtl ? 'rtl' : 'ltr'}>
                {name(variant)}
                {openLink(variant.href, own('stage.openStudio'))}
              </div>
              <DeviceFrame variant={variant} />
            </div>
          ))}
        </div>
      ) : current.kind === 'desktop' ? (
        <div className="case-stage-wide">
          <div>
            {name(current)}
            {openLink(current.href, own('stage.openStudio'))}
          </div>
          <DeviceFrame variant={current} />
        </div>
      ) : (
        <div className="case-stage-one">
          <DeviceFrame variant={current} />
          <div>
            {name(current)}
            {notes}
            {openLink(current.href, own('stage.openStudio'))}
          </div>
        </div>
      )}
    </div>
  );
}
