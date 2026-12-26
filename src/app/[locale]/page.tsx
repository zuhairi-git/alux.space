import React from 'react';
import { Metadata } from 'next';
import HomePage from '@/components/home/HomePage';
import { i18n, getLocaleConfig, alternateLanguages } from '@/i18n';
import { getSiteMetadata, SOCIAL_IMAGE } from '@/data/siteMetadata';
import { structuredDataGenerator, toJsonLd } from '../../../seo/structured-data';

// Required for static site generation with internationalized routes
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
  const content = getSiteMetadata(locale);

  return {
    // Absolute: the title already carries the name, so the layout's template
    // must not append it again.
    title: { absolute: content.title },
    description: content.description,
    // A page's `openGraph` replaces the layout's rather than merging with it,
    // so the image, type and site name have to be repeated here.
    openGraph: {
      title: content.title,
      description: content.description,
      type: 'profile',
      firstName: 'Ali',
      lastName: 'Al-Zuhairi',
      url: `${baseUrl}/${config.code}`,
      siteName: 'Ali Al-Zuhairi',
      locale: config.ogLocale,
      alternateLocale: i18n.locales
        .filter((other) => other !== config.code)
        .map((other) => getLocaleConfig(other).ogLocale),
      images: [
        {
          url: `${baseUrl}${SOCIAL_IMAGE.path}`,
          width: SOCIAL_IMAGE.width,
          height: SOCIAL_IMAGE.height,
          alt: content.title,
          type: SOCIAL_IMAGE.type,
        },
      ],
    },
    alternates: {
      canonical: `${baseUrl}/${config.code}`,
      languages: alternateLanguages(baseUrl),
    },
  };
}

export default async function LocalizedHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const content = getSiteMetadata(locale);
  const profile = structuredDataGenerator.generateProfilePageSchema({
    locale: getLocaleConfig(locale).code,
    title: content.title,
    description: content.description,
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(profile) }} />
      <HomePage locale={locale} />
    </>
  );
}
