import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/ui/Icon';
import { fitTitle } from '@/utils/title-size';
import { Colon, ROLE_CLASS, splitTitle, titleRole, withMark } from './title';

interface ReadingHeaderProps {
  back: { href: string; label: string; navLabel: string };
  /** One line at the top, e.g. that the text is shown in another language. */
  notice?: string;
  title: string;
  /** The words of the title to highlight. */
  mark?: string;
  titleId?: string;
  /** Language of the title and description, when it is not the page's. */
  lang?: string;
  /** Short facts, set on one line under the title. */
  facts: React.ReactNode[];
  /** The one thing to do from here, at the far end of the facts. */
  action?: React.ReactNode;
  /** What the page is for, when that is more than reading: the player of an episode. */
  tool?: React.ReactNode;
  description: string;
  image: { src: string; alt: string; credit?: string };
  /** Under the description: topics, a language switch. */
  children?: React.ReactNode;
}

/**
 * ReadingHeader — the opening of an article or an episode: a very large title,
 * the facts on a thick rule, then the description beside the picture.
 */
export default function ReadingHeader({
  back,
  notice,
  title,
  mark,
  titleId,
  lang,
  facts,
  action,
  tool,
  description,
  image,
  children,
}: ReadingHeaderProps) {
  const { name, claim } = splitTitle(title);
  const role = titleRole({ name, claim });
  // A Latin title on a right-to-left page keeps its own order and the page's alignment.
  const own = lang ? { lang, dir: 'ltr' as const } : {};

  return (
    <header>
      <div className="px-page flex flex-wrap items-center justify-between gap-x-10">
        <nav aria-label={back.navLabel}>
          <Link href={back.href} className="group inline-flex min-h-11 items-center gap-2 type-body-sm">
            <Icon name="arrow_back" size="xs" className="rtl-mirror" />
            <span className="mark-sweep">{back.label}</span>
          </Link>
        </nav>
        {notice && <p className="type-body-sm text-quiet">{notice}</p>}
      </div>

      <h1 id={titleId} tabIndex={titleId ? -1 : undefined} className="px-page pt-4 pb-8 lg:pt-6 lg:pb-11 focus:outline-none">
        <span className="@container block">
          <span className={`block -ms-[0.04em] ${ROLE_CLASS[role]}`} style={fitTitle(name, role)}>
            <bdi {...own}>{withMark(name, mark)}</bdi>
          </span>
        </span>
        {claim && (
          <>
            <Colon />
            <span className="block type-statement mt-3 lg:mt-5">
              <bdi {...own}>{withMark(claim, mark)}</bdi>
            </span>
          </>
        )}
      </h1>

      <div className="px-page">
        <div className="rule-t-strong flex flex-wrap items-center gap-x-10 gap-y-1 py-4 xl:gap-x-14 type-lead">
          {facts.map((fact, index) => (
            <span key={index} className="nums-tabular">
              {fact}
            </span>
          ))}
          {action && <span className="lg:ms-auto">{action}</span>}
        </div>
      </div>

      {tool && <div className="px-page pt-3 pb-8 lg:pb-10">{tool}</div>}

      <div className="rule-t rule-b grid lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]">
        <div className="px-page py-7 lg:py-9 flex flex-col justify-between gap-8">
          <p role="doc-subtitle" {...own} className="type-h3 font-normal text-pretty">
            {description}
          </p>
          {children}
        </div>
        <div className="relative aspect-[16/10] bg-fill max-lg:border-t lg:border-s border-[var(--border-strong)]">
          <Image src={image.src} alt={image.alt} fill priority sizes="(max-width: 1024px) 100vw, 62vw" className="object-cover" />
        </div>
      </div>
      {image.credit && <p className="px-page pt-2 text-end type-ui-meta text-quiet">{image.credit}</p>}
    </header>
  );
}
