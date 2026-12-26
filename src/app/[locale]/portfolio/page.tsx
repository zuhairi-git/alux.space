import React from 'react';
import { Metadata } from 'next';
import Navigation from '@/components/Navigation';
import WorkIndex from '@/components/portfolio/work-index/WorkIndex';
import { i18n, alternateLanguages } from '@/i18n';
import { fitTitle } from '@/utils/title-size';
import { getTranslation } from '@/utils/translations';
import { publishedProjects } from '@/content/portfolio';

export function generateStaticParams() {
  return i18n.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://alux.space';

  return {
    title: { absolute: getTranslation(locale, 'portfolioPage.metaTitle') },
    description: getTranslation(locale, 'portfolioPage.metaDescription', {
      count: publishedProjects.length,
    }),
    alternates: {
      canonical: `${baseUrl}/${locale}/portfolio`,
      languages: alternateLanguages(baseUrl, '/portfolio'),
    },
  };
}

export default async function PortfolioPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const title = getTranslation(locale, 'portfolioPage.title');

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main id="main-content">
        <header className="px-page pt-8 pb-12 lg:pt-12">
          <div className="@container">
            <h1 className="type-display -ms-[0.04em]" style={fitTitle(title, 'display')}>
              {title}
            </h1>
          </div>
          <p className="mt-6 measure-lead type-lead">
            {getTranslation(locale, 'portfolioPage.description', { count: publishedProjects.length })}
          </p>
        </header>
        <WorkIndex locale={locale} syncAddress />
      </main>
    </div>
  );
}
