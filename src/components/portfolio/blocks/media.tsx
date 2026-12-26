import React from 'react';
import Image from 'next/image';
import { prototypeHref } from '@/content/portfolio';
import type { Project, StudyBlock } from '@/content/schema';
import { getTranslation } from '@/utils/translations';
import DemoSlot from '../demos';
import InteractivePrototypeStage, { type PrototypeVariantSpec } from '../InteractivePrototypeStage';
import { rich } from './rich';

type Of<T extends StudyBlock['type']> = Extract<StudyBlock, { type: T }>;

export function GalleryBlock({ block }: { block: Of<'gallery'> }) {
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

export function StageBlock({ block, project, locale }: { block: Of<'stage'>; project: Project; locale: string }) {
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

/** The frame every demo sits in: what it is, what to try, then the demo. */
export function DemoBlock({ block, locale }: { block: Of<'demo'>; locale: string }) {
  return (
    <section
      aria-label={block.title}
      data-demo={block.id}
      className="@container/demo surface-panel rounded-3xl max-sm:rounded-2xl p-5 sm:p-8 space-y-6 border-[var(--project-rule)]"
    >
      <header className="space-y-1.5 pb-5 border-b border-[var(--border-subtle)]">
        <p className="editorial-kicker">{getTranslation(locale, 'caseStudy.tryIt')}</p>
        <h3 className="type-h3">{block.title}</h3>
        {block.intro && (
          <p className="type-body-sm measure-reading text-[var(--muted-foreground)]">{rich(block.intro)}</p>
        )}
      </header>
      <DemoSlot id={block.id} locale={locale} />
    </section>
  );
}
