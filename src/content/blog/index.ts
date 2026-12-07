/**
 * Blog collection — metadata only, so it is safe to import from client
 * components. Article bodies are Markdown files read on the server by
 * ./body.ts.
 *
 * To add a post: create `<slug>/post.ts` and `<slug>/en.md`, then add the post
 * to the list below. To add a translation: add the language to `copy` in
 * post.ts and put `<locale>.md` beside it.
 */
import type { Locale, Post, PostCopy } from '../schema';
import { localesOf, localize } from '../schema';

import sharpenedByMachine from './sharpened-by-machine/post';
import claudeAi from './claude-ai/post';
import primitiveHuman from './primitive-human/post';
import iosNotifications from './ios-notifications/post';
import circleOfRhythm from './circle-of-rhythm/post';

/** Every post, newest first. */
export const posts: Post[] = [
  sharpenedByMachine,
  claudeAi,
  primitiveHuman,
  iosNotifications,
  circleOfRhythm,
].sort((a, b) => b.date.localeCompare(a.date));

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}

/** The post that leads the index: the featured one, otherwise the newest. */
export function leadPost(list: Post[]): Post | null {
  return list.find((post) => post.featured) ?? list[0] ?? null;
}

/** Languages a post is written in. */
export function postLocales(post: Post): Locale[] {
  return localesOf(post.copy);
}

export function isPostTranslated(post: Post, locale: string): boolean {
  return postLocales(post).includes(locale as Locale);
}

/** The posts published just after and just before this one. */
export function adjacentPosts(post: Post): { newer: Post | null; older: Post | null } {
  const index = posts.findIndex((candidate) => candidate.slug === post.slug);
  return {
    newer: index > 0 ? posts[index - 1] : null,
    older: index >= 0 && index < posts.length - 1 ? posts[index + 1] : null,
  };
}

/**
 * Posts to suggest after this one: the post's own `related` list when it has
 * one, otherwise the posts that share the most tags, newest first.
 */
export function relatedPosts(post: Post, limit = 2): Post[] {
  if (post.related) {
    return post.related
      .map(getPost)
      .filter((candidate): candidate is Post => Boolean(candidate))
      .slice(0, limit);
  }

  const shared = (candidate: Post) => candidate.tags.filter((tag) => post.tags.includes(tag)).length;
  return posts
    .filter((candidate) => candidate.slug !== post.slug && shared(candidate) > 0)
    .sort((a, b) => shared(b) - shared(a) || b.date.localeCompare(a.date))
    .slice(0, limit);
}

/** Title and description for a locale, falling back to English. */
export function postCopy(post: Post, locale: string): PostCopy {
  return localize(post.copy, locale);
}
