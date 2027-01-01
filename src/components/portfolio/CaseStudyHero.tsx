import React from 'react';
import Image from 'next/image';
import ArrowLink from '@/components/ui/ArrowLink';
import { getButtonClassName } from '@/components/ui/button-classes';
import Link from 'next/link';
import type { CaseStudy } from '@/content/schema';
import { localizePath } from '@/i18n';
import { marked, stripMarks } from '@/utils/marked';
import { fillTitle } from '@/utils/title-size';
import { getTranslation } from '@/utils/translations';
import CasePicture from './CasePicture';
import CaseVideo from './CaseVideo';
import { casePicture } from './pictures';
import type { ProjectSlug } from './ProjectScope';

export interface HeroAction {
  label: string;
  /** A route, an address, or `#chapter` for a chapter of this page. */
  href: string;
}

interface CaseStudyHeroProps {
  slug: ProjectSlug;
  study: Pick<CaseStudy, 'title' | 'subtitle' | 'appIcon' | 'chapters' | 'actions'>;
  /** The first is the main one. */
  actions: HeroAction[];
  /** Language of the page, which can differ from the study's. */
  locale: string;
  /** Language and direction of the study, where they are not those of the page. */
  language?: { lang: string; dir: 'ltr' | 'rtl' };
}

function ActionLink({ action, main }: { action: HeroAction; main: boolean }) {
  const leaves = !/^[/#]/.test(action.href);
  const out = leaves ? { target: '_blank', rel: 'noopener noreferrer' } : {};
  if (!main) {
    return (
      <ArrowLink href={action.href} {...out} className="type-body">
        {action.label}
      </ArrowLink>
    );
  }
  const className = getButtonClassName({ size: 'lg' });
  if (action.href.startsWith('/')) {
    return (
      <Link href={action.href} className={className}>
        {action.label}
      </Link>
    );
  }
  return (
    <a href={action.href} {...out} className={className}>
      {action.label}
    </a>
  );
}

/** What the study says about the picture. One that only sets the mood has nothing to add to the title. */
const altOf = (src: string, { chapters }: CaseStudyHeroProps['study']) =>
  chapters.flatMap(({ blocks }) => blocks.flatMap((block) => (block.type === 'gallery' ? block.items : []))).find((item) => item.src === src)?.alt;

/**
 * The opening of a case study: its name across the page, and under it what it is about beside
 * its picture. What the visitor can do first is a button, the rest are quiet links.
 * A study with a video shows it in a phone that stands beside both.
 */
export default function CaseStudyHero({ slug, study, actions, locale, language }: CaseStudyHeroProps) {
  const picture = casePicture(slug);
  const { video } = study.actions;
  return (
    <header id="start" data-marker={stripMarks(study.title)} className={video ? 'case-top case-top--video' : 'case-top'}>
      <ArrowLink back href={localizePath('/portfolio', locale)} className="case-back">
        {getTranslation(locale, 'caseStudy.back')}
      </ArrowLink>
      <div className="case-name" {...language}>
        {study.appIcon && <Image src={study.appIcon} alt="" width={96} height={96} priority className="case-icon" />}
        <h1 className="case-title" style={fillTitle(study.title, { height: 24, low: 34, least: '3rem' })}>
          {marked(study.title, { animate: true })}
        </h1>
      </div>
      <div className="case-about" {...language}>
        <p className="case-subtitle">{study.subtitle}</p>
        {actions.length > 0 && (
          <ul className="case-ways">
            {actions.map((action, index) => (
              <li key={action.href}>
                <ActionLink action={action} main={index === 0} />
              </li>
            ))}
          </ul>
        )}
      </div>
      {video && (
        <CaseVideo
          href={video.href}
          poster={`/images/portfolio/${slug}/video.jpg`}
          label={`${getTranslation(locale, 'caseStudy.playVideo')}: ${stripMarks(study.title)}`}
        />
      )}
      {picture && (
        <CasePicture picture={picture} alt={altOf(picture.src, study)} lang={language?.lang} sizes="(max-width: 1023px) 100vw, 62vw" priority />
      )}
    </header>
  );
}
