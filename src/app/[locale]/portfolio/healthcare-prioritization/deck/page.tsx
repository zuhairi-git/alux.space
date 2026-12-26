import type { Metadata } from 'next';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import Deck from '@/components/portfolio/deck/Deck';
import ProjectScope from '@/components/portfolio/ProjectScope';
import Heading from '@/components/ui/Heading';
import Icon from '@/components/ui/Icon';
import { getProject } from '@/content/portfolio';
import { DECK_PATH, deckLocales, getDeck } from '@/content/portfolio/healthcare-prioritization/deck';
import { deckLabels } from '@/content/portfolio/healthcare-prioritization/deck/labels';
import { localize } from '@/content/schema';
import { alternateLanguages, getLocaleConfig, localizePath } from '@/i18n';
import { getTranslation } from '@/utils/translations';
import { structuredDataGenerator, toJsonLd } from '../../../../../../seo/structured-data';
import { localeParams, type CaseStudyParams } from '../../case-study';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://alux.space';
const SLUG = 'healthcare-prioritization';
const STUDY_PATH = `/portfolio/${SLUG}`;

export const generateStaticParams = localeParams;

export async function generateMetadata({ params }: CaseStudyParams): Promise<Metadata> {
  const { locale } = await params;
  const { title, description } = getDeck(locale).deck.seo;
  const url = `${BASE_URL}/${locale}${DECK_PATH}`;
  const image = `${BASE_URL}${getProject(SLUG)?.cover}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url,
      siteName: 'Ali Al-Zuhairi',
      locale: getLocaleConfig(locale).ogLocale,
      type: 'website',
      images: [{ url: image, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      creator: '@alialzuhairi',
      site: '@alialzuhairi',
      images: [image],
    },
    alternates: {
      canonical: url,
      languages: alternateLanguages(BASE_URL, DECK_PATH, deckLocales),
    },
  };
}

export default async function DeckPage({ params }: CaseStudyParams) {
  const { locale } = await params;
  const { deck, language, translated } = getDeck(locale);
  const labels = localize(deckLabels, locale);
  const project = getProject(SLUG);
  const breadcrumb = structuredDataGenerator.generateBreadcrumbSchema([
    { name: getTranslation(locale, 'nav.home'), url: `${BASE_URL}/${locale}` },
    { name: getTranslation(locale, 'nav.portfolio'), url: `${BASE_URL}/${locale}/portfolio` },
    { name: project ? localize(project.title, locale) : SLUG, url: `${BASE_URL}/${locale}${STUDY_PATH}` },
    { name: deck.name.replaceAll('\u00AD', ''), url: `${BASE_URL}/${locale}${DECK_PATH}` },
  ]);
  const studyHref = localizePath(STUDY_PATH, locale);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumb) }} />
      <Navigation />
      <ProjectScope project={SLUG}>
        <main id="main-content" className="flex flex-col gap-3 px-4 pt-6 pb-28 sm:px-6 lg:pt-22 lg:pb-12">
          <header className="deck-measure flex flex-col gap-x-6 gap-y-1 md:flex-row-reverse md:items-center md:justify-between">
            <Link
              href={studyHref}
              className="inline-flex min-h-11 shrink-0 items-center gap-2 type-ui-label text-[var(--muted-foreground)] transition-colors hover:text-[var(--project-accent)]"
            >
              <Icon name="arrow_back" size="sm" className="rtl-mirror" />
              {labels.back}
            </Link>
            <Heading level={1} size="ui-title" lang={translated ? undefined : 'en'}>
              {deck.heading}
            </Heading>
          </header>
          {!translated && (
            <p className="deck-measure flex items-start gap-3 rounded-[var(--radius-md)] surface-panel p-4 type-body-sm text-[var(--muted-foreground)]">
              <Icon name="info" size="sm" className="mt-0.5" />
              {labels.fallback}
            </p>
          )}
          <Deck deck={deck} locale={locale} language={language} studyHref={studyHref} />
        </main>
      </ProjectScope>
    </>
  );
}
