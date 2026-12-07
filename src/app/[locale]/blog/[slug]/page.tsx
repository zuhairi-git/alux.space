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
import { i18n, alternateLanguages, getLocaleConfig, localizePath } from '@/i18n';
import { getTranslation } from '@/utils/translations';
import { readingTimeLabel } from '@/utils/readingTime';
import { getPost, isPostTranslated, postCopy, posts } from '@/content/blog';
import { readPostBody } from '@/content/blog/body';
import { getAudioBySlug } from '@/content/audio';
import { getProject, projectPath } from '@/content/portfolio';
import { localize, type Project } from '@/content/schema';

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
  const post = getPost(slug);
  if (!post) {
    return { title: 'Post Not Found' };
  }

  const copy = postCopy(post, locale);
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://alux.space';
  const postUrl = `${baseUrl}/${locale}/blog/${slug}`;
  const imageUrl = post.image.startsWith('http') ? post.image : `${baseUrl}${post.image}`;

  return {
    title: `${copy.title} | Ali Al-Zuhairi`,
    description: copy.description,
    authors: [{ name: post.author, url: baseUrl }],
    openGraph: {
      title: copy.title,
      description: copy.description,
      type: 'article',
      url: postUrl,
      siteName: 'Ali Al-Zuhairi',
      locale: getLocaleConfig(locale).ogLocale,
      publishedTime: new Date(post.date).toISOString(),
      authors: [post.author],
      tags: post.tags,
      images: [{ url: imageUrl, width: 1500, height: 1000, alt: copy.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: copy.title,
      description: copy.description,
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
  const post = getPost(slug);
  const body = post ? readPostBody(post.slug, locale) : null;
  if (!post || body === null) {
    notFound();
    return null;
  }

  const t = (key: string, values?: Record<string, string | number>) =>
    getTranslation(locale, key, values);

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://alux.space';
  const shareUrl = `${baseUrl}/${locale}/blog/${slug}`;
  const copy = postCopy(post, locale);
  const isUsingFallback = !isPostTranslated(post, locale);

  const narration = post.audio ? getAudioBySlug(post.audio) : null;
  const relatedProjects = (post.relatedProjects ?? [])
    .map(getProject)
    .filter((project): project is Project => Boolean(project));

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navigation />
      <ReadingProgress />

      <article className="pt-28 md:pt-36 pb-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Main Editorial Column */}
            <div className="lg:col-span-8 min-w-0">
              <BlogPostClient shareUrl={shareUrl} title={copy.title}>
                {isUsingFallback && (
                  <div className="mb-6 p-4 rounded-2xl surface-panel border-[var(--border-strong)] flex items-center gap-3 text-xs sm:text-sm text-[var(--muted-foreground)]">
                    <Icon name="info" size="sm" tone="primary" />
                    <span>{t('blog.fallbackNotice')}</span>
                  </div>
                )}

                <BlogPostHeader
                  title={copy.title}
                  description={copy.description}
                  publishedDate={post.date}
                  readTime={readingTimeLabel(t, post.readingMinutes)}
                  author={post.author}
                  tags={post.tags}
                  image={post.image}
                  slug={post.slug}
                  narration={
                    narration
                      ? { src: narration.filePath, duration: narration.duration, slug: narration.slug }
                      : undefined
                  }
                />

                <div className="max-w-[68ch]">
                  <BlogContent content={body} />
                </div>

                {/* Related Case Studies Bridge */}
                {relatedProjects.length > 0 && (
                  <section className="mt-14 pt-10 border-t border-[var(--border-subtle)] space-y-4">
                    <p className="editorial-kicker">{t('blog.relatedCases')}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {relatedProjects.map((project) => (
                        <Link
                          key={project.slug}
                          href={localizePath(projectPath(project), locale)}
                          className="surface-panel rounded-2xl p-5 hover:border-[var(--primary)]/50 transition-colors group"
                        >
                          <div className="editorial-kicker mb-1">
                            {t(`portfolioPage.tiers.${project.tier}.badge`)}
                          </div>
                          <div className="font-bold text-base group-hover:text-[var(--primary)] transition-colors">
                            {localize(project.title, locale)}
                          </div>
                          <p className="text-xs text-[var(--muted-foreground)] mt-1 line-clamp-2">
                            {localize(project.summary, locale)}
                          </p>
                        </Link>
                      ))}
                    </div>
                  </section>
                )}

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
                      {t('blog.authorBio')}
                    </p>
                  </div>
                </section>
              </BlogPostClient>
            </div>

            {/* Sticky Desktop Table of Contents */}
            <div className="hidden lg:block lg:col-span-4">
              <BlogTableOfContents content={body} />
            </div>
          </div>
        </div>
      </article>
    </main>
  );
}
