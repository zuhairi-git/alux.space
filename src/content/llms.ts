/**
 * The site as plain Markdown for AI assistants: /llms.txt (an index with a
 * line per page) and /llms-full.txt (the same, followed by every article in
 * full). Both are built from src/content, so a new post or case study appears
 * without touching this file.
 *
 * Server only: the full version reads article bodies from disk.
 */
import { posts, postCopy } from './blog';
import { readPostBody } from './blog/body';
import { projectPath, publishedProjects } from './portfolio';
import { audioLibrary } from './audio';
import { localize } from './schema';
import { seoConfig } from '../../seo/config';

const baseUrl = (process.env.NEXT_PUBLIC_BASE_URL || 'https://alux.space').replace(/\/$/, '');
const LOCALE = 'en';

function page(path: string): string {
  return `${baseUrl}/${LOCALE}${path}/`;
}

/** One line of text: Markdown link text and list items must not wrap. */
function oneLine(text: string): string {
  return text.replace(/\s+/g, ' ').trim();
}

function newestFirst<T extends { date: string }>(items: T[]): T[] {
  return [...items].sort((a, b) => b.date.localeCompare(a.date));
}

function header(): string[] {
  const { author } = seoConfig;
  return [
    `# ${author.name}`,
    '',
    `> ${seoConfig.siteDescription}`,
    '',
    `${author.name} is a ${author.title} based in ${author.location}, currently at ${author.employer}.`,
    'This is a personal site: case studies of products designed and led by Ali, running prototypes, articles on AI-native UX and product work, and narrated audio.',
    'The site is published in English, with translations in Finnish, Arabic, Swedish, German, Spanish and Danish. The links below are to the English pages.',
    '',
    '## Main pages',
    '',
    `- [Home](${page('')}): Profile, career history, capabilities and selected work.`,
    `- [Portfolio](${page('/portfolio')}): All case studies and live prototypes.`,
    `- [Articles](${page('/blog')}): Writing on AI, UX and product leadership.`,
    `- [Audio library](${page('/audio')}): Podcast episodes and narrated articles.`,
    `- [Prompt gallery](${page('/prompt')}): Reusable prompts for product and design work.`,
    '',
  ];
}

function caseStudies(): string[] {
  return [
    '## Case studies',
    '',
    ...publishedProjects.map((project) => {
      const title = oneLine(localize(project.title, LOCALE));
      const discipline = oneLine(localize(project.discipline, LOCALE));
      const summary = oneLine(localize(project.summary, LOCALE));
      return `- [${title}](${page(projectPath(project))}): ${discipline}. ${summary}`;
    }),
    '',
  ];
}

function articles(): string[] {
  return [
    '## Articles',
    '',
    ...newestFirst(posts).map((post) => {
      const copy = postCopy(post, LOCALE);
      return `- [${oneLine(copy.title)}](${page(`/blog/${post.slug}`)}): ${oneLine(copy.description)} (${post.date})`;
    }),
    '',
  ];
}

function audio(): string[] {
  return [
    '## Audio',
    '',
    ...audioLibrary.map(
      (item) => `- [${oneLine(item.title)}](${page(`/audio/${item.slug}`)}): ${oneLine(item.description)}`
    ),
    '',
  ];
}

function contact(): string[] {
  return ['## Contact', '', `- [LinkedIn](${seoConfig.social.linkedin})`, ''];
}

/** The index: what the site is and a described link to every page. */
export function llmsIndex(): string {
  return [
    ...header(),
    ...caseStudies(),
    ...articles(),
    ...audio(),
    ...contact(),
    '## Full text',
    '',
    `- [All articles in one file](${baseUrl}/llms-full.txt)`,
    '',
  ].join('\n');
}

/** The index followed by the full English text of every article. */
export function llmsFull(): string {
  const bodies = newestFirst(posts).flatMap((post) => {
    const copy = postCopy(post, LOCALE);
    const body = readPostBody(post.slug, LOCALE);
    if (body === null) return [];
    return [
      '---',
      '',
      `# ${oneLine(copy.title)}`,
      '',
      `Source: ${page(`/blog/${post.slug}`)}`,
      `Author: ${seoConfig.author.name}`,
      `Published: ${post.date}`,
      '',
      body.trim(),
      '',
    ];
  });

  return [...header(), ...caseStudies(), ...articles(), ...audio(), ...contact(), ...bodies].join('\n');
}
