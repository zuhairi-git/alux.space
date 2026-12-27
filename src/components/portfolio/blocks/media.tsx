import React from 'react';
import Image from 'next/image';
import { prototypeHref } from '@/content/portfolio';
import type { Project, StudyBlock } from '@/content/schema';
import DemoSlot from '../demos';
import InteractivePrototypeStage, { type PrototypeVariantSpec } from '../InteractivePrototypeStage';
import { rich } from './rich';

type Of<T extends StudyBlock['type']> = Extract<StudyBlock, { type: T }>;

/** Screens of a phone stand in the light, pictures hang on the wall in thin frames. */
export function GalleryBlock({ block }: { block: Of<'gallery'> }) {
  const portrait = block.orientation === 'portrait';
  // Two pictures side by side are never the same size. Which one is larger changes from row to row.
  let place = 0;
  return (
    <ul className={`case-gallery case-gallery--${portrait ? 'phones' : 'frames'}`} data-count={block.items.length}>
      {block.items.map((item) => {
        const size = portrait ? undefined : item.wide ? 'wide' : ['large', 'small', 'small', 'large'][place++ % 4];
        if (item.wide) place = 0;
        return (
          <li key={item.src} data-size={size}>
            <figure>
              <div className={portrait ? 'case-device case-device--phone' : 'case-frame'}>
                <span style={{ aspectRatio: block.ratio ?? (portrait ? '9/16' : '16/9') }}>
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes={portrait ? '(max-width: 768px) 60vw, 280px' : item.wide ? '(max-width: 1200px) 100vw, 1060px' : '(max-width: 768px) 100vw, 620px'}
                  />
                </span>
              </div>
              {item.caption && <figcaption>{item.caption}</figcaption>}
            </figure>
          </li>
        );
      })}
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

/** What a demo is and what to try, then the bench it stands on (../demos/Bench.tsx). */
export function DemoBlock({ block, locale }: { block: Of<'demo'>; locale: string }) {
  return (
    <section aria-label={block.title} data-demo={block.id} className="case-demo">
      <header className="case-beside">
        <h3 className="case-subhead">{block.title}</h3>
        {block.intro && <p className="case-reading">{rich(block.intro)}</p>}
      </header>
      <DemoSlot id={block.id} locale={locale} />
    </section>
  );
}
