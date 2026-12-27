'use client';

import { useMemo, useState } from 'react';
import type { StageProps } from '../types';
import Screen from './Screen';
import { START, useSeam } from './useSeam';
import './seam.css';
import './plan.css';
import './looks.css';
import './clock.css';

export type Look = 'web' | 'phone' | 'comic' | 'turned';

/**
 * One screen of a product, shown twice in the same places: its bare structure up to the seam,
 * its look after it. The look can become anything, because the structure holds.
 */
export default function Stage({ words, direction }: StageProps<'multiverse'>) {
  const [look, setLook] = useState<Look>('web');
  const { turned, realities, sample: own } = words;
  const sample = look === 'turned' ? turned.sample : own;
  // The own sample is in the language of the page, so only the turned one names its language.
  const lang = look === 'turned' ? turned.lang : undefined;
  const flow = look === 'turned' ? (turned.lang === 'ar' ? 'rtl' : 'ltr') : direction < 0 ? 'rtl' : 'ltr';
  const looks = useMemo(() => [
    { id: 'web', label: realities.web }, { id: 'phone', label: realities.phone }, { id: 'comic', label: realities.comic },
    { id: 'turned', label: turned.label, lang: turned.lang },
  ] as const, [realities, turned]);
  const { frame, grip, remember, hold } = useSeam(look, sample, direction);

  return (
    <div className="seam">
      {/* Measured from the left, so it is always laid out from there. The words inside have their own direction. */}
      <div ref={frame} className="seam-frame" dir="ltr" data-look={look} {...hold}>
        <p className="sr-only" lang={lang} dir={flow}>{`${sample.title} ${sample.body} ${sample.action}`}</p>
        <Screen sample={sample} lang={lang} flow={flow} />
        <div className="seam-line" />
        <div ref={grip} className="seam-grip" role="slider" tabIndex={0} aria-label={words.seam} aria-valuemin={0} aria-valuemax={100} aria-valuenow={START * 100}>
          <svg className="seam-knob" viewBox="-24 -24 48 48" aria-hidden="true">
            <path d="M-7-7L-14 0L-7 7M7-7L14 0L7 7" />
          </svg>
        </div>
      </div>
      <div className="seam-looks" role="group" aria-label={words.choose}>
        {looks.map((one) => (
          <button
            key={one.id}
            type="button"
            lang={'lang' in one ? one.lang : undefined}
            aria-pressed={one.id === look}
            onClick={() => {
              if (one.id === look) return;
              remember();
              setLook(one.id);
            }}
          >
            {one.label}
          </button>
        ))}
      </div>
    </div>
  );
}
