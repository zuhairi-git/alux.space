'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@/design-system';
import Badge from '@/components/ui/Badge';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslations } from '@/hooks/useTranslations';
import { localizePath } from '@/i18n';
import { projectPath, prototypeHref } from '@/content/portfolio';
import { localize, type Project } from '@/content/schema';
import { useAnalyticsTracking } from '../../../seo/AnalyticsProvider';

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

  // Figures first, then the non-numeric highlights. A figure carries its
  // source so the chip can be labelled once decision D2 is settled.
  const chips = [
    ...project.metrics.map((metric) => ({
      text: localize(metric.text, locale),
      source: metric.source as string | undefined,
    })),
    ...project.highlights.map((text) => ({ text, source: undefined as string | undefined })),
  ];

  return (
    // The card is a size container: its layout follows its own width, not the
    // viewport, so it works one, two or three to a row. The slug switches on
    // the project's accent (src/design-system/projects.css).
    <article
      data-project={project.slug}
      className="@container/card h-full surface-panel rounded-3xl overflow-hidden flex flex-col justify-between group hover:border-[var(--project-accent)]/50 hover:-translate-y-0.5 transition-all duration-300"
    >
      {/* From 36rem wide the image sits beside the text. */}
      <div className="@xl/card:grid @xl/card:grid-cols-[2fr_3fr] @xl/card:items-stretch">
        {/* Image Header */}
        <Link
          href={cardLink}
          onClick={() => trackEvent('portfolio_card_click', 'portfolio', title)}
          className="block relative aspect-[16/10] @xl/card:aspect-auto @xl/card:min-h-60 w-full overflow-hidden bg-[var(--surface-2)]"
        >
          <Image
            src={project.cover}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 380px"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
          <div className="absolute top-3.5 start-3.5 flex flex-wrap gap-1.5">
            <Badge variant={project.kind === 'prototype' ? 'info' : 'accent'}>{discipline}</Badge>
          </div>
          {chips.length > 0 && (
            <div className="absolute bottom-3 inset-x-3.5 flex flex-wrap gap-1.5">
              {chips.map((chip) => (
                <span
                  key={chip.text}
                  data-source={chip.source}
                  className="type-micro nums-tabular font-semibold px-2.5 py-0.5 rounded-lg bg-black/65 backdrop-blur-md text-white border border-white/15"
                >
                  {chip.text}
                </span>
              ))}
            </div>
          )}
        </Link>

        {/* Body */}
        <div className="p-5 @sm/card:p-6 @xl/card:p-8 space-y-2.5 @xl/card:self-center">
          <Link href={cardLink} className="block">
            <h3 className="type-h4 @xl/card:type-h3 text-[var(--foreground)] group-hover:text-[var(--project-accent)] transition-colors">
              {title}
            </h3>
          </Link>
          <p className="type-body-sm text-[var(--muted-foreground)] measure-card line-clamp-3 @xl/card:line-clamp-4">
            {summary}
          </p>

          {/* Direct App Pills if available */}
          {project.prototypes && project.prototypes.length > 0 && (
            <div className="pt-2 flex flex-wrap gap-1.5">
              {project.prototypes.map((prototype) => (
                <Link
                  key={prototype.id}
                  href={prototypeHref(prototype, locale)}
                  className="inline-flex items-center gap-1 max-md:min-h-11 type-micro font-semibold px-2.5 py-1 rounded-lg surface-elevated hover:border-[var(--primary)]/50 hover:text-[var(--primary)] transition-colors"
                >
                  <span>{prototype.label}</span>
                  <Icon name="open_in_new" size="xs" />
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="px-5 @sm/card:px-6 @xl/card:px-8 pb-5 pt-3 max-md:py-1 border-t border-[var(--border-subtle)] flex items-center justify-between type-micro font-semibold text-[var(--primary)]">
        <Link href={cardLink} className="inline-flex items-center gap-1.5 max-md:min-h-11 hover:underline">
          <span>{t('portfolioPage.explore')}</span>
          <Icon name="arrow_forward" size="xs" className="rtl-mirror" />
        </Link>
      </div>
    </article>
  );
}
