import project from '@/content/portfolio/horizon-racer';
import CaseStudyArticle from '@/components/portfolio/CaseStudyArticle';
import ProjectScope from '@/components/portfolio/ProjectScope';
import { Metadata } from 'next';
import { i18n, alternateLanguages, getLocaleConfig } from '@/i18n';
import { localize } from '@/content/schema';

export function generateStaticParams() {
  return i18n.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://alux.space';
  const title = `${localize(project.title, locale)} Case Study | Portfolio`;
  const description = localize(project.summary, locale);
  const url = `${baseUrl}/${locale}/portfolio/horizon-racer`;
  const imageUrl = `${baseUrl}${project.cover}`;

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
      images: [{ url: imageUrl, alt: title, type: 'image/jpeg' }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      creator: '@alialzuhairi',
      site: '@alialzuhairi',
      images: [imageUrl],
    },
    alternates: {
      canonical: url,
      languages: alternateLanguages(baseUrl, '/portfolio/horizon-racer', project.translated),
    },
  };
}

export default async function HorizonRacerPage({ params }: { params: Promise<{ locale: string }> }) {
  await params;
  return (
    <ProjectScope project="horizon-racer">
      <CaseStudyArticle slug="horizon-racer" />
    </ProjectScope>
  );
}
