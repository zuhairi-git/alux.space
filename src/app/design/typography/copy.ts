import { publishedProjects } from '@/content/portfolio';
import { localize } from '@/content/schema';
import { HOME_COPY } from '@/data/homeCopy';
import { stripMarks } from '@/utils/marked';
import { loadTranslations } from '@/utils/translations';
import { i18n, type Locale } from '@/i18n';

/**
 * Real copy for the specimen's stress tests, picked from the site's own
 * strings when the page is built: Home's opening sentence, the longest section
 * and row titles and the longest words of each language. A stress test on
 * invented samples only proves the samples fit.
 */

export interface CopyItem {
  text: string;
  /** Where the string lives, for the reader of the specimen. */
  source: string;
}

export interface StressCopy {
  /** Home's opening sentence, set as a statement. */
  hero: CopyItem;
  /** The longest section title (h2). */
  sectionTitle: CopyItem;
  /** The longest title of a project or a capability (h3). */
  cardTitle: CopyItem;
  /** The longest words in the language's copy, longest first. */
  words: CopyItem[];
  /** A real button label. */
  button: CopyItem;
}

/** common.json keys of the section titles that stand outside Home. */
const SECTION_KEYS = ['blog.relatedArticles', 'blog.relatedCases'];

/** Fields that hold paths, ids or icon names rather than copy. */
const NOT_COPY = new Set(['href', 'caseStudyHref', 'coverImage', 'icon', 'id', 'slug', 'code']);

/** Characters that may sit at either end of a word without being part of it. */
const EDGE_PUNCTUATION = '"\'“”„«»‹›()[]{}.,:;!?¿¡…·×&|';

function collect(value: unknown, path: string, out: CopyItem[]) {
  if (typeof value === 'string') {
    out.push({ text: stripMarks(value), source: path });
  } else if (Array.isArray(value)) {
    value.forEach((item, index) => collect(item, `${path}[${index}]`, out));
  } else if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) {
      if (!NOT_COPY.has(key)) collect(child, path ? `${path}.${key}` : key, out);
    }
  }
}

function lookup(catalog: unknown, key: string): string | null {
  let node: unknown = catalog;
  for (const part of key.split('.')) {
    if (!node || typeof node !== 'object' || !(part in node)) return null;
    node = (node as Record<string, unknown>)[part];
  }
  return typeof node === 'string' ? node : null;
}

function longest(items: CopyItem[]): CopyItem {
  return items.reduce((best, item) => (item.text.length > best.text.length ? item : best), items[0]);
}

function trimWord(word: string): string {
  let start = 0;
  let end = word.length;
  while (start < end && EDGE_PUNCTUATION.includes(word[start])) start++;
  while (end > start && EDGE_PUNCTUATION.includes(word[end - 1])) end--;
  return word.slice(start, end);
}

/**
 * Words a line cannot break inside: split at spaces and after hyphens, which
 * are the break opportunities a heading has today (no automatic hyphenation).
 */
function longestWords(items: CopyItem[], count: number): CopyItem[] {
  const seen = new Map<string, CopyItem>();
  for (const item of items) {
    if (item.text.includes('{{') || item.text.includes('://')) continue;
    for (const raw of item.text.split(/[\s/–—]+/)) {
      // A line may break after a hyphen, so "UI-työnkulkuja" is two words.
      const pieces = raw.split('-');
      pieces.forEach((piece, index) => {
        const word = trimWord(index < pieces.length - 1 ? `${piece}-` : piece);
        if (word.length < 4 || /^[\d.,:%-]+$/.test(word) || seen.has(word)) return;
        seen.set(word, { text: word, source: item.source });
      });
    }
  }
  return Array.from(seen.values())
    .sort((a, b) => b.text.length - a.text.length)
    .slice(0, count);
}

export function collectStressCopy(): Record<Locale, StressCopy> {
  const catalogs = loadTranslations();
  const result = {} as Record<Locale, StressCopy>;

  for (const locale of i18n.locales as Locale[]) {
    const home = HOME_COPY[locale];
    const catalog = catalogs[locale];

    const sectionTitles: CopyItem[] = [
      ...(
        ['editorialTitle', 'contactTitle', 'capabilitiesHeading', 'stackHeading', 'spokenHeading', 'careerHeading'] as const
      ).map((key) => ({ text: stripMarks(home[key]), source: `Home: ${key}` })),
      ...SECTION_KEYS.flatMap((key) => {
        const text = lookup(catalog, key);
        return text ? [{ text, source: `common.json: ${key}` }] : [];
      }),
    ];

    const cardTitles: CopyItem[] = [
      ...publishedProjects.map((project) => ({
        text: localize(project.title, locale),
        source: `Portfolio: ${project.slug}`,
      })),
      ...home.capabilities.map((c, i) => ({ text: c.title, source: `Home: capabilities[${i}].title` })),
    ];

    const everything: CopyItem[] = [];
    collect(home, 'Home', everything);
    collect(catalog, 'common.json', everything);

    result[locale] = {
      hero: { text: stripMarks(`${home.name} ${home.statement}`), source: 'Home: name + statement' },
      sectionTitle: longest(sectionTitles),
      cardTitle: longest(cardTitles),
      words: longestWords(everything, 3),
      button: { text: home.works.readCase, source: 'Home: works.readCase' },
    };
  }

  return result;
}
