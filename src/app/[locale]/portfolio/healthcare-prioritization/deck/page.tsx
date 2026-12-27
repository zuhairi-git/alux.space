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
        <main id="main-content" className="flex flex-col gap-3 px-page pt-2 pb-16 lg:pt-6">
          {!translated && <p className="deck-measure rule-t rule-b py-3 type-body-sm">{labels.fallback}</p>}
          <header className="deck-measure flex flex-wrap items-baseline justify-between gap-x-8">
            <Heading level={1} size="ui-title" lang={translated ? undefined : 'en'}>
              {deck.heading}
            </Heading>
            <Link href={studyHref} className="inline-flex min-h-11 items-center gap-2 type-body-sm">
              <Icon name="arrow_back" size="xs" className="rtl-mirror" />
              <span className="mark-sweep">{labels.back}</span>
            </Link>
          </header>
          <Deck deck={deck} locale={locale} language={language} studyHref={studyHref} />
        </main>
      </ProjectScope>
    </>
  );
}
