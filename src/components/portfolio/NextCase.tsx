import React from 'react';
import Link from 'next/link';
import { projectPath, publishedProjects } from '@/content/portfolio';
import { localize } from '@/content/schema';
import { localizePath } from '@/i18n';
import { fillTitle } from '@/utils/title-size';
import { getTranslation } from '@/utils/translations';
import type { ProjectSlug } from './ProjectScope';

/**
 * NextCase — where to go after the last chapter: the next published study in
 * the order the hub shows them, on a band of highlighter as wide as the page.
 */
export default function NextCase({ slug, locale }: { slug: ProjectSlug; locale: string }) {
  const index = publishedProjects.findIndex((project) => project.slug === slug);
  const next = publishedProjects[(index + 1) % publishedProjects.length];
  if (!next || next.slug === slug) return null;

  const label = getTranslation(locale, 'caseStudy.next');
  const title = localize(next.title, locale);

  return (
    <nav aria-label={label} className="mt-[var(--section-gap)]">
      <Link
        href={localizePath(projectPath(next), locale)}
        // Focus is drawn inside the band, in ink: the page's own ring is yellow on dark paper.
        className="group rule-t-strong block bg-[var(--mark)] px-page pt-5 pb-10 text-[var(--mark-ink)] [--focus-ring:var(--mark-ink)] focus-visible:-outline-offset-8! lg:pb-14"
      >
        <span className="block type-lead">{label}</span>
        <span className="@container block">
          <span
            className="block type-title underline decoration-[0.045em] underline-offset-[0.1em] group-hover:decoration-[0.09em]"
            style={fillTitle(title, 32)}
          >
            {title}
          </span>
        </span>
      </Link>
    </nav>
  );
}
