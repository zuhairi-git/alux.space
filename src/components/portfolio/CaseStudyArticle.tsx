import React from 'react';
import Navigation from '@/components/Navigation';
import { getProject } from '@/content/portfolio';
import { getCaseStudy } from '@/content/portfolio/studies';
import { getLocaleConfig, localizePath } from '@/i18n';
import { getTranslation } from '@/utils/translations';
import { Blocks } from './blocks';
import CaseStudyHero, { type HeroAction } from './CaseStudyHero';
import CaseStudySection from './CaseStudySection';
import ChapterRail from './ChapterRail';
import NextCase from './NextCase';
import type { ProjectSlug } from './ProjectScope';

/**
 * CaseStudyArticle — renders a case study from content.
 *
 * The study is a brief and a list of chapters made of typed blocks
 * (src/content/schema.ts); ./blocks decides how each one looks. Every study
 * shares one anatomy, one type scale and one set of components.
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

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />

      <main id="main-content" className="pt-2 lg:pt-8">
        <div className="px-page">
          {!translated && (
            <p className="rule-t rule-b mb-4 py-3 type-body-sm">
              {getTranslation(locale, 'caseStudy.fallbackNotice')}
            </p>
          )}

          {/* Only the study itself is in English where there is no translation. */}
          <div {...(translated ? {} : { lang: language, dir: getLocaleConfig(language).dir })}>
            <CaseStudyHero study={study} actions={actions} locale={locale} />

            <div className="gap-x-12 lg:grid lg:grid-cols-[10.5rem_minmax(0,1fr)]">
              <ChapterRail chapters={study.chapters.map(({ key, title }) => ({ id: key, title }))} />
              <div className="min-w-0 max-w-[80rem]">
                {study.chapters.map((chapter, index) => {
                  const [first] = chapter.blocks;
                  return (
                    <CaseStudySection
                      key={chapter.key}
                      id={chapter.key}
                      title={chapter.title}
                      opening={index === 0 && (first.type === 'quote' || (first.type === 'prose' && first.lead))}
                    >
                      <Blocks blocks={chapter.blocks} project={project} locale={locale} />
                    </CaseStudySection>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <NextCase slug={slug} locale={locale} />
      </main>
    </div>
  );
}
