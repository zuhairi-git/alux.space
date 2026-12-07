import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Navigation from '@/components/Navigation';
import BlogPostHeader from '@/components/blog/BlogPostHeader';
import BlogPostClient from '@/components/blog/BlogPostClient';
import BlogContent from '@/components/blog/BlogContent';
import BlogTableOfContents from '@/components/blog/BlogTableOfContents';
import { ReadingProgress } from '@/components/blog/ReadingProgress';
import Icon from '@/components/ui/Icon';
import { posts } from '../../../blog/posts/data';
import { i18n, alternateLanguages, getLocaleConfig, localizePath } from '@/i18n';

export function generateStaticParams() {
  const staticParams = [];
  for (const locale of i18n.locales) {
    for (const post of posts) {
      staticParams.push({ locale, slug: post.slug });
    }
  }
  return staticParams;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>;
}): Promise<Metadata> {
  const { slug, locale } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post || !post.content) {
    return { title: 'Post Not Found' };
  }

  const localeContent = post.content[locale as keyof typeof post.content] || post.content.en;
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://alux.space';
  const postUrl = `${baseUrl}/${locale}/blog/${slug}`;
  const imageUrl = post.image.startsWith('http') ? post.image : `${baseUrl}${post.image}`;

  return {
    title: `${localeContent.title} | Ali Al-Zuhairi`,
    description: localeContent.description || '',
    authors: [{ name: 'Ali Al-Zuhairi', url: baseUrl }],
    openGraph: {
      title: localeContent.title,
      description: localeContent.description,
      type: 'article',
      url: postUrl,
      siteName: 'Ali Al-Zuhairi',
      locale: getLocaleConfig(locale).ogLocale,
      publishedTime: localeContent.publishedDate,
      authors: ['Ali Al-Zuhairi'],
      tags: post.tags || [],
      images: [{ url: imageUrl, width: 1500, height: 1000, alt: localeContent.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: localeContent.title,
      description: localeContent.description,
      creator: '@alialzuhairi',
      site: '@alialzuhairi',
      images: [imageUrl],
    },
    alternates: {
      canonical: postUrl,
      languages: alternateLanguages(baseUrl, `/blog/${slug}`),
    },
  };
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>;
}) {
  const { slug, locale } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post || !post.content) {
    notFound();
    return null;
  }

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://alux.space';
  const shareUrl = `${baseUrl}/${locale}/blog/${slug}`;
  const localeContent = post.content[locale as keyof typeof post.content] || post.content.en;
  const isUsingFallback = !post.content[locale as keyof typeof post.content];

  const fallbackBanner =
    locale === 'fi'
      ? 'Tämä essee näytetään englanninkielisenä alkuperäisversiona.'
      : locale === 'ar'
      ? 'يُعرض هذا المقال بنسخته الإنجليزية الأصلية ريثما تكتمل المراجعة العربية.'
      : '';

  const authorBio =
    locale === 'fi'
      ? 'Tuoteomistaja ja muotoilujohtaja Helsingissä — erikoistunut AI-natiiviin UX-arkkitehtuuriin, suunnittelujärjestelmiin ja monialustaisiin tuotteisiin.'
      : locale === 'ar'
      ? 'مالك منتج وقائد تصميم في هلسنكي — متخصص في تجارب الذكاء الاصطناعي وأنظمة التصميم والمنصات الرقمية.'
      : 'Product Owner and Design Leader in Helsinki — specializing in AI-native UX architecture, design systems, and multi-platform product ecosystems.';

  const relatedBridgeTitle =
    locale === 'fi'
      ? 'Jatka käytäntöön: Tutustu interaktiivisiin tapaustutkimuksiin'
      : locale === 'ar'
      ? 'من الفكرة إلى التطبيق: استكشف دراسات الحالة التفاعلية'
      : 'From Thesis to Product: Explore Related Case Studies';

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navigation />
      <ReadingProgress />

      <article className="pt-28 md:pt-36 pb-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Main Editorial Column */}
            <div className="lg:col-span-8 min-w-0">
              <BlogPostClient shareUrl={shareUrl} title={localeContent.title}>
                {isUsingFallback && locale !== 'en' && fallbackBanner && (
                  <div className="mb-6 p-4 rounded-2xl surface-panel border-[var(--border-strong)] flex items-center gap-3 text-xs sm:text-sm text-[var(--muted-foreground)]">
                    <Icon name="info" size="sm" tone="primary" />
                    <span>{fallbackBanner}</span>
                  </div>
                )}

                <BlogPostHeader
                  title={localeContent.title}
                  description={localeContent.description}
                  publishedDate={localeContent.publishedDate}
                  readTime={localeContent.readTime}
                  author={post.author}
                  tags={post.tags}
                  image={post.image}
                  slug={post.slug}
                />

                <div className="max-w-[68ch]">
                  <BlogContent content={localeContent.content} />
                </div>

                {/* Related Case Studies Bridge */}
                <section className="mt-14 pt-10 border-t border-[var(--border-subtle)] space-y-4">
                  <p className="editorial-kicker">{relatedBridgeTitle}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Link
                      href={localizePath('/portfolio/prompt-as-ux', locale)}
                      className="surface-panel rounded-2xl p-5 hover:border-[var(--primary)]/50 transition-colors group"
                    >
                      <div className="editorial-kicker text-[10px] mb-1">AI-NATIVE UX</div>
                      <div className="font-bold text-base group-hover:text-[var(--primary)] transition-colors">
                        Prompt as UX &amp; Conversational Ergonomics
                      </div>
                      <p className="text-xs text-[var(--muted-foreground)] mt-1">
                        Interactive study on intent scaffolding, failure recovery, and human judgment.
                      </p>
                    </Link>

                    <Link
                      href={localizePath('/portfolio/workflow', locale)}
                      className="surface-panel rounded-2xl p-5 hover:border-[var(--primary)]/50 transition-colors group"
                    >
                      <div className="editorial-kicker text-[10px] mb-1">LIVE ECOSYSTEM</div>
                      <div className="font-bold text-base group-hover:text-[var(--primary)] transition-colors">
                        Workflow Platform (iOS · Android · Web)
                      </div>
                      <p className="text-xs text-[var(--muted-foreground)] mt-1">
                        See how AI copilot assistance works across three live platform prototypes.
                      </p>
                    </Link>
                  </div>
                </section>

                {/* Author Colophon */}
                <section className="mt-10 surface-panel rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row gap-5 items-start">
                  <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden shrink-0 border border-[var(--border-strong)]">
                    <Image
                      src="/images/me/ali.png"
                      alt={post.author}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="font-bold text-lg">{post.author}</div>
                    <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">
                      {authorBio}
                    </p>
                  </div>
                </section>
              </BlogPostClient>
            </div>

            {/* Sticky Desktop Table of Contents */}
            <div className="hidden lg:block lg:col-span-4">
              <BlogTableOfContents content={localeContent.content} />
            </div>
          </div>
        </div>
      </article>
    </main>
  );
}
