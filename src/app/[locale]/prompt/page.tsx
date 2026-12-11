import React from 'react';
import { Metadata } from 'next';
import { i18n, alternateLanguages } from '@/i18n';
import { getTranslation } from '@/utils/translations';
import PromptPageContent from '@/components/prompt/PromptGallery';

// Required for static site generation with internationalized routes
export function generateStaticParams() {
  return i18n.locales.map(locale => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://alux.space';
  
  const localizedMetadata = {
    en: {
      title: 'Prompts Gallery | Ali Al-Zuhairi',
      description: 'A collection of prompts I\'ve crafted for various creative AI tools and development tasks.',
    },    fi: {
      title: 'Kehotteet | Ali Al-Zuhairi',
      description: 'Kokoelma kehotteitä, jotka olen luonut erilaisille luoville tekoälytyökaluille ja kehitystehtäville.',
    }
  };
  
  const metadata = localizedMetadata[locale as keyof typeof localizedMetadata] ?? {
    title: `${getTranslation(locale, 'promptsPage.title')} | Ali Al-Zuhairi`,
    description: getTranslation(locale, 'promptsPage.subtitle'),
  };
  
  return {
    title: { absolute: metadata.title },
    description: metadata.description,
    alternates: {
      canonical: `${baseUrl}/${locale}/prompt`,
      languages: alternateLanguages(baseUrl, '/prompt'),
    }
  };
}

export default async function PromptPage({ params }: { params: Promise<{ locale: string }> }) {
  await params; // locale is provided by root layout context
  
  return (
    <PromptPageContent />
  );
}