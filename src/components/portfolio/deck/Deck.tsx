import React from 'react';
import { deckLabels } from '@/content/portfolio/healthcare-prioritization/deck/labels';
import type { DeckContent } from '@/content/portfolio/healthcare-prioritization/deck/types';
import { localize } from '@/content/schema';
import { getLocaleConfig } from '@/i18n';
import { stripMarks } from '@/utils/marked';
import Link from 'next/link';
import DeckPlayer from './DeckPlayer';
import Slides from './slides';
import './deck.css';

interface DeckProps {
  deck: DeckContent;
  /** Language of the page, which the controls follow. */
  locale: string;
  /** Language of the slides, which is English where they are not translated. */
  language: string;
  /** Address of the case study. */
  studyHref: string;
}

/** Without JavaScript the slides follow each other and nothing needs controls. */
const WITHOUT_SCRIPT =
  '.deck-slide{display:flex}.deck-slide+.deck-slide{border-block-start:var(--rule-width-strong) solid var(--border-strong)}.deck-controls,.deck-keys{display:none!important}.deck-folio{display:flex;justify-content:space-between}';

/** A shared address opens on its slide before anything is painted. */
const OPEN_ON_SLIDE =
  "(function(){var n=new URLSearchParams(location.search).get('slide'),e=/^\\d+$/.test(n)&&document.getElementById('slide-'+n);if(!e)return;document.querySelectorAll('.deck-slide[data-current]').forEach(function(s){s.removeAttribute('data-current')});e.setAttribute('data-current','')})()";

const PAGE_SIZE = '@page{size:13.333in 7.5in;margin:0}';

export default function Deck({ deck, locale, language, studyHref }: DeckProps) {
  const labels = localize(deckLabels, locale);
  const foreign = language !== locale;

  return (
    <>
      <DeckPlayer
        labels={labels}
        titles={deck.slides.map((slide) => stripMarks(slide.title).replaceAll('\u00AD', ''))}
        language={language}
        slidesLang={foreign ? language : undefined}
        slidesDir={foreign ? getLocaleConfig(language).dir : undefined}
      >
        <Slides
          deck={deck}
          action={
            <Link
              href={studyHref}
              className="link type-lead font-semibold justify-self-start @4xl/deck:justify-self-end"
              lang={foreign ? locale : undefined}
              dir={foreign ? getLocaleConfig(locale).dir : undefined}
            >
              {labels.back}
            </Link>
          }
        />
      </DeckPlayer>
      <div
        hidden
        dangerouslySetInnerHTML={{
          __html: `<script>${OPEN_ON_SLIDE}</script><style>${PAGE_SIZE}</style><noscript><style>${WITHOUT_SCRIPT}</style></noscript>`,
        }}
      />
    </>
  );
}
