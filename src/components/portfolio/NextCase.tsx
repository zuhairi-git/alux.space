import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/Icon';
import { projectPath, publishedProjects } from '@/content/portfolio';
import { localize } from '@/content/schema';
import { localizePath } from '@/i18n';
import { getTranslation } from '@/utils/translations';
import ProjectCover from './ProjectCover';
import type { ProjectSlug } from './ProjectScope';

/**
 * NextCase — where to go after the last chapter: the next published study in
 * the order the hub shows them, in that project's own colours.
 */
export default function NextCase({ slug, locale }: { slug: ProjectSlug; locale: string }) {
  const index = publishedProjects.findIndex((project) => project.slug === slug);
  const next = publishedProjects[(index + 1) % publishedProjects.length];
  if (!next || next.slug === slug) return null;

  return (
    <nav aria-label={getTranslation(locale, 'caseStudy.next')} className="max-w-5xl mx-auto">
      <Link
        href={localizePath(projectPath(next), locale)}
        data-project={next.slug}
        className="group surface-panel rounded-3xl max-sm:rounded-2xl overflow-hidden grid grid-cols-1 sm:grid-cols-[2fr_3fr] hover:border-[var(--project-rule)] transition-colors"
      >
        <ProjectCover slug={next.slug as ProjectSlug} className="relative aspect-[16/9] sm:aspect-auto sm:min-h-52" />
        <span className="p-6 sm:p-8 space-y-2 self-center">
          <span className="block editorial-kicker">{getTranslation(locale, 'caseStudy.next')}</span>
          <span className="flex items-center gap-3 type-h3 text-[var(--foreground)] group-hover:text-[var(--project-accent)] transition-colors">
            <span>{localize(next.title, locale)}</span>
            <Icon name="arrow_forward" size="sm" className="rtl-mirror shrink-0" />
          </span>
          <span className="block type-body-sm measure-card text-[var(--muted-foreground)] line-clamp-3">
            {localize(next.summary, locale)}
          </span>
        </span>
      </Link>
    </nav>
  );
}
