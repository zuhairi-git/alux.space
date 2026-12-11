import React from 'react';
import type { Metadata } from 'next';
import { alternateLanguages, getLocaleConfig } from '@/i18n';
import { getTranslation } from '@/utils/translations';
import AudioLibraryClient from './AudioLibraryClient';
import { audioLibraryConfig } from '@/content/audio';

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://alux.space';

interface AudioLibraryPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: AudioLibraryPageProps): Promise<Metadata> {
  const { locale } = await params;
  const title = getTranslation(locale, 'audioPage.title');
  const description = getTranslation(locale, 'audioPage.subtitle');
  const ogImage = `${baseUrl}/images/main.jpg`;
  
  return {
    title: { absolute: `${title} | Ali Al-Zuhairi` },
    description: description,
    keywords: ['audio', 'podcast', 'AI', 'technology', 'design', 'innovation', 'narration'],
    authors: [{ name: audioLibraryConfig.author, url: baseUrl }],
    openGraph: {
      title: title,
      description: description,
      type: 'website',
      url: `${baseUrl}/${locale}/audio`,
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
      title: title,
      description: description,
      creator: '@alialzuhairi',
      site: '@alialzuhairi',
      images: [ogImage],
    },
    alternates: {
      canonical: `${baseUrl}/${locale}/audio`,
      languages: alternateLanguages(baseUrl, '/audio'),
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

export default function AudioLibraryPage() {
  return <AudioLibraryClient />;
}
