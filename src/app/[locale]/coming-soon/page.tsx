import type { Metadata } from 'next';
import { i18n, getLocaleConfig, alternateLanguages, localizePath } from '@/i18n';
import Navigation from '@/components/Navigation';
import StatusPage from '@/components/StatusPage';
import { getTranslation } from '@/utils/translations';

// This function is required for static export with dynamic routes
export function generateStaticParams() {
  return i18n.locales.map((locale) => ({ locale }));
}

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://alux.space';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const config = getLocaleConfig(locale);

  return {
    title: getTranslation(locale, 'comingSoon.title'),
    robots: { index: false },
    alternates: {
      canonical: `${baseUrl}/${config.code}/coming-soon`,
      languages: alternateLanguages(baseUrl, '/coming-soon'),
    },
    openGraph: { locale: config.ogLocale },
  };
}

export default async function ComingSoonPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;

  return (
    <StatusPage
      title={getTranslation(locale, 'comingSoon.title')}
      body={getTranslation(locale, 'comingSoon.body')}
      links={[
        { href: localizePath('/portfolio', locale), label: getTranslation(locale, 'nav.portfolio') },
        { href: localizePath('/', locale), label: getTranslation(locale, 'nav.home') },
      ]}
    >
      <Navigation />
    </StatusPage>
  );
}
