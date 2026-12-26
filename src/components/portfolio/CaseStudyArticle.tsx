import React from 'react';
import Navigation from '@/components/Navigation';
import { getProject } from '@/content/portfolio';
import { getCaseStudy } from '@/content/portfolio/studies';
import type { CaseStudyChapter } from '@/content/schema';
import Picture from '@/design-system/space/Picture';
import { getLocaleConfig, localizePath } from '@/i18n';
import { getTranslation } from '@/utils/translations';
import { Blocks } from './blocks';
import CaseStudyFacts from './CaseStudyFacts';
import CaseStudyHero, { type HeroAction } from './CaseStudyHero';
import CaseStudySection, { type ChapterOpening } from './CaseStudySection';
import CaseStudyWindow from './CaseStudyWindow';
import ChapterRail from './ChapterRail';
import NextCase from './NextCase';
import type { ProjectSlug } from './ProjectScope';
import './case-study.css';

/** No two chapters in a row open the same way, as far as what they begin with allows. */
function openings(chapters: CaseStudyChapter[]): ChapterOpening[] {
  let last: ChapterOpening = 'beside';
  return chapters.map(({ blocks: [first] }, index) => {
    const large = first.type === 'quote' || (first.type === 'prose' && first.lead);
    if (index === 0 && large) last = 'quiet';
    else last = first.type === 'prose' && !first.lead && last !== 'beside' ? 'beside' : 'over';
    return last;
  });
}

/**
 * CaseStudyArticle — renders a case study from content.
 *
 * The study is a brief and a list of chapters made of typed blocks
 * (src/content/schema.ts); ./blocks decides how each one looks. Every study
 * has the same way through it: a door with its picture, the calm wall with its
 * chapters, a window halfway, and the door of the next study.
 *
 * It renders on the server, so a visitor downloads the study they opened as
 * HTML and not the text of every other study as JavaScript.
 */
export default function CaseStudyArticle({ slug, locale }: { slug: ProjectSlug; locale: string }) {
  const project = getProject(slug);
  const found = getCaseStudy(slug, locale);
  if (!project || !found) return null;

  const { study, language, translated } = found;
  // The way in goes to the first thing a visitor can use.
  const interactive = study.chapters.find((chapter) =>
    chapter.blocks.some((block) => block.type === 'stage' || block.type === 'demo')
  );

  const actions: HeroAction[] = [];
  if (study.actions.store) actions.push(study.actions.store);
  if (interactive && study.actions.prototype) {
    actions.push({ label: study.actions.prototype, href: `#${interactive.key}` });
  }
  if (study.actions.deck) {
    actions.push({ label: study.actions.deck, href: localizePath(`/portfolio/${slug}/deck`, locale) });
  }
  if (study.actions.designSystem) actions.push({ label: study.actions.designSystem, href: '/design/' });

  // Only the study itself is in English where there is no translation.
  const own = translated ? undefined : { lang: language, dir: getLocaleConfig(language).dir };
  const opens = openings(study.chapters);
  const halfway = Math.ceil(study.chapters.length / 2);

  return (
    <div className="case text-foreground">
      <Navigation />

      <main id="main-content">
        <CaseStudyHero slug={slug} study={study} actions={actions} locale={locale} language={own} />

        <div className="case-room">
          <Picture name="room" className="case-room-wall" />
          <div className="case-study" {...own}>
            <ChapterRail chapters={study.chapters.map(({ key, title }) => ({ id: key, title }))} />
            <div className="case-text">
              {!translated && (
                <p lang={locale} dir={getLocaleConfig(locale).dir} className="case-fallback">
                  {getTranslation(locale, 'caseStudy.fallbackNotice')}
                </p>
              )}
              <CaseStudyFacts study={study} locale={locale} />
              {study.chapters.map((chapter, index) => (
                <React.Fragment key={chapter.key}>
                  {index === halfway && <CaseStudyWindow />}
                  <CaseStudySection id={chapter.key} title={chapter.title} opening={opens[index]}>
                    <Blocks blocks={chapter.blocks} project={project} locale={locale} />
                  </CaseStudySection>
                </React.Fragment>
              ))}
            </div>
          </div>
          <NextCase slug={slug} locale={locale} />
        </div>
      </main>
    </div>
  );
}
