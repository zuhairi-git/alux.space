import React from 'react';
import Navigation from '@/components/Navigation';
import Icon from '@/components/ui/Icon';
import { getProject } from '@/content/portfolio';
import { getCaseStudy } from '@/content/portfolio/studies';
import { getTranslation } from '@/utils/translations';
import Block from './blocks';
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
 * shares one anatomy, one type scale and one set of components, and differs
 * only through its project identity.
 *
 * It renders on the server, so a visitor downloads the study they opened as
 * HTML and not the text of every other study as JavaScript.
 */
export default function CaseStudyArticle({ slug, locale }: { slug: ProjectSlug; locale: string }) {
  const project = getProject(slug);
  const found = getCaseStudy(slug, locale);
  if (!project || !found) return null;

  const { study, translated } = found;
  // The hero's main button goes to the first thing a visitor can use.
  const interactive = study.chapters.find((chapter) =>
    chapter.blocks.some((block) => block.type === 'stage' || block.type === 'demo')
  );

  const actions: HeroAction[] = [];
  if (study.actions.store) {
    actions.push({
      label: study.actions.store.label,
      icon: 'store',
      href: study.actions.store.href,
      variant: 'primary',
    });
  }
  if (interactive && study.actions.prototype) {
    actions.push({
      label: study.actions.prototype,
      icon: 'play_circle',
      href: `#${interactive.key}`,
      variant: study.actions.store ? 'secondary' : 'primary',
    });
  }
  if (study.actions.designSystem) {
    actions.push({
      label: study.actions.designSystem,
      icon: 'design_services',
      href: '/design/',
      variant: 'secondary',
    });
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <ChapterRail />

      <main id="main-content" className="pt-10 lg:pt-32 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          {!translated && (
            <p className="mb-6 p-4 rounded-2xl surface-panel flex items-center gap-3 type-body-sm text-[var(--muted-foreground)]">
              <Icon name="info" size="sm" tone="primary" />
              <span>{getTranslation(locale, 'caseStudy.fallbackNotice')}</span>
            </p>
          )}

          {/* Only the study itself is in English when there is no translation. */}
          <div lang={translated ? undefined : 'en'}>
            <CaseStudyHero
              title={study.title}
              subtitle={study.subtitle}
              appIcon={study.appIcon}
              image={project.cover}
              tags={study.roles}
              actions={actions}
              meta={study.facts}
            />

            {study.chapters.map((chapter, index) => (
              <CaseStudySection
                key={chapter.key}
                id={chapter.key}
                title={chapter.title}
                number={index + 1}
                icon={chapter.icon}
              >
                <div className="space-y-6">
                  {chapter.blocks.map((block, blockIndex) => (
                    <Block key={blockIndex} block={block} project={project} locale={locale} />
                  ))}
                </div>
              </CaseStudySection>
            ))}
          </div>

          <NextCase slug={slug} locale={locale} />
        </div>
      </main>
    </div>
  );
}
