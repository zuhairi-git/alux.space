import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/Icon';
import { publishedProjects } from '@/content/portfolio';
import type { HomeLocaleCopy } from '@/data/homeCopy';
import { localizePath } from '@/i18n';
import SectionHead from './SectionHead';

export default function SelectedStudies({ copy, locale }: { copy: HomeLocaleCopy; locale: string }) {
  return (
    <section className="container mx-auto px-4 max-w-6xl py-16 md:py-24">
      <SectionHead
        kicker={copy.strategicKicker}
        title={copy.strategicTitle}
        subtitle={copy.strategicSubtitle}
        action={
          <Link
            href={localizePath('/portfolio', locale)}
            className="inline-flex items-center gap-2 max-md:min-h-11 type-ui-label font-semibold text-[var(--primary)] hover:underline"
          >
            <span>{copy.strategicViewAll.replace('{{count}}', String(publishedProjects.length))}</span>
            <Icon name="arrow_forward" size="xs" className="rtl-mirror" />
          </Link>
        }
      />

      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {copy.strategicItems.map((item) => (
          <li key={item.slug} data-project={item.slug.split('/').pop()}>
            <Link
              href={localizePath(item.slug, locale)}
              className="group h-full surface-panel rounded-2xl p-6 flex flex-col justify-between hover:border-[var(--project-rule)] hover:-translate-y-0.5 transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="h-10 w-10 rounded-xl bg-[var(--project-tint)] text-[var(--project-accent)] flex items-center justify-center">
                    <Icon name={item.icon} size="sm" />
                  </span>
                  <span className="type-micro px-2.5 py-1 rounded-lg bg-[var(--surface-2)] border border-[var(--border-subtle)] text-[var(--muted-foreground)]">
                    {item.badge}
                  </span>
                </div>
                <p className="type-micro text-[var(--project-accent)] mb-1.5">{item.kicker}</p>
                <h3 className="type-h4 mb-2 group-hover:text-[var(--project-accent)] transition-colors">
                  {item.title}
                </h3>
                <p className="type-body-sm text-[var(--muted-foreground)]">{item.summary}</p>
              </div>
              <div className="mt-5 pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between type-micro font-semibold text-[var(--project-accent)]">
                <span>{copy.flagshipReadCase}</span>
                <Icon name="arrow_forward" size="xs" className="rtl-mirror" />
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
