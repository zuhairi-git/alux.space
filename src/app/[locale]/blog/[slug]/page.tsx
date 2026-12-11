import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Navigation from '@/components/Navigation';
import BlogPostHeader from '@/components/blog/BlogPostHeader';
import BlogPostClient from '@/components/blog/BlogPostClient';
import ArticleBody from '@/components/blog/ArticleBody';
import ArticleOutline from '@/components/blog/ArticleOutline';
import BlogTableOfContents from '@/components/blog/BlogTableOfContents';
import { ReadingProgress } from '@/components/blog/ReadingProgress';
import Icon from '@/components/ui/Icon';
import { i18n, alternateLanguages, getLocaleConfig, localizePath } from '@/i18n';
import { getTranslation } from '@/utils/translations';
import { formatDate } from '@/utils/dateUtils';
import { readingTimeLabel } from '@/utils/readingTime';
import {
  adjacentPosts,
  getPost,
  isPostTranslated,
  postCopy,
  postLocales,
  posts,
  relatedPosts,
} from '@/content/blog';
import { readPostBlocks } from '@/content/blog/body';
import { outlineOf, wordCount } from '@/content/blog/markdown';
import { getAudioBySlug } from '@/content/audio';
import { getProject, projectPath } from '@/content/portfolio';
import { localize, type Post, type Project } from '@/content/schema';
import { structuredDataGenerator } from '../../../../../seo/structured-data';

