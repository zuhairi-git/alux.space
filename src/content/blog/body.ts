/**
 * Article bodies. Server only: this reads Markdown from disk at build time,
 * so it must never be imported from a client component.
 */
import fs from 'fs';
import path from 'path';
import { getPost, isPostTranslated } from './index';
import { parseArticle, type Block } from './markdown';

const BLOG_DIR = path.join(process.cwd(), 'src', 'content', 'blog');

/**
 * The Markdown body of a post in `locale`, or in English when the post has
 * not been translated. Returns null for an unknown slug.
 */
export function readPostBody(slug: string, locale: string): string | null {
  const post = getPost(slug);
  if (!post) return null;

  const language = isPostTranslated(post, locale) ? locale : 'en';
  const file = path.join(BLOG_DIR, post.slug, `${language}.md`);

  // Checkouts on Windows carry CRLF; the parser expects LF.
  return fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
}

/** The body of a post as typed blocks, ready to render. */
export function readPostBlocks(slug: string, locale: string): Block[] | null {
  const body = readPostBody(slug, locale);
  return body === null ? null : parseArticle(body).blocks;
}
