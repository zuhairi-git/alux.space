import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/Icon';
import Tabs from '@/components/ui/Tabs';
import { getButtonClassName } from '@/components/ui/button-classes';
import { SourceTag } from '@/components/portfolio/MetricBlock';
import ProjectPreview from '@/components/portfolio/ProjectPreview';
import { getProject } from '@/content/portfolio';
import { localize } from '@/content/schema';
import type { FlagshipEcosystem, HomeLocaleCopy } from '@/data/homeCopy';
import { localizePath } from '@/i18n';
import SectionHead from './SectionHead';

function FlagshipPanel({
  flagship,
  copy,
  locale,
}: {
  flagship: FlagshipEcosystem;
  copy: HomeLocaleCopy;
  locale: string;
}) {
  const slug = flagship.caseStudyHref.split('/').pop() ?? '';
  const project = getProject(slug);

  return (
    <article
      data-project={slug}
      className="surface-panel rounded-3xl max-sm:rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12"
    >
      <div className="order-2 lg:order-1 lg:col-span-7 p-6 sm:p-8 lg:p-10 space-y-6">
        <div className="space-y-2">
          <p className="type-micro text-[var(--project-accent)]">{flagship.kicker}</p>
          <h3 className="type-h3">{flagship.title}</h3>
          <p className="type-body text-[var(--muted-foreground)] measure-reading">{flagship.thesis}</p>
        </div>

        <dl className="grid grid-cols-3 gap-3 border-y border-[var(--border-subtle)] py-4">
          {flagship.metrics.map((metric) => (
            <div key={metric.label} className="min-w-0 flex flex-col-reverse justify-end gap-0.5">
              <dt className="type-micro text-[var(--muted-foreground)] max-sm:wrap-anywhere max-sm:hyphens-auto">
                {metric.label}
              </dt>
              <dd className="type-h3 nums-tabular text-[var(--project-accent)]">
                <bdi>{metric.value}</bdi>
              </dd>
              {metric.source && (
                <dd className="order-first mt-1">
                  <SourceTag source={metric.source} className="text-[var(--muted-foreground)]" />
                </dd>
              )}
            </div>
          ))}
        </dl>

        <ul className="space-y-2">
          {flagship.highlights.map((highlight) => (
            <li key={highlight} className="flex items-start gap-2.5 type-body-sm">
              <Icon name="check" size="sm" className="mt-0.5 shrink-0 text-[var(--project-accent)]" />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>

        <div className="space-y-4">
          <div className="flex flex-wrap gap-2.5">
            {flagship.platforms.map((platform) => (
              <Link
                key={platform.id}
                href={platform.external ? platform.href : localizePath(platform.href, locale)}
                className={getButtonClassName({ variant: 'secondary', className: 'gap-2 rounded-xl' })}
              >
                <Icon name={platform.icon} size="sm" />
                <span>{platform.label}</span>
              </Link>
            ))}
          </div>
          <Link
            href={localizePath(flagship.caseStudyHref, locale)}
            className="inline-flex items-center gap-2 max-md:min-h-11 type-ui-label font-semibold text-[var(--project-accent)] hover:underline"
          >
            <span>{copy.flagshipReadCase}</span>
            <Icon name="arrow_forward" size="xs" className="rtl-mirror" />
          </Link>
        </div>
      </div>

      {project && (
        <ProjectPreview
          project={project}
          alt={flagship.platforms.map((platform) => platform.label).join(', ')}
          className="order-1 lg:order-2 lg:col-span-5 aspect-[4/3] lg:aspect-auto lg:min-h-full"
        />
      )}
    </article>
  );
}

/** The three flagship products, shown by their running prototypes. */
export default function FlagshipStage({ copy, locale }: { copy: HomeLocaleCopy; locale: string }) {
  return (
    <section
      id="flagship-ecosystems"
      className="py-16 md:py-24 border-y border-[var(--border-subtle)] bg-[var(--surface-1)]/60"
    >
      <div className="container mx-auto px-4 max-w-6xl">
        <SectionHead kicker={copy.flagshipKicker} title={copy.flagshipTitle} subtitle={copy.flagshipSubtitle} />
        <Tabs
          variant="pill"
          label={copy.flagshipTitle}
          tabs={copy.flagships.map((flagship) => {
            const project = getProject(flagship.caseStudyHref.split('/').pop() ?? '');
            return {
              key: flagship.id,
              label: project ? localize(project.title, locale) : flagship.title,
              content: <FlagshipPanel flagship={flagship} copy={copy} locale={locale} />,
            };
          })}
        />
      </div>
    </section>
  );
}
