import React from 'react';
import { Metadata } from 'next';
import Navigation from '@/components/Navigation';
import GalleryOpening from '@/components/portfolio/work-index/GalleryOpening';
import WorkIndex from '@/components/portfolio/work-index/WorkIndex';
import '@/components/portfolio/work-index/gallery.css';
import { i18n, alternateLanguages } from '@/i18n';
import { longestWord } from '@/utils/title-size';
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

/** The gallery: a long wall in the house, a window at its end, and every work in its frame. */
export default async function PortfolioPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const title = getTranslation(locale, 'portfolioPage.title');

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main id="main-content" className="gallery-page" data-under-header="">
        <header className="gallery-head">
          <h1 style={{ '--longest': longestWord(title).toFixed(2) } as React.CSSProperties}>{title}</h1>
          <p>{getTranslation(locale, 'portfolioPage.description', { count: publishedProjects.length })}</p>
        </header>
        <GalleryOpening />
        <WorkIndex locale={locale} />
      </main>
    </div>
  );
}
