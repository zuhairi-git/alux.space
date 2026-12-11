import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { i18n, isLocale, getLocaleConfig } from '@/i18n';
import { getSiteMetadata, SOCIAL_IMAGE } from '@/data/siteMetadata';

export function generateStaticParams() {
  return i18n.locales.map((locale) => ({ locale }));
}

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://alux.space';

/**
 * Site-wide, language-specific document metadata.
 *
 * Lives here rather than in the root layout because this is the shallowest
 * layout that actually knows the locale. Canonical URLs stay out of it on
 * purpose — a canonical set on a layout is inherited by every descendant page
 * that doesn't override it. Pages declare their own.
 *
 * The title template appends the name. A page whose title already carries it
 * must use `title: { absolute: … }`, or the name appears twice.
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const config = getLocaleConfig(locale);
  const content = getSiteMetadata(locale);
  const image = `${baseUrl}${SOCIAL_IMAGE.path}`;

  return {
    title: {
      default: content.title,
      template: `%s | ${content.name}`,
    },
    description: content.description,
    keywords: content.keywords,
    openGraph: {
      title: content.title,
      description: content.description,
      type: 'website',
      url: `${baseUrl}/${config.code}`,
      siteName: 'Ali Al-Zuhairi',
      locale: config.ogLocale,
      alternateLocale: i18n.locales
        .filter((other) => other !== config.code)
        .map((other) => getLocaleConfig(other).ogLocale),
      images: [
        {
          url: image,
          width: SOCIAL_IMAGE.width,
          height: SOCIAL_IMAGE.height,
          alt: content.title,
          type: SOCIAL_IMAGE.type,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: content.title,
      description: content.description,
      creator: '@alialzuhairi',
      site: '@alialzuhairi',
      images: [image],
    },
  };
}

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return children;
}