const ARTICLE_ID = 'article-body';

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
  const articleLocale = isPostTranslated(post, locale) ? locale : i18n.defaultLocale;
  const postUrl = `${baseUrl}/${articleLocale}/blog/${slug}`;
  const imageUrl = post.image.startsWith('http') ? post.image : `${baseUrl}${post.image}`;

  return {
    title: { absolute: `${copy.title} | Ali Al-Zuhairi` },
    description: copy.description,
    authors: [{ name: post.author, url: baseUrl }],
    openGraph: {
      title: copy.title,
      description: copy.description,
      type: 'article',
      url: postUrl,
      siteName: 'Ali Al-Zuhairi',
      locale: getLocaleConfig(articleLocale).ogLocale,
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
      languages: alternateLanguages(baseUrl, `/blog/${slug}`, postLocales(post)),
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
  const blocks = post ? readPostBlocks(post.slug, locale) : null;
  if (!post || blocks === null) {
    notFound();
    return null;
  }

  const t = (key: string, values?: Record<string, string | number>) =>
    getTranslation(locale, key, values);

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://alux.space';
  const shareUrl = `${baseUrl}/${locale}/blog/${slug}`;
  const copy = postCopy(post, locale);
  const isUsingFallback = !isPostTranslated(post, locale);

  const sections = outlineOf(blocks);
  const narration = post.audio ? getAudioBySlug(post.audio) : null;
  const { newer, older } = adjacentPosts(post);
  const related = relatedPosts(post, 2);
  const relatedProjects = (post.relatedProjects ?? [])
    .map(getProject)
    .filter((project): project is Project => Boolean(project));

  const articleSchema = structuredDataGenerator.generateArticleSchema({
    slug: post.slug,
    url: shareUrl,
    // The language the text is actually in, which is English on a fallback page.
    language: isUsingFallback ? 'en' : locale,
    wordCount: wordCount(blocks),
  });

  const postLink = (target: Post) => localizePath(`/blog/${target.slug}`, locale);

  return (
    <main id="main-content" className="min-h-screen bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, '\\u003c') }}
      />
      <Navigation />
      <ReadingProgress />

      <article className="pt-10 md:pt-36 pb-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Main Editorial Column */}
            <div className="lg:col-span-8 min-w-0">
              <BlogPostClient shareUrl={shareUrl} title={copy.title}>
                {isUsingFallback && (
                  <div className="mb-6 p-4 rounded-2xl surface-panel border-[var(--border-strong)] flex items-center gap-3 type-body-sm text-[var(--muted-foreground)]">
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
                  imageCredit={post.imageCredit}
                  slug={post.slug}
                  narration={
                    narration
                      ? { src: narration.filePath, duration: narration.duration, slug: narration.slug }
                      : undefined
                  }
                />

                {/* Below the wide breakpoint the outline is a closed panel above the text. */}
                <ArticleOutline
                  sections={sections}
                  label={t('blog.onThisPage')}
                  className="lg:hidden mb-8"
                />

                <ArticleBody blocks={blocks} id={ARTICLE_ID} backToTop={t('blog.backToTop')} />

                {/* Next and previous */}
                {(newer || older) && (
                  <nav
                    aria-label={t('blog.aria.postNavigation')}
                    className="mt-14 pt-10 border-t border-[var(--border-subtle)] grid grid-cols-1 sm:grid-cols-2 gap-4"
                  >
                    {older && (
                      <Link
                        href={postLink(older)}
                        rel="prev"
                        className="surface-panel rounded-2xl p-5 hover:border-[var(--primary)]/50 transition-colors group"
                      >
                        <span className="flex items-center gap-1.5 type-micro text-[var(--muted-foreground)]">
                          <Icon name="arrow_back" size="xs" className="rtl-mirror" />
                          {t('blog.older')}
                        </span>
                        <span className="block type-h4 mt-1.5 group-hover:text-[var(--primary)] transition-colors">
                          {postCopy(older, locale).title}
                        </span>
                      </Link>
                    )}
                    {newer && (
                      <Link
                        href={postLink(newer)}
                        rel="next"
                        className="surface-panel rounded-2xl p-5 sm:col-start-2 sm:text-end hover:border-[var(--primary)]/50 transition-colors group"
                      >
                        <span className="flex items-center sm:justify-end gap-1.5 type-micro text-[var(--muted-foreground)]">
                          {t('blog.newer')}
                          <Icon name="arrow_forward" size="xs" className="rtl-mirror" />
                        </span>
                        <span className="block type-h4 mt-1.5 group-hover:text-[var(--primary)] transition-colors">
                          {postCopy(newer, locale).title}
                        </span>
                      </Link>
                    )}
                  </nav>
                )}

                {/* Related articles */}
                {related.length > 0 && (
                  <section className="mt-10 space-y-4">
                    <h2 className="editorial-kicker">{t('blog.relatedArticles')}</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {related.map((candidate) => {
                        const candidateCopy = postCopy(candidate, locale);
                        return (
                          <Link
                            key={candidate.slug}
                            href={postLink(candidate)}
                            className="surface-panel rounded-2xl p-5 hover:border-[var(--primary)]/50 transition-colors group"
                          >
                            <div className="type-micro nums-tabular text-[var(--muted-foreground)]">
                              {formatDate(candidate.date, locale)} ·{' '}
                              {readingTimeLabel(t, candidate.readingMinutes)}
                            </div>
                            <div className="type-h4 mt-1.5 group-hover:text-[var(--primary)] transition-colors">
                              {candidateCopy.title}
                            </div>
                            <p className="type-caption text-[var(--muted-foreground)] mt-1.5 line-clamp-2">
                              {candidateCopy.description}
                            </p>
                          </Link>
                        );
                      })}
                    </div>
                  </section>
                )}

                {/* Related Case Studies Bridge */}
                {relatedProjects.length > 0 && (
                  <section className="mt-10 space-y-4">
                    <h2 className="editorial-kicker">{t('blog.relatedCases')}</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {relatedProjects.map((project) => (
                        <Link
                          key={project.slug}
                          href={localizePath(projectPath(project), locale)}
                          className="surface-panel rounded-2xl p-5 hover:border-[var(--primary)]/50 transition-colors group"
                        >
                          <div className="type-micro text-[var(--muted-foreground)]">
                            {t(`portfolioPage.tiers.${project.tier}.badge`)}
                          </div>
                          <div className="type-h4 mt-1.5 group-hover:text-[var(--primary)] transition-colors">
                            {localize(project.title, locale)}
                          </div>
                          <p className="type-caption text-[var(--muted-foreground)] mt-1.5 line-clamp-2">
                            {localize(project.summary, locale)}
                          </p>
                        </Link>
                      ))}
                    </div>
                  </section>
                )}

                {/* Author Colophon */}
                <section className="mt-10 surface-panel rounded-3xl max-sm:rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row gap-5 items-start">
                  <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden shrink-0 border border-[var(--border-strong)]">
                    <Image
                      src="/images/me/ali-160.webp"
                      alt={post.author}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="type-h4">{post.author}</div>
                    <p className="type-body-sm measure-reading text-[var(--muted-foreground)]">
                      {t('blog.authorBio')}
                    </p>
                  </div>
                </section>
              </BlogPostClient>
            </div>

            {/* Sticky rail on wide screens */}
            <div className="hidden lg:block lg:col-span-4">
              <BlogTableOfContents
                sections={sections}
                articleId={ARTICLE_ID}
                readingMinutes={post.readingMinutes}
              />
            </div>
          </div>
        </div>
      </article>
    </main>
  );
}
