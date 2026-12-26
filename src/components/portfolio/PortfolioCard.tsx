'use client';

import React from 'react';
import Link from 'next/link';
import { Icon } from '@/design-system';
import Badge from '@/components/ui/Badge';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslations } from '@/hooks/useTranslations';
import { localizePath } from '@/i18n';
import { projectPath, prototypeHref } from '@/content/portfolio';
import { localize, type Project } from '@/content/schema';
import { useAnalyticsTracking } from '../../../seo/AnalyticsProvider';
import ProjectCover from './ProjectCover';
import ProjectPreview from './ProjectPreview';
import { SourceTag } from './MetricBlock';
import { isProjectSlug } from './ProjectScope';

const PLATFORM_ICON = { web: 'laptop_windows', ios: 'ios', android: 'android' } as const;

interface PortfolioCardProps {
  project: Project;
}

export default function PortfolioCard({ project }: PortfolioCardProps) {
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const { trackEvent } = useAnalyticsTracking();

  const title = localize(project.title, locale);
  const discipline = localize(project.discipline, locale);
  const summary = localize(project.summary, locale);
  const cardLink = localizePath(projectPath(project), locale);
  const flagship = project.tier === 'flagship';

  return (
    // The card is a size container: its layout follows its own width, not the
    // viewport, so it works one, two or three to a row. The slug switches on
    // the project's accent (src/design-system/projects.css).
    <article
      data-project={project.slug}
      className="@container/card h-full surface-panel rounded-3xl max-sm:rounded-2xl overflow-hidden group hover:border-[var(--project-rule)] hover:-translate-y-0.5 transition-all duration-300"
    >
      {/* From 36rem wide the cover sits beside the text, the full height of the card. */}
      <div className="h-full flex flex-col @xl/card:grid @xl/card:grid-cols-[2fr_3fr] @xl/card:grid-rows-[1fr_auto]">
        {/* Cover: the running product, or the project's motif in its accent */}
        <Link
          href={cardLink}
          tabIndex={-1}
          aria-hidden="true"
          onClick={() => trackEvent('portfolio_card_click', 'portfolio', title)}
          className="block relative aspect-[16/9] @xl/card:aspect-auto @xl/card:min-h-72 @xl/card:row-span-2 w-full"
        >
          {project.prototypes?.length ? (
            <ProjectPreview project={project} className="absolute! inset-0" />
          ) : (
            isProjectSlug(project.slug) && <ProjectCover slug={project.slug} className="absolute inset-0" />
          )}
        </Link>

        {/* Body */}
        <div className="p-5 @sm/card:p-6 @xl/card:p-8 space-y-3 @xl/card:self-center">
          <Badge variant={project.kind === 'prototype' ? 'info' : 'accent'}>{discipline}</Badge>

          <Link href={cardLink} className="block" onClick={() => trackEvent('portfolio_card_click', 'portfolio', title)}>
            <h3 className="type-h4 @xl/card:type-h3 text-[var(--foreground)] group-hover:text-[var(--project-accent)] transition-colors">
              {title}
            </h3>
          </Link>
          <p
            className={`type-body-sm text-[var(--muted-foreground)] measure-card ${
              flagship ? 'line-clamp-3 @xl/card:line-clamp-4' : 'line-clamp-3'
            }`}
          >
            {summary}
          </p>

          {/* Figures first, each with its source; then the non-numeric highlights.
              On a narrow card only the first is shown. */}
          {(project.metrics.length > 0 || project.highlights.length > 0) && (
            <ul className="flex flex-wrap gap-1.5 pt-1 max-sm:[&>li:nth-child(n+2)]:hidden">
              {project.metrics.map((metric) => (
                <li
                  key={metric.text.en}
                  data-source={metric.source}
                  className="inline-flex items-center gap-1.5 type-micro nums-tabular font-semibold px-2.5 py-1 rounded-lg bg-[var(--project-tint)] text-[var(--project-accent)]"
                >
                  {localize(metric.text, locale)}
                  <SourceTag source={metric.source} className="font-normal" />
                </li>
              ))}
              {project.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="type-micro px-2.5 py-1 rounded-lg surface-elevated text-[var(--muted-foreground)]"
                >
                  {highlight}
                </li>
              ))}
            </ul>
          )}

          {/* Running prototypes */}
          {project.prototypes && project.prototypes.length > 0 && (
            <div className="pt-1 flex flex-wrap gap-1.5">
              {project.prototypes.map((prototype) => (
                <Link
                  key={prototype.id}
                  href={prototypeHref(prototype, locale)}
                  className="inline-flex items-center gap-1.5 max-md:min-h-11 type-micro font-semibold px-2.5 py-1 rounded-lg surface-elevated hover:border-[var(--project-rule)] hover:text-[var(--project-accent)] transition-colors"
                >
                  <Icon name={PLATFORM_ICON[prototype.platform]} size="xs" />
                  <span>{prototype.label}</span>
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="mt-auto px-5 @sm/card:px-6 @xl/card:px-8 py-1 md:py-3 border-t border-[var(--border-subtle)]">
          <Link
            href={cardLink}
            className="inline-flex items-center gap-1.5 max-md:min-h-11 type-ui-label font-semibold text-[var(--project-accent)] hover:underline"
          >
            <span>{t('portfolioPage.explore')}</span>
            <Icon name="arrow_forward" size="xs" className="rtl-mirror" />
          </Link>
        </div>
      </div>
    </article>
  );
}
