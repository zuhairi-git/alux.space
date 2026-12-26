import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/ui/Icon';
import type { CaseStudy } from '@/content/schema';
import { getLocaleConfig, localizePath } from '@/i18n';
import { marked } from '@/utils/marked';
import { fillTitle } from '@/utils/title-size';
import { getTranslation } from '@/utils/translations';
import { listText } from './list-text';

export interface HeroAction {
  label: string;
  /** A route, an address, or `#chapter` for a chapter of this page. */
  href: string;
}

interface CaseStudyHeroProps {
  study: Pick<CaseStudy, 'title' | 'subtitle' | 'appIcon' | 'roles' | 'facts'>;
  /** The first is the main one. */
  actions: HeroAction[];
  /** Language of the page, which can differ from the study's. */
  locale: string;
}

function ActionLink({ action }: { action: HeroAction }) {
  const className = 'link type-lead font-semibold inline-block py-1.5';
  if (action.href.startsWith('/')) {
    return (
      <Link href={action.href} className={className}>
        {action.label}
      </Link>
    );
  }
  const external = !action.href.startsWith('#');
  return (
    <a
      href={action.href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={className}
    >
      {action.label}
    </a>
  );
}

/**
 * CaseStudyHero — the opening of a case study: its name as large as the page
 * is wide, a rule, what it is with the way in, and the facts in ruled columns.
 */
export default function CaseStudyHero({ study, actions, locale }: CaseStudyHeroProps) {
  const t = (key: string) => getTranslation(locale, key);
  const page = { lang: locale, dir: getLocaleConfig(locale).dir };
  const roles = listText(study.roles);
  const hasRolesFact = study.facts.some((fact) => fact.value === roles);

  return (
    <header>
      <nav aria-label={t('caseStudy.back')} {...page}>
        <Link
          href={localizePath('/portfolio', locale)}
          className="inline-flex min-h-11 items-center gap-2 type-body-sm"
        >
          <Icon name="arrow_back" size="xs" className="rtl-mirror" />
          <span className="mark-sweep">{t('caseStudy.back')}</span>
        </Link>
      </nav>

      <div className="@container pt-4 pb-8 lg:pb-10">
        <h1 className="type-title -ms-[0.04em]" style={fillTitle(study.title)}>
          {marked(study.title, { animate: true })}
        </h1>
      </div>

      <div className="rule-t-strong flex flex-wrap items-start gap-x-14 gap-y-5 pt-4">
        {study.appIcon && (
          <Image src={study.appIcon} alt="" width={112} height={112} priority className="size-20 lg:size-28" />
        )}
        <div className="min-w-0 max-w-[46rem] flex-1 basis-80 space-y-1">
          <p className="type-lead">{study.subtitle}</p>
          {roles && !hasRolesFact && <p className="type-body-sm text-[var(--muted-foreground)]">{roles}</p>}
        </div>
        {actions.length > 0 && (
          <ul className="-mt-1.5 flex flex-wrap gap-x-9 lg:ms-auto">
            {actions.map((action) => (
              <li key={action.href}>
                <ActionLink action={action} />
              </li>
            ))}
          </ul>
        )}
      </div>

      {study.facts.length > 0 && (
        <dl className="mt-8 grid gap-x-8 sm:grid-cols-2 xl:grid-cols-4">
          {study.facts.map((fact) => (
            <div key={fact.label} className="rule-t pt-3 pb-5 type-body-sm">
              <dt className="text-[var(--muted-foreground)]">{fact.label}</dt>
              <dd className="wrap-anywhere">{fact.value}</dd>
            </div>
          ))}
        </dl>
      )}

      {/* Until each figure has a confirmed source (decision D2), the study says so once, up front. */}
      <p {...page} className="type-body-sm text-[var(--muted-foreground)]">
        {t('caseStudy.figuresNote')}
      </p>
    </header>
  );
}
