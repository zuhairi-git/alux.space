'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Button, Icon } from '@/design-system';
import { useLanguage } from '@/context/LanguageContext';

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

export default function InteractivePrototypeStage({
  variants,
  title,
  subtitle,
}: InteractivePrototypeStageProps) {
  const { locale } = useLanguage();
  const [selectedId, setSelectedId] = useState<string>(variants[0]?.id ?? '');
  const [compareDualMobile, setCompareDualMobile] = useState(false);

  const current = variants.find((v) => v.id === selectedId) ?? variants[0];
  const iosVariant = variants.find((v) => v.kind === 'ios');
  const androidVariant = variants.find((v) => v.kind === 'android');
  const canCompare = Boolean(iosVariant && androidVariant);

  if (!current) return null;

  const ui = {
    kicker:
      locale === 'fi'
        ? 'INTERAKTIIVINEN LIVE-STUDIO'
        : locale === 'ar'
        ? 'منصة التجربة التفاعلية الحية'
        : 'LIVE INTERACTIVE STUDIO STAGE',
    heading:
      title ||
      (locale === 'fi'
        ? 'Kokeile elävää sovellusta suoraan tällä sivulla'
        : locale === 'ar'
        ? 'اختبر التطبيق الحي مباشرة داخل دراسة الحالة'
        : 'Interact with the live application right inside the case study'),
    sub:
      subtitle ||
      (locale === 'fi'
        ? 'Vaihda iOS 26 Liquid Glassin, Android 16 Material 3 Expressiven tai työpöytäportaalin välillä.'
        : locale === 'ar'
        ? 'بدّل مباشرة بين iOS 26 Liquid Glass وAndroid 16 Material 3 Expressive وبوابة المكتب.'
        : 'Switch seamlessly between iOS 26 Liquid Glass, Android 16 Material 3 Expressive, or the desktop workspace.'),
    compareOn:
      locale === 'fi'
        ? 'Sulje rinnakkaisvertailu'
        : locale === 'ar'
        ? 'إغلاق المقارنة الجانبية'
        : 'Exit Side-by-Side',
    compareOff:
      locale === 'fi'
        ? 'Vertaa iOS vs. Android rinnakkain'
        : locale === 'ar'
        ? 'قارن iOS وAndroid جنباً إلى جنب'
        : 'Compare iOS vs. Android Side-by-Side',
    openStudio:
      locale === 'fi'
        ? 'Avaa täydessä studiossa'
        : locale === 'ar'
        ? 'فتح في الاستوديو الكامل'
        : 'Open Full Studio',
    uxNotes:
      locale === 'fi'
        ? 'Alustakohtaiset UX-ratkaisut'
        : locale === 'ar'
        ? 'قرارات التصميم الخاصة بالمنصة'
        : 'Platform UX Craft Notes',
  };

  return (
    // A size container: the stage is placed in pages, embeds and compare views
    // of different widths, so its layout follows its own width.
    <div className="@container/stage surface-panel rounded-3xl p-5 sm:p-8 space-y-6 border-[var(--border-strong)]">
      {/* Toolbar */}
      <div className="flex flex-col @3xl/stage:flex-row @3xl/stage:items-center justify-between gap-4 pb-5 border-b border-[var(--border-subtle)]">
        <div className="space-y-1">
          <span className="editorial-kicker">{ui.kicker}</span>
          <h3 className="type-h3">{ui.heading}</h3>
          <p className="type-body-sm text-[var(--muted-foreground)]">{ui.sub}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {variants.map((v) => {
            const active = !compareDualMobile && v.id === current.id;
            const iconName =
              v.kind === 'ios' ? 'ios' : v.kind === 'android' ? 'android' : 'laptop_windows';
            return (
              <Button
                key={v.id}
                variant={active ? 'primary' : 'tertiary'}
                size="sm"
                onClick={() => {
                  setCompareDualMobile(false);
                  setSelectedId(v.id);
                }}
                leftIcon={<Icon name={iconName} size="xs" />}
                className="rounded-xl border border-[var(--border-subtle)]"
              >
                <span>{v.label}</span>
              </Button>
            );
          })}

          {canCompare && (
            <Button
              variant={compareDualMobile ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => setCompareDualMobile((c) => !c)}
              leftIcon={<Icon name="contrast" size="xs" />}
              className="rounded-xl hidden @4xl/stage:inline-flex"
            >
              {compareDualMobile ? ui.compareOn : ui.compareOff}
            </Button>
          )}
        </div>
      </div>

      {/* Interactive Stage Viewport */}
      {compareDualMobile && iosVariant && androidVariant ? (
        <div className="grid grid-cols-1 @4xl/stage:grid-cols-2 gap-6 items-start" dir="ltr">
          {[iosVariant, androidVariant].map((v) => (
            <div key={v.id} className="space-y-3">
              <div className="flex items-center justify-between px-2">
                <div className="flex items-center gap-2">
                  <Icon name={v.kind === 'ios' ? 'ios' : 'android'} size="sm" tone="primary" />
                  <span className="font-bold text-sm">{v.label}</span>
                  <span className="font-mono-tabular type-ui-meta px-2 py-0.5 rounded bg-[var(--primary)]/12 text-[var(--primary)]">
                    {v.badge}
                  </span>
                </div>
                <Link
                  href={v.href}
                  className="text-xs font-semibold text-[var(--primary)] hover:underline inline-flex items-center gap-1"
                >
                  <span>{ui.openStudio}</span>
                  <Icon name="open_in_new" size="xs" />
                </Link>
              </div>
              <div className="mx-auto w-full max-w-[400px] aspect-[400/760] rounded-[44px] overflow-hidden border-[6px] border-[var(--border-strong)] bg-[var(--surface-2)] shadow-2xl">
                <iframe
                  src={v.embedUrl}
                  title={v.label}
                  loading="lazy"
                  className="w-full h-full border-0"
                />
              </div>
            </div>
          ))}
        </div>
      ) : current.kind === 'desktop' ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Icon name="laptop_windows" size="sm" tone="primary" />
              <span className="font-bold text-sm">{current.label}</span>
              <span className="font-mono-tabular text-xs text-[var(--muted-foreground)]">
                · {current.badge}
              </span>
            </div>
            <Link
              href={current.href}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl [background:var(--btn-primary-gradient)] text-[var(--text-on-primary)] text-xs font-semibold shadow-sm"
            >
              <span>{ui.openStudio}</span>
              <Icon name="open_in_new" size="xs" />
            </Link>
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

          {/* Right UX Craft Explanation Column */}
          <div className="@3xl/stage:col-span-5 space-y-5">
            <div className="space-y-2">
              <span className="font-mono-tabular text-xs px-2.5 py-1 rounded-md bg-[var(--primary)]/12 text-[var(--primary)] font-bold">
                {current.badge}
              </span>
              <h4 className="type-h4">{current.label}</h4>
              <p className="type-micro text-[var(--muted-foreground)]">
                {ui.uxNotes}
              </p>
            </div>

            <ul className="space-y-3">
              {current.highlights.map((note) => (
                <li
                  key={note}
                  className="rounded-2xl surface-elevated p-3.5 flex items-start gap-2.5 type-body-sm text-[var(--foreground)]/90"
                >
                  <Icon name="verified" size="sm" tone="primary" className="mt-0.5 shrink-0" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <Link
                href={current.href}
                className="inline-flex items-center gap-2 h-11 px-5 rounded-xl [background:var(--btn-primary-gradient)] text-[var(--text-on-primary)] text-sm font-semibold shadow-md hover:opacity-95 transition-opacity"
              >
                <span>{ui.openStudio}</span>
                <Icon name="open_in_new" size="xs" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
