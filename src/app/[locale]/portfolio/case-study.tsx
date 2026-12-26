import type { Metadata } from 'next';
import CaseStudyArticle from '@/components/portfolio/CaseStudyArticle';
import ProjectScope, { type ProjectSlug } from '@/components/portfolio/ProjectScope';
import { getProject } from '@/content/portfolio';
import { localize } from '@/content/schema';
import { alternateLanguages, getLocaleConfig, i18n } from '@/i18n';
import { getTranslation } from '@/utils/translations';
import { structuredDataGenerator, toJsonLd } from '../../../../seo/structured-data';

/**
 * What every case-study route shares: its languages, its metadata and its
 * page. A route file only says which study it is.
 */

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://alux.space';

export type CaseStudyParams = { params: Promise<{ locale: string }> };

export function localeParams() {
  return i18n.locales.map((locale) => ({ locale }));
}

export async function caseStudyMetadata(slug: ProjectSlug, { params }: CaseStudyParams): Promise<Metadata> {
  const { locale } = await params;
  const project = getProject(slug);
  if (!project) return {};

  const { title, description } = project.seo
    ? localize(project.seo, locale)
    : {
        title: `${localize(project.title, locale)} Case Study | Portfolio`,
        description: localize(project.summary, locale),
      };
  const url = `${BASE_URL}/${locale}/portfolio/${slug}`;
  const image = `${BASE_URL}${project.cover}`;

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
      languages: alternateLanguages(BASE_URL, `/portfolio/${slug}`, project.translated),
    },
  };
}

export async function CaseStudyPage({ slug, params }: CaseStudyParams & { slug: ProjectSlug }) {
  const { locale } = await params;
  const project = getProject(slug);
  if (!project) return null;

  const url = `${BASE_URL}/${locale}/portfolio/${slug}`;
  const name = localize(project.title, locale);
  const schemas = [
    structuredDataGenerator.generatePortfolioSchema({
      url,
      projectName: name,
      description: localize(project.summary, locale),
      image: project.cover,
      category: localize(project.discipline, locale),
      technologies: project.keywords,
      // The language the study is in, which is English where it has no translation.
      language: project.translated.some((language) => language === locale) ? locale : 'en',
    }),
    structuredDataGenerator.generateBreadcrumbSchema([
      { name: getTranslation(locale, 'nav.home'), url: `${BASE_URL}/${locale}` },
      { name: getTranslation(locale, 'nav.portfolio'), url: `${BASE_URL}/${locale}/portfolio` },
      { name, url },
    ]),
  ];

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: toJsonLd(schema) }}
        />
      ))}
      <ProjectScope project={slug}>
        <CaseStudyArticle slug={slug} locale={locale} />
      </ProjectScope>
    </>
  );
}
