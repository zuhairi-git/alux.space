import React from 'react';
import { Metadata } from 'next';
import ClientBlogPage from '@/components/blog/ClientBlogPage';
import Navigation from '@/components/Navigation';
import { i18n, alternateLanguages, getLocaleConfig } from '@/i18n';
import { getTranslation } from '@/utils/translations';

// Add the required generateStaticParams function for static site generation
export function generateStaticParams() {
  return i18n.locales.map((locale) => ({ locale }));
}

// Ensure absolute URL for images
const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://alux.space';
const ogImage = `${baseUrl}/images/blog/blog-cover.jpg`;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const url = `${baseUrl}/${locale}/blog`;
  const title = getTranslation(locale, 'blogPage.metaTitle');
  const description = getTranslation(locale, 'blogPage.metaDescription');

  return {
    title: { absolute: title },
    description,
    metadataBase: new URL(baseUrl),
    openGraph: {
      title,
      description,
      type: 'website',
      url: url,
      siteName: 'Ali Al-Zuhairi',
      locale: getLocaleConfig(locale).ogLocale,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
          type: 'image/jpeg'
        }
      ]
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      site: '@alialzuhairi',
      creator: '@alialzuhairi',
      images: [ogImage]
    },
    alternates: {
      canonical: url,
      languages: alternateLanguages(baseUrl, '/blog'),
    }
  };
}

export default function BlogPage() {
  return (
    <>
      <Navigation />
      <ClientBlogPage />
    </>
  );
}
