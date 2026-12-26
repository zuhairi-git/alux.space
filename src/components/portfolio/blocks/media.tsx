import React from 'react';
import Image from 'next/image';
import { prototypeHref } from '@/content/portfolio';
import type { Project, StudyBlock } from '@/content/schema';
import DemoSlot from '../demos';
import InteractivePrototypeStage, { type PrototypeVariantSpec } from '../InteractivePrototypeStage';
import { rich } from './rich';

type Of<T extends StudyBlock['type']> = Extract<StudyBlock, { type: T }>;

export function GalleryBlock({ block }: { block: Of<'gallery'> }) {
  const portrait = block.orientation === 'portrait';
  // Phones sit four across, or three when that fills the rows evenly.
  const columns = !portrait
    ? '@2xl:grid-cols-2'
    : block.items.length % 3 === 0 && block.items.length % 4 !== 0
      ? 'grid-cols-2 @2xl:grid-cols-3'
      : 'grid-cols-2 @2xl:grid-cols-4';
  return (
    <ul className={`grid gap-x-4 gap-y-8 @2xl:gap-x-6 @2xl:gap-y-10 ${columns}`}>
      {block.items.map((item) => (
        <li key={item.src} className={!portrait && item.wide ? '@2xl:col-span-2' : undefined}>
          <figure className="space-y-3">
            <div
              className="relative overflow-hidden bg-[var(--fill)]"
              style={{ aspectRatio: block.ratio ?? (portrait ? '9/16' : '16/9') }}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes={
                  portrait
                    ? '(max-width: 768px) 50vw, 280px'
                    : item.wide
                      ? '(max-width: 1200px) 100vw, 1160px'
                      : '(max-width: 768px) 100vw, 570px'
                }
                className="object-cover"
              />
            </div>
            {item.caption && <figcaption className="type-body-sm">{item.caption}</figcaption>}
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

/** Where every demo stands: what it is, what to try, then the demo. */
export function DemoBlock({ block, locale }: { block: Of<'demo'>; locale: string }) {
  return (
    <section aria-label={block.title} data-demo={block.id} className="@container/demo rule-t-strong pt-4">
      <header className="mb-8 grid gap-x-10 gap-y-2 @3xl:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <h3 className="type-h3">{block.title}</h3>
        {block.intro && <p className="type-body measure-reading">{rich(block.intro)}</p>}
      </header>
      <DemoSlot id={block.id} locale={locale} />
    </section>
  );
}
