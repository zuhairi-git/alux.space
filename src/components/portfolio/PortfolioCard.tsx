'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@/design-system';
import Badge from '@/components/ui/Badge';
import { useLanguage } from '@/context/LanguageContext';
import { useAnalyticsTracking } from '../../../seo/AnalyticsProvider';

export interface PortfolioCardItem {
  title: { en: string; fi?: string; ar?: string };
  type: { en: string; fi?: string; ar?: string };
  desc: { en: string; fi?: string; ar?: string };
  link: string;
  gradient: string;
  status: {
    en: string;
    fi?: string;
    ar?: string;
    type: 'in-progress' | 'accomplished';
  };
  tier?: 'flagship' | 'strategy' | 'ai-ux';
  platforms?: { label: string; href: string }[];
  metrics?: string[];
  tags?: string[];
  date?: string;
  category?: 'case-study' | 'prototype';
  photo?: {
    url: string;
    author?: { name: string; username: string; link: string };
  };
  displayState: 'published' | 'archived' | 'coming-soon';
}

interface PortfolioCardProps {
  item: PortfolioCardItem;
  index: number;
  viewMode?: 'standard' | 'overlay';
}

export default function PortfolioCard({ item }: PortfolioCardProps) {
  const { locale } = useLanguage();
  const { trackEvent } = useAnalyticsTracking();

  const title = item.title[locale as keyof typeof item.title] || item.title.en;
  const typeLabel = item.type[locale as keyof typeof item.type] || item.type.en;
  const desc = item.desc[locale as keyof typeof item.desc] || item.desc.en;

  const cardLink =
    item.link.startsWith('/') && item.link.split('/')[1] === locale
      ? item.link
      : `/${locale}${item.link.replace(/^\/(en|fi|ar)/, '')}`;

  // The last path segment is the project slug, which switches on that
  // project's accent for the card (src/design-system/projects.css).
  const projectSlug = item.link.replace(/\/+$/, '').split('/').pop();

  const readLabel =
    locale === 'fi'
      ? 'Avaa tapaustutkimus'
      : locale === 'ar'
      ? 'استكشف دراسة الحالة'
      : 'Explore Case Study';

  return (
    // The card is a size container: its layout follows its own width, not the
    // viewport, so it works one, two or three to a row.
    <article
      data-project={projectSlug}
      className="@container/card h-full surface-panel rounded-3xl overflow-hidden flex flex-col justify-between group hover:border-[var(--project-accent)]/50 hover:-translate-y-0.5 transition-all duration-300"
    >
      {/* From 36rem wide the image sits beside the text. */}
      <div className="@xl/card:grid @xl/card:grid-cols-[2fr_3fr] @xl/card:items-stretch">
        {/* Image Header */}
        <Link
          href={cardLink}
          onClick={() => trackEvent('portfolio_card_click', 'portfolio', title)}
          className="block relative aspect-[16/10] @xl/card:aspect-auto @xl/card:min-h-60 w-full overflow-hidden bg-[var(--surface-2)]"
        >
          {item.photo?.url && (
            <Image
              src={item.photo.url}
              alt={title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 380px"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
          <div className="absolute top-3.5 start-3.5 flex flex-wrap gap-1.5">
            <Badge variant={item.category === 'prototype' ? 'info' : 'accent'}>
              {typeLabel}
            </Badge>
          </div>
          {item.metrics && item.metrics.length > 0 && (
            <div className="absolute bottom-3 inset-x-3.5 flex flex-wrap gap-1.5">
              {item.metrics.map((m) => (
                <span
                  key={m}
                  className="type-micro nums-tabular font-semibold px-2.5 py-0.5 rounded-lg bg-black/65 backdrop-blur-md text-white border border-white/15"
                >
                  {m}
                </span>
              ))}
            </div>
          )}
        </Link>

        {/* Body */}
        <div className="p-5 @sm/card:p-6 @xl/card:p-8 space-y-2.5 @xl/card:self-center">
          <Link href={cardLink} className="block">
            <h3 className="type-h4 @xl/card:type-h3 text-[var(--foreground)] group-hover:text-[var(--project-accent)] transition-colors">
              {title}
            </h3>
          </Link>
          <p className="type-body-sm text-[var(--muted-foreground)] measure-card line-clamp-3 @xl/card:line-clamp-4">
            {desc}
          </p>

          {/* Direct App Pills if available */}
          {item.platforms && item.platforms.length > 0 && (
            <div className="pt-2 flex flex-wrap gap-1.5">
              {item.platforms.map((p) => (
                <Link
                  key={p.href}
                  href={p.href}
                  className="inline-flex items-center gap-1 max-md:min-h-11 type-micro font-semibold px-2.5 py-1 rounded-lg surface-elevated hover:border-[var(--primary)]/50 hover:text-[var(--primary)] transition-colors"
                >
                  <span>{p.label}</span>
                  <Icon name="open_in_new" size="xs" />
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="px-5 @sm/card:px-6 @xl/card:px-8 pb-5 pt-3 max-md:py-1 border-t border-[var(--border-subtle)] flex items-center justify-between type-micro font-semibold text-[var(--primary)]">
        <Link href={cardLink} className="inline-flex items-center gap-1.5 max-md:min-h-11 hover:underline">
          <span>{readLabel}</span>
          <Icon name="arrow_forward" size="xs" className="rtl-mirror" />
        </Link>
      </div>
    </article>
  );
}
