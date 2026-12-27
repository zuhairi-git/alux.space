import path from 'path';
import React from 'react';
import Link from 'next/link';
import sharp from 'sharp';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Navigation from '@/components/Navigation';
import BlogPostHeader from '@/components/blog/BlogPostHeader';
import ArticleBody from '@/components/blog/ArticleBody';
import ArticleOutline from '@/components/blog/ArticleOutline';
import ArticleRow from '@/components/blog/ArticleRow';
import ArticleShare from '@/components/blog/ArticleShare';
import BlogTableOfContents from '@/components/blog/BlogTableOfContents';
import Hung from '@/components/blog/Hung';
import NarrationButton from '@/components/blog/NarrationButton';
import { ReadingProgress } from '@/components/blog/ReadingProgress';
import ArrowLink from '@/components/ui/ArrowLink';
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
import { topicLabel } from '@/content/blog/topics';
import { outlineOf, wordCount } from '@/content/blog/markdown';
import { getAudioBySlug } from '@/content/audio';
import { getProject, projectPath } from '@/content/portfolio';
import { localize, type Post, type Project } from '@/content/schema';
import { structuredDataGenerator } from '../../../../../seo/structured-data';

const ARTICLE_ID = 'article-body';

/** Width through height of the picture of a post. Its window takes this shape when it has to. */
async function pictureShape(post: Post): Promise<number> {
  const { width = 3, height = 2 } = await sharp(path.join(process.cwd(), 'public', post.image)).metadata();
  return width / height;
}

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
  /** The language of an article that has no translation here. */
  const ownLanguage = (target: Post) => (isPostTranslated(target, locale) ? {} : { lang: 'en', dir: 'ltr' as const });

  return (
    <main id="main-content" className="read-room">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, '\\u003c') }}
      />
      <Navigation />
      <ReadingProgress articleId={ARTICLE_ID} />

      <article aria-labelledby="blog-title">
        <BlogPostHeader post={post} shape={await pictureShape(post)} />

        <div className="reading-grid">
          <div className="reading-side">
            <BlogTableOfContents sections={sections} articleId={ARTICLE_ID} readingMinutes={post.readingMinutes} />
          </div>

          <div className="reading-column">
            <p role="doc-subtitle" className="reading-lead" {...ownLanguage(post)}>
              {copy.description}
            </p>
            <ul aria-label={t('blog.aria.tags')} className="reading-topics">
              {post.tags.slice(0, 5).map((tag) => (
                <li key={tag}>{topicLabel(tag, locale)}</li>
              ))}
            </ul>
            {narration && (
              <div className="reading-listen">
                <NarrationButton
                  track={{
                    id: post.slug,
                    title: copy.title,
                    subtitle: `${post.author} · ${t('blog.audioVersion')}`,
                    src: narration.filePath,
                    slug: narration.slug,
                    durationLabel: narration.duration,
                  }}
                  playLabel={t('blog.listenNarration')}
                  pauseLabel={t('blog.pauseNarration')}
                />
              </div>
            )}
            <ArticleOutline sections={sections} label={t('blog.onThisPage')} />

            <ArticleBody blocks={blocks} id={ARTICLE_ID} lang={isUsingFallback ? i18n.defaultLocale : undefined} />

            <footer className="reading-by">
              <Hung src="/images/me/ali-160.webp" alt={post.author} ratio="1" sizes="192px" />
              <div>
                <p className="type-h3">{post.author}</p>
                <p className="type-body-sm">{t('blog.authorBio')}</p>
              </div>
              <div className="reading-share">
                <ArticleShare shareUrl={shareUrl} title={copy.title} />
              </div>
            </footer>
          </div>
        </div>
      </article>

      {relatedProjects.length > 0 && (
        <section aria-labelledby="related-cases" className="reading-more">
          <h2 id="related-cases" className="type-h3">
            {t('blog.relatedCases')}
          </h2>
          <ul className="reading-cases">
            {relatedProjects.map((project) => (
              <li key={project.slug}>
                <Link href={localizePath(projectPath(project), locale)}>
                  <span className="type-h2">{localize(project.title, locale)}</span>
                  <span className="type-body">{localize(project.summary, locale)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {related.length > 0 && (
        <section aria-labelledby="related-articles" className="reading-more">
          <h2 id="related-articles" className="type-h3">
            {t('blog.relatedArticles')}
          </h2>
          <ul className="reading-pair">
            {related.map((candidate) => (
              <li key={candidate.slug}>
                <ArticleRow post={candidate} as="h3" large />
              </li>
            ))}
          </ul>
        </section>
      )}

      {(newer || older) && (
        <nav aria-label={t('blog.aria.postNavigation')} className="reading-onward">
          {newer && (
            <div>
              <p className="type-body-sm">{t('blog.newer')}</p>
              <ArrowLink back href={postLink(newer)} rel="next" className="type-lead">
                <bdi {...ownLanguage(newer)}>{postCopy(newer, locale).title}</bdi>
              </ArrowLink>
            </div>
          )}
          {older && (
            <div>
              <p className="type-body-sm">{t('blog.older')}</p>
              <ArrowLink href={postLink(older)} rel="prev" className="type-lead">
                <bdi {...ownLanguage(older)}>{postCopy(older, locale).title}</bdi>
              </ArrowLink>
            </div>
          )}
        </nav>
      )}
    </main>
  );
}
