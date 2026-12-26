import React from 'react';
import Image from 'next/image';
import Mark from '@/components/ui/Mark';
import TrackedLink from '@/components/TrackedLink';
import type { WorksCopy } from '@/data/homeCopy';
import { prototypeHref } from '@/content/portfolio';
import { getCaseStudy, caseStudies } from '@/content/portfolio/studies';
import { localize, type Project } from '@/content/schema';
import { getLocaleConfig, type Locale } from '@/i18n';
import { marked } from '@/utils/marked';
import { SHOWCASE, type Shot } from './showcase';
import { studyLines } from './study-lines';

/** What the study says a picture shows; the cover is named after the project. */
function altOf(project: Project, shot: Shot): string {
  const prototype = project.prototypes?.find(({ id }) => id === shot.prototype);
  if (prototype) return `${localize(project.title, 'en')}, ${prototype.label}`;
  const pictures = caseStudies[project.slug].en.chapters.flatMap(({ blocks }) =>
    blocks.flatMap((block) => (block.type === 'gallery' ? block.items : []))
  );
  return pictures.find(({ src }) => src === shot.src)?.alt ?? localize(project.title, 'en');
}

/** What an open row shows: the pictures or the key lines, one line of text, and the links. */
export default function RowPanel({
  project,
  href,
  title,
  summary,
  untranslated,
  facts,
  translation,
  locale,
  copy,
  eager,
}: {
  project: Project;
  href: string;
  title: string;
  summary: string;
  /** The project's words are in English, on a page in another language. */
  untranslated: boolean;
  facts: string[];
  translation: ReturnType<typeof getCaseStudy>;
  locale: string;
  copy: WorksCopy;
  /** The row that is open on arrival. */
  eager: boolean;
}) {
  const { shots, frame, lines } = SHOWCASE[project.slug] ?? {};
  const keyLine = (copy.keyLines as Record<string, string | undefined>)[project.slug];
  const total = (shots ?? []).reduce((sum, { grow }) => sum + grow, keyLine ? 1.35 : 0);
  const store = translation?.study.actions.store;
  const language = translation && getLocaleConfig(translation.language as Locale);

  return (
    <>
      {shots && (
        <div className={`index-pics ${frame ? `index-pics--${frame}` : ''}`}>
          {keyLine && <p className="index-say">{marked(keyLine)}</p>}
          {shots.map((shot) => (
            <div
              key={shot.src}
              className={`index-pic ${shot.phone ? 'index-pic--phone' : 'index-pic--wide'}`}
              style={{ '--grow': shot.grow } as React.CSSProperties}
            >
              <Image
                src={shot.src}
                alt={altOf(project, shot)}
                {...(locale === 'en' ? {} : { lang: 'en' })}
                fill
                sizes={`(max-width: 760px) ${shot.phone ? 50 : 100}vw, ${Math.round((shot.grow / total) * 100)}vw`}
                {...(eager ? { priority: true } : { loading: 'lazy' as const })}
                className="object-cover"
                style={{ objectPosition: shot.at }}
              />
            </div>
          ))}
        </div>
      )}

      {lines && translation && (
        <ul className="index-lines" {...(translation.translated ? {} : { lang: 'en', dir: language?.dir })}>
          {studyLines(translation.study, lines).map((line) => (
            <li key={line.title} className="index-line">
              <span className="index-line__title">
                {line.struck ? <s>{line.title}</s> : line.marked === 'title' ? <Mark>{line.title}</Mark> : line.title}
              </span>
              {line.note && (
                <span className="index-line__note type-lead">{line.marked === 'note' ? <Mark>{line.note}</Mark> : line.note}</span>
              )}
            </li>
          ))}
        </ul>
      )}

      <div className="flex flex-wrap items-baseline justify-between gap-x-12 gap-y-4 px-page pt-5 pb-9">
        <div className="max-w-[34em] type-lead">
          <p {...(untranslated ? { lang: 'en', dir: 'ltr' } : {})}>{summary}</p>
          <p className="index-more-facts mt-2 type-body-sm">{facts[0]}</p>
          {(project.prototypes || store) && (
            <ul className="mt-2 flex flex-wrap gap-x-6 type-body-sm">
              {project.prototypes?.map((prototype) => (
                <li key={prototype.id} className="py-1.5">
                  <TrackedLink
                    href={prototypeHref(prototype, locale)}
                    event={['prototype_open', 'portfolio', prototype.id]}
                    className="link"
                  >
                    {copy.prototypes[prototype.platform]}
                  </TrackedLink>
                </li>
              ))}
              {store && (
                <li className="py-1.5">
                  <TrackedLink href={store.href} event={['store_click', 'portfolio', title]} className="link">
                    Google Play
                    <span className="sr-only">: {title}</span>
                  </TrackedLink>
                </li>
              )}
            </ul>
          )}
        </div>
        <p className="type-lead">
          <TrackedLink href={href} event={['portfolio_card_click', 'portfolio', title]} className="link">
            {copy.readCase}
            <span className="sr-only">: {title}</span>
          </TrackedLink>
        </p>
      </div>
    </>
  );
}
