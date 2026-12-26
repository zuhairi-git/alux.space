'use client';

import React from 'react';
import Image from 'next/image';
import Navigation from '@/components/Navigation';
import Icon from '@/components/ui/Icon';
import Prose from '@/components/ui/Prose';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslations } from '@/hooks/useTranslations';
import { getProject, prototypeHref } from '@/content/portfolio';
import { getCaseStudy } from '@/content/portfolio/studies';
import type { Persona, Project, StudyBlock } from '@/content/schema';
import CaseStudyHero from './CaseStudyHero';
import CaseStudySection from './CaseStudySection';
import ChapterRail from './ChapterRail';
import InteractivePrototypeStage, { type PrototypeVariantSpec } from './InteractivePrototypeStage';
import MetricBlock from './MetricBlock';
import type { ProjectSlug } from './ProjectScope';

/**
 * CaseStudyArticle — renders a case study from content.
 *
 * The study is a brief and a list of chapters made of typed blocks
 * (src/content/schema.ts). This component decides how each block looks, so
 * every study that is written as content shares one anatomy, one type scale
 * and one set of components, and differs only through its project identity.
 */

function PersonaCard({ persona, labels }: { persona: Persona; labels: Extract<StudyBlock, { type: 'personas' }>['labels'] }) {
  const columns: [string, string[]][] = [
    [labels.needs, persona.needs],
    [labels.goals, persona.goals],
    [labels.painPoints, persona.painPoints],
  ];

  return (
    <article className="surface-panel rounded-3xl max-sm:rounded-2xl overflow-hidden flex flex-col md:flex-row">
      <div className="relative w-full md:w-56 shrink-0 aspect-[4/3] md:aspect-auto bg-[var(--surface-2)]">
        <Image
          src={persona.photo}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 224px"
          className="object-cover"
        />
      </div>

      <div className="flex-1 p-6 md:p-8 space-y-5">
        <div>
          <h3 className="type-h3">{persona.name}</h3>
          <p className="type-caption text-[var(--muted-foreground)] mt-1">{persona.role}</p>
        </div>

        <p className="type-body-sm text-[var(--muted-foreground)] pb-5 border-b border-[var(--border-subtle)]">
          <span className="font-semibold text-[var(--foreground)]">{labels.traits}</span>{' '}
          {persona.traits.join(' · ')}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {columns.map(([label, items]) => (
            <div key={label} className="border-s-2 border-[var(--project-rule)] ps-4">
              <h4 className="type-micro text-[var(--project-accent)] mb-2">{label}</h4>
              <ul className="space-y-1.5">
                {items.map((item) => (
                  <li key={item} className="type-body-sm text-[var(--muted-foreground)]">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}

function Block({ block, project, locale }: { block: StudyBlock; project: Project; locale: string }) {
  switch (block.type) {
    case 'prose':
      return (
        <Prose>
          {block.paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className={block.lead && index === 0 ? 'type-lead text-[var(--foreground)]' : undefined}
            >
              {paragraph}
            </p>
          ))}
        </Prose>
      );

    case 'heading':
      return <h3 className="type-h3 pt-6">{block.text}</h3>;

    case 'list':
      return (
        <Prose>
          <ul>
            {block.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Prose>
      );

    case 'features':
      return (
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {block.items.map((item) => (
            <li key={item.title} className="surface-panel rounded-2xl p-5 flex items-start gap-4">
              <span className="h-10 w-10 shrink-0 rounded-xl flex items-center justify-center bg-[var(--project-tint)] text-[var(--project-accent)]">
                <Icon name={item.icon} size="sm" />
              </span>
              <div className="space-y-1">
                <h4 className="type-h4">{item.title}</h4>
                {item.text && (
                  <p className="type-body-sm measure-card text-[var(--muted-foreground)]">{item.text}</p>
                )}
              </div>
            </li>
          ))}
        </ul>
      );

    case 'chips':
      return (
        <ul className="flex flex-wrap gap-2.5">
          {block.items.map((item) => (
            <li
              key={item.label}
              className="surface-elevated rounded-xl px-3.5 py-2 flex items-center gap-2.5 type-body-sm"
            >
              <Icon name={item.icon} size="sm" className="text-[var(--project-accent)]" />
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
      );

    case 'note':
      return (
        <div className="border-s-2 border-[var(--project-accent)] ps-4 space-y-1">
          <p className="type-micro text-[var(--muted-foreground)]">{block.label}</p>
          <p className="type-body measure-reading">{block.text}</p>
        </div>
      );

    case 'personas':
      return (
        <div className="space-y-6">
          {block.items.map((persona) => (
            <PersonaCard key={persona.name} persona={persona} labels={block.labels} />
          ))}
        </div>
      );

    case 'metrics':
      return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {block.items.map((metric) => (
            <MetricBlock key={metric.label} value={metric.value} label={metric.label} source={metric.source} />
          ))}
        </div>
      );

    case 'gallery': {
      const portrait = block.orientation === 'portrait';
      // Phones sit four across, or three when that fills the rows evenly.
      const columns = !portrait
        ? 'grid-cols-1 md:grid-cols-2'
        : block.items.length % 3 === 0 && block.items.length % 4 !== 0
          ? 'grid-cols-2 md:grid-cols-3'
          : 'grid-cols-2 md:grid-cols-4';
      return (
        <ul className={`grid gap-4 ${columns}`}>
          {block.items.map((item) => (
            <li key={item.src} className={!portrait && item.wide ? 'md:col-span-2' : undefined}>
              <figure className="space-y-2">
                <div
                  className="relative overflow-hidden rounded-2xl surface-panel"
                  style={{ aspectRatio: block.ratio ?? (portrait ? '9/16' : '16/9') }}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes={
                      portrait
                        ? '(max-width: 768px) 50vw, 270px'
                        : item.wide
                          ? '(max-width: 1200px) 100vw, 1140px'
                          : '(max-width: 768px) 100vw, 560px'
                    }
                    className="object-cover"
                  />
                </div>
                {item.caption && (
                  <figcaption className="type-caption text-[var(--muted-foreground)]">{item.caption}</figcaption>
                )}
              </figure>
            </li>
          ))}
        </ul>
      );
    }

    case 'stage': {
      const variants: PrototypeVariantSpec[] = (project.prototypes ?? []).map((prototype) => {
        const href = prototypeHref(prototype, locale);
        return {
          id: prototype.id,
          label: block.labels[prototype.id] ?? prototype.label,
          badge: block.badges[prototype.id] ?? prototype.label,
          href,
          embedUrl: `${href}?embed=1`,
          kind: prototype.platform === 'web' ? 'desktop' : prototype.platform,
          highlights: block.notes[prototype.id] ?? [],
        };
      });
      return <InteractivePrototypeStage variants={variants} subtitle={block.intro} />;
    }
  }
}

export default function CaseStudyArticle({ slug }: { slug: ProjectSlug }) {
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const project = getProject(slug);
  const found = getCaseStudy(slug, locale);
  if (!project || !found) return null;

  const { study, translated } = found;
  const stageChapter = study.chapters.find((chapter) =>
    chapter.blocks.some((block) => block.type === 'stage')
  );

  const actions = [
    ...(study.actions.store
      ? [
          {
            label: study.actions.store.label,
            icon: 'store',
            href: study.actions.store.href,
            variant: 'primary' as const,
          },
        ]
      : []),
    ...(stageChapter && study.actions.prototype
      ? [
          {
            label: study.actions.prototype,
            icon: 'play_circle',
            variant: 'prototype' as const,
            onClick: () =>
              document.getElementById(stageChapter.key)?.scrollIntoView({ behavior: 'smooth' }),
          },
        ]
      : []),
    ...(study.actions.designSystem
      ? [
          {
            label: study.actions.designSystem,
            icon: 'design_services',
            href: '/design/',
            variant: 'secondary' as const,
          },
        ]
      : []),
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <ChapterRail />

      <main id="main-content" className="pt-10 lg:pt-32 pb-16" lang={translated ? undefined : 'en'}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          {!translated && (
            <p className="mb-6 p-4 rounded-2xl surface-panel flex items-center gap-3 type-body-sm text-[var(--muted-foreground)]">
              <Icon name="info" size="sm" tone="primary" />
              <span>{t('caseStudy.fallbackNotice')}</span>
            </p>
          )}

          <CaseStudyHero
            title={study.title}
            subtitle={study.subtitle}
            appIcon={study.appIcon}
            image={project.cover}
            tags={study.roles}
            actions={actions}
            meta={study.facts}
          />

          {study.chapters.map((chapter, index) => (
            <CaseStudySection
              key={chapter.key}
              id={chapter.key}
              title={chapter.title}
              number={index + 1}
              icon={chapter.icon}
            >
              <div className="space-y-6">
                {chapter.blocks.map((block, blockIndex) => (
                  <Block key={blockIndex} block={block} project={project} locale={locale} />
                ))}
              </div>
            </CaseStudySection>
          ))}
        </div>
      </main>
    </div>
  );
}
