import workflow from '@/content/portfolio/workflow';
import type { Metadata } from 'next';
import LocaleRedirect from '@/components/ui/LocaleRedirect';
import { i18n, alternateLanguages } from '@/i18n';

// Required for static site generation with internationalized routes
export function generateStaticParams() {
  return i18n.locales.map(locale => ({ locale }));
}

/**
 * Retired URL. This case study now lives at /portfolio/workflow; the route is
 * kept as a redirect so existing links and bookmarks don't 404. The site is a
 * static export (no server redirects), so it is marked noindex with a canonical
 * pointing at the real page and bounced client-side.
 */
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://alux.space';

  return {
    robots: { index: false, follow: true },
    alternates: {
      canonical: `${baseUrl}/${locale}/portfolio/workflow`,
      languages: alternateLanguages(baseUrl, '/portfolio/workflow', workflow.translated),
    },
  };
}

export default async function CollaborationRedirectPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <LocaleRedirect locale={locale} path="/portfolio/workflow" />;
}
