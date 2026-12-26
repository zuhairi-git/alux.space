'use client';

import React, { useState } from 'react';
import { getLocaleConfig, i18n, type Locale } from '@/i18n';
import { marked } from '@/utils/marked';

/**
 * One sentence about the way here, and the eight languages it can be read in.
 * Choosing one changes this sentence only; the rest of the page stays.
 */
export default function JourneySentence({
  sentences,
  locale,
  label,
  children,
}: {
  sentences: Record<Locale, string>;
  locale: Locale;
  /** Names the group of languages. */
  label: string;
  /** What stands between the sentence and the languages. */
  children: React.ReactNode;
}) {
  const [language, setLanguage] = useState<Locale>(getLocaleConfig(locale).code);

  return (
    <>
      <p lang={language} dir={getLocaleConfig(language).dir} aria-live="polite" className="type-h2 font-normal text-balance wrap-break-word">
        {marked(sentences[language])}
      </p>
      {children}
      <div role="group" aria-label={label} className="grid w-fit grid-cols-4 justify-items-start gap-x-3 type-h3 font-normal sm:gap-x-7">
        {(i18n.locales as readonly Locale[]).map((code) => (
          // eslint-disable-next-line design-system/no-raw-html-elements -- a plain word, marked while it is chosen
          <button
            key={code}
            type="button"
            lang={code}
            aria-pressed={language === code}
            onClick={() => setLanguage(code)}
            className="min-h-11 cursor-pointer aria-pressed:font-semibold"
          >
            <span className="mark-sweep">{getLocaleConfig(code).label}</span>
          </button>
        ))}
      </div>
    </>
  );
}
