import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Navigation from '@/components/Navigation';
import BlogPostHeader from '@/components/blog/BlogPostHeader';
import ArticleBody from '@/components/blog/ArticleBody';
import ArticleOutline from '@/components/blog/ArticleOutline';
import ArticleRow from '@/components/blog/ArticleRow';
import ArticleShare from '@/components/blog/ArticleShare';
import BlogTableOfContents from '@/components/blog/BlogTableOfContents';
import { ReadingProgress } from '@/components/blog/ReadingProgress';
import { Colon, ROLE_CLASS, splitTitle, titleRole } from '@/components/blog/title';
import { fitTitle } from '@/utils/title-size';
import { i18n, alternateLanguages, getLocaleConfig, localizePath } from '@/i18n';
import { getTranslation } from '@/utils/translations';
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
  // The older article is where a reader of the archive goes next; the oldest one leads back up.
  const next = older ?? newer;
  const other = older ? newer : null;
  const nextTitle = next && splitTitle(postCopy(next, locale).title);
  const nextRole = nextTitle ? titleRole(nextTitle) : 'title';

  return (
    <main id="main-content" className="min-h-screen bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, '\\u003c') }}
      />
      <Navigation />
      <ReadingProgress />

      <article aria-labelledby="blog-title" className="pt-2">
        <BlogPostHeader post={post} narration={narration} />

        <div className="px-page pt-10 lg:pt-14 grid gap-x-12 lg:grid-cols-[13rem_minmax(0,1fr)] xl:gap-x-16">
          <div className="max-lg:hidden">
            <BlogTableOfContents
              sections={sections}
              articleId={ARTICLE_ID}
              readingMinutes={post.readingMinutes}
            />
          </div>

          <div className="min-w-0">
            {/* Below the wide breakpoint the outline is one closed row above the text. */}
            <ArticleOutline sections={sections} label={t('blog.onThisPage')} className="lg:hidden mb-9" />

            <ArticleBody blocks={blocks} id={ARTICLE_ID} lang={isUsingFallback ? i18n.defaultLocale : undefined} />

            <footer className="rule-t-strong mt-[var(--section-gap)] pt-6">
              <div className="flex gap-5 sm:gap-7">
                <div className="relative aspect-square w-24 shrink-0 bg-fill sm:w-32">
                  <Image src="/images/me/ali-160.webp" alt={post.author} fill sizes="128px" className="object-cover" />
                </div>
                <div className="space-y-1.5">
                  <p className="type-h3">{post.author}</p>
                  <p className="type-body-sm measure-reading">{t('blog.authorBio')}</p>
                </div>
              </div>
              <div className="rule-t mt-6 py-2">
                <ArticleShare shareUrl={shareUrl} title={copy.title} />
              </div>
            </footer>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section aria-labelledby="related-articles" className="pt-section">
          <h2 id="related-articles" className="px-page pb-5 type-h2">
            {t('blog.relatedArticles')}
          </h2>
          <ul className="ruled-list rule-b">
            {related.map((candidate) => (
              <li key={candidate.slug}>
                <ArticleRow post={candidate} as="h3" />
              </li>
            ))}
          </ul>
        </section>
      )}

      {relatedProjects.length > 0 && (
        <section aria-labelledby="related-cases" className="pt-section">
          <h2 id="related-cases" className="px-page pb-5 type-h2">
            {t('blog.relatedCases')}
          </h2>
          <ul className="ruled-list rule-b">
            {relatedProjects.map((project) => (
              <li key={project.slug}>
                <Link
                  href={localizePath(projectPath(project), locale)}
                  className="group px-page grid items-center gap-x-6 gap-y-1 py-4 focus-visible:-outline-offset-3! lg:grid-cols-[minmax(0,44fr)_minmax(0,33fr)_minmax(0,23fr)]"
                >
                  <span className="type-h2">
                    <span className="mark-sweep">{localize(project.title, locale)}</span>
                  </span>
                  <span className="type-body-sm lg:type-body">{localize(project.summary, locale)}</span>
                  <span className="type-body-sm">{t(`portfolioPage.tiers.${project.tier}.badge`)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {next && nextTitle && (
        <nav aria-label={t('blog.aria.postNavigation')} className="pt-section">
          {other && (
            <Link
              href={postLink(other)}
              rel="next"
              className="group rule-t px-page grid items-baseline gap-x-6 gap-y-1 py-4 focus-visible:-outline-offset-3! lg:grid-cols-[minmax(0,23fr)_minmax(0,77fr)]"
            >
              <span className="type-body-sm">{t('blog.newer')}</span>
              <span className="type-h3">
                <span className="mark-sweep">{postCopy(other, locale).title}</span>
              </span>
            </Link>
          )}
          {/* The same band closes a case study (portfolio/NextCase). Focus is drawn inside it, in ink. */}
          <Link
            href={postLink(next)}
            rel={older ? 'prev' : 'next'}
            className="group rule-t-strong block bg-[var(--mark)] px-page pt-5 pb-10 text-[var(--mark-ink)] [--focus-ring:var(--mark-ink)] focus-visible:-outline-offset-8! lg:pb-14"
          >
            <span className="block type-lead">{t(older ? 'blog.older' : 'blog.newer')}</span>
            <span className="@container block">
              <span
                className={`block ${ROLE_CLASS[nextRole]} underline decoration-[0.045em] underline-offset-[0.1em] group-hover:decoration-[0.09em]`}
                style={fitTitle(nextTitle.name, nextRole)}
              >
                {nextTitle.name}
              </span>
            </span>
            {nextTitle.claim && (
              <>
                <Colon />
                <span className="mt-6 block type-h2 font-normal">{nextTitle.claim}</span>
              </>
            )}
          </Link>
        </nav>
      )}
    </main>
  );
}
