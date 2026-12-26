'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { getButtonClassName } from '@/components/ui/button-classes';
import Icon from '@/components/ui/Icon';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslations } from '@/hooks/useTranslations';
import { localizePath } from '@/i18n';
import ProjectCover from './ProjectCover';
import { useProject } from './ProjectScope';

export interface HeroAction {
  label: string;
  icon: string;
  onClick?: () => void;
  /** A route, an address, or `#chapter` for a chapter of this page. */
  href?: string;
  variant?: 'primary' | 'secondary' | 'cosmic' | 'prototype';
}

interface CaseStudyHeroProps {
  title: string;
  subtitle: string;
  /** Store icon of the product, shown in place of the generated cover. */
  appIcon?: string;
  /** Photograph used only when the hero is rendered outside a ProjectScope. */
  image: string;
  tags?: string[];
  actions?: HeroAction[];
  meta?: { label: string; value: string; icon: string }[];
}

/**
 * CaseStudyHero — the opening of a case study.
 *
 * The title sits on a plain surface, in the theme's own text colour, beside
 * the project's generated cover. Nothing is set over a photograph, so the
 * title has the same contrast in every theme (strategy §4.5).
 */
export default function CaseStudyHero({
  title,
  subtitle,
  appIcon,
  image,
  tags,
  actions = [],
  meta = [],
}: CaseStudyHeroProps) {
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const project = useProject();

  return (
    <header className="mb-14 space-y-8">
      {/* Breadcrumb Back Link */}
      <nav aria-label={t('caseStudy.back')}>
        <Link
          href={localizePath('/portfolio', locale)}
          className="inline-flex items-center gap-2 max-md:min-h-11 type-ui-label text-[var(--muted-foreground)] hover:text-[var(--project-accent)] transition-colors"
        >
          <Icon name="arrow_back" size="xs" className="rtl-mirror" />
          <span>{t('caseStudy.back')}</span>
        </Link>
      </nav>

      <div className="surface-panel rounded-3xl max-sm:rounded-2xl overflow-hidden border-[var(--border-strong)] grid grid-cols-1 lg:grid-cols-12">
        <div className="order-2 lg:order-1 lg:col-span-7 p-6 sm:p-10 lg:p-12 space-y-4 self-center">
          {tags && tags.length > 0 && (
            <ul className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <li
                  key={tag}
                  className="type-micro px-2.5 py-1 rounded-full bg-[var(--project-tint)] text-[var(--project-accent)]"
                >
                  {tag}
                </li>
              ))}
            </ul>
          )}

          <h1 className="type-h1 project-title text-[var(--foreground)]">{title}</h1>

          <p className="type-lead measure-lead text-[var(--muted-foreground)]">{subtitle}</p>

          {actions.length > 0 && (
            <div className="pt-2 flex flex-wrap gap-3">
              {actions.map((action, i) => {
                const variant =
                  action.variant === 'cosmic' || action.variant === 'prototype' || action.variant === 'primary'
                    ? ('primary' as const)
                    : ('secondary' as const);
                const icon = <Icon name={action.icon} size="sm" />;

                // A link that looks like a button is one element, not a button
                // inside a link, so it is announced and focused once.
                if (action.href) {
                  const className = getButtonClassName({ variant, className: 'rounded-xl' });
                  const content = (
                    <>
                      {icon}
                      <span>{action.label}</span>
                    </>
                  );
                  if (action.href.startsWith('/')) {
                    return (
                      <Link key={i} href={action.href} className={className}>
                        {content}
                      </Link>
                    );
                  }
                  const external = !action.href.startsWith('#');
                  return (
                    <a
                      key={i}
                      href={action.href}
                      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className={className}
                    >
                      {content}
                    </a>
                  );
                }

                return (
                  <Button
                    key={i}
                    variant={variant}
                    leftIcon={icon}
                    onClick={action.onClick}
                    className="rounded-xl"
                  >
                    {action.label}
                  </Button>
                );
              })}
            </div>
          )}
        </div>

        <div className="order-1 lg:order-2 lg:col-span-5 relative aspect-[16/9] lg:aspect-auto lg:min-h-80">
          {appIcon ? (
            // A shipped product shows its own store icon on the project's wash.
            <div data-project={project ?? undefined} className="absolute inset-0 bg-[var(--surface-2)]">
              <div className="absolute inset-0 bg-[var(--project-tint)] flex items-center justify-center p-8">
                <Image
                  src={appIcon}
                  alt=""
                  width={224}
                  height={224}
                  priority
                  className="h-32 w-32 sm:h-44 sm:w-44 lg:h-56 lg:w-56 rounded-[22%] shadow-2xl ring-1 ring-black/5"
                />
              </div>
            </div>
          ) : project ? (
            <ProjectCover slug={project} className="absolute inset-0" />
          ) : (
            <Image
              src={image}
              alt=""
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 480px"
              className="object-cover"
            />
          )}
        </div>
      </div>

      {/* Executive Metadata Strip */}
      {meta.length > 0 && (
        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {meta.map((item, i) => (
            <div key={i} className="surface-panel rounded-2xl p-4 flex items-start gap-3">
              <span className="h-9 w-9 rounded-xl bg-[var(--project-tint)] text-[var(--project-accent)] flex items-center justify-center shrink-0">
                <Icon name={item.icon} size="sm" />
              </span>
              <div className="min-w-0">
                <dt className="type-micro text-[var(--muted-foreground)]">{item.label}</dt>
                <dd className="type-body-sm font-semibold text-[var(--foreground)] mt-0.5 wrap-anywhere">
                  {item.value}
                </dd>
              </div>
            </div>
          ))}
        </dl>
      )}

      {/* Until each figure has a confirmed source (decision D2), the study says so once, up front. */}
      <p className="flex items-start gap-2 type-caption text-[var(--muted-foreground)]">
        <Icon name="info" size="xs" className="mt-0.5 shrink-0" />
        <span>{t('caseStudy.figuresNote')}</span>
      </p>
    </header>
  );
}
