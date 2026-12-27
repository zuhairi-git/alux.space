import React from 'react';
import Link from 'next/link';
import { projectPath, publishedProjects } from '@/content/portfolio';
import { localize } from '@/content/schema';
import { localizePath } from '@/i18n';
import { fillTitle } from '@/utils/title-size';
import { getTranslation } from '@/utils/translations';
import CasePicture from './CasePicture';
import { casePicture } from './pictures';
import type { ProjectSlug } from './ProjectScope';

/**
 * Where to go after the last chapter: the next published study in the order the hub shows
 * them, with its name and its picture.
 */
export default function NextCase({ slug, locale }: { slug: ProjectSlug; locale: string }) {
  const index = publishedProjects.findIndex((project) => project.slug === slug);
  const next = publishedProjects[(index + 1) % publishedProjects.length];
  const picture = next && casePicture(next.slug as ProjectSlug);
  if (!picture || next.slug === slug) return null;

  const label = getTranslation(locale, 'caseStudy.next');
  const title = localize(next.title, locale);

  return (
    <nav aria-label={label} className="case-next">
      <Link href={localizePath(projectPath(next), locale)} className="case-next-link">
        <span className="case-next-words">
          <span className="case-next-label">{label}</span>
          <span className="case-next-name" style={fillTitle(title, { height: 60, low: 50, least: '2.75rem' })}>
            {title}
          </span>
          <svg className="quiet-link__arrow" viewBox="0 0 29 14" aria-hidden="true">
            <path d="M0 7h27.5M21.5 1l6 6-6 6" />
          </svg>
        </span>
        <CasePicture picture={picture} sizes="(max-width: 767px) 100vw, 55vw" />
      </Link>
    </nav>
  );
}
