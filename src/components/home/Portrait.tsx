import React from 'react';
import Image from 'next/image';
import { HOME_COPY, type HomeLocaleCopy } from '@/data/homeCopy';
import { i18n, type Locale } from '@/i18n';
import { getTranslation } from '@/utils/translations';
import JourneySentence from './JourneySentence';

/** The portrait in its own colours, beside the way from Damascus to Helsinki. */
export default function Portrait({ copy, locale }: { copy: HomeLocaleCopy; locale: string }) {
  const sentences = Object.fromEntries(
    i18n.locales.map((code) => [code, HOME_COPY[code as Locale].journey])
  ) as Record<Locale, string>;

  return (
    <section aria-label={copy.name} className="rule-b grid lg:grid-cols-2">
      <div className="home-portrait bg-fill">
        <Image src="/images/me/ali.webp" alt={copy.name} width={800} height={800} sizes="(max-width: 1024px) 122vw, 61vw" />
      </div>
      <div className="flex min-w-0 flex-col justify-between gap-9 px-page py-8 lg:py-10">
        <JourneySentence
          sentences={sentences}
          locale={locale as Locale}
          label={getTranslation(locale, 'languageSwitcher.title')}
        >
          <div className="measure-reading space-y-3 type-body">
            {copy.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </JourneySentence>
      </div>
    </section>
  );
}
