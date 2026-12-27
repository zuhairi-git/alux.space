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
import CaseWalk from './door/CaseWalk';
import { doorPicture } from './door/pictures';
import type { ProjectSlug } from './ProjectScope';

export interface HeroAction {
  label: string;
  /** A route, an address, or `#chapter` for a chapter of this page. */
  href: string;
}

interface CaseStudyHeroProps {
  slug: ProjectSlug;
  study: Pick<CaseStudy, 'title' | 'subtitle' | 'appIcon'>;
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

/**
 * The opening of a case study: its name on the wall, and beside it a door with the picture of
 * the study behind it. What the visitor can do first is a button, the rest are quiet links.
 */
export default function CaseStudyHero({ slug, study, actions, locale, language }: CaseStudyHeroProps) {
  const picture = doorPicture(slug);
  if (!picture) return null;
  return (
    <CaseWalk picture={picture} name={stripMarks(study.title)}>
      <ArrowLink back href={localizePath('/portfolio', locale)} className="case-back">
        {getTranslation(locale, 'caseStudy.back')}
      </ArrowLink>
      <div {...language}>
        <div className="case-name">
          {study.appIcon && <Image src={study.appIcon} alt="" width={96} height={96} priority className="case-icon" />}
          <h1 className="case-title" style={fillTitle(study.title, { height: 58, low: 48, least: '3rem' })}>
            {marked(study.title, { animate: true })}
          </h1>
        </div>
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
    </CaseWalk>
  );
}
