import PortfolioClient from '@/components/portfolio/PortfolioClient';
import { Metadata } from 'next';
import { i18n, alternateLanguages } from '@/i18n';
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

export default function PortfolioPage() {
  return <PortfolioClient />;
}
