/**
 * Structured data (JSON-LD).
 *
 * Every statement here must be true and must also be stated somewhere a
 * visitor can read it. Search engines and AI assistants use this to decide
 * who the site is about; a claim they cannot confirm on the page, or a
 * placeholder value, makes the whole block less trustworthy.
 *
 * Generators return plain objects. Serialise them with `toJsonLd` exactly
 * once, at the <script> tag.
 */

import { seoConfig } from './config';
import { getPost, postCopy } from '../src/content/blog';
import { i18n, getLocaleConfig } from '../src/i18n';

export type JsonLd = Record<string, unknown>;

export interface StructuredDataOptions {
  url: string;
  title?: string;
  description?: string;
  image?: string;
  language?: string;
  publishedDate?: string;
  modifiedDate?: string;
}

/** The string for a JSON-LD <script> tag. `<` is escaped so no value can close the tag. */
export function toJsonLd(data: JsonLd): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export class StructuredDataGenerator {
  private baseUrl: string;

  constructor() {
    this.baseUrl = seoConfig.siteUrl.replace(/\/$/, '');
  }

  /** One id for the person on every page, so separate blocks describe the same entity. */
  private get personId(): string {
    return `${this.baseUrl}/#person`;
  }

  private get websiteId(): string {
    return `${this.baseUrl}/#website`;
  }

  /** The homepage in a language. Matches the canonical URL, trailing slash included. */
  private homeUrl(locale: string = i18n.defaultLocale): string {
    return `${this.baseUrl}/${locale}/`;
  }

  public generatePersonSchema(): JsonLd {
    return {
      '@type': 'Person',
      '@id': this.personId,
      name: seoConfig.author.name,
      givenName: 'Ali',
      familyName: 'Al-Zuhairi',
      alternateName: seoConfig.author.alternateNames,
      jobTitle: seoConfig.author.title,
      description: seoConfig.siteDescription,
      url: this.homeUrl(),
      image: `${this.baseUrl}${seoConfig.images.authorPhoto}`,
      sameAs: [seoConfig.social.linkedin],
      address: {
        '@type': 'PostalAddress',
        addressLocality: seoConfig.business.serviceArea.city,
        addressCountry: 'FI',
      },
      worksFor: {
        '@type': 'Organization',
        name: seoConfig.author.employer,
      },
      knowsAbout: seoConfig.keywords.primary,
      knowsLanguage: seoConfig.author.spokenLanguages,
    };
  }

  public generateWebSiteSchema(): JsonLd {
    return {
      '@type': 'WebSite',
      '@id': this.websiteId,
      url: this.homeUrl(),
      name: seoConfig.siteName,
      alternateName: 'alux.space',
      description: seoConfig.siteDescription,
      inLanguage: i18n.locales.map((locale) => getLocaleConfig(locale).htmlLang),
      publisher: { '@id': this.personId },
      author: { '@id': this.personId },
    };
  }

  /** Site-wide graph: who the site is about, and the site itself. */
  public generateSiteGraph(): JsonLd {
    return {
      '@context': 'https://schema.org',
      '@graph': [this.generatePersonSchema(), this.generateWebSiteSchema()],
    };
  }

  /** The homepage as a profile of the person. */
  public generateProfilePageSchema(options: { locale: string; title: string; description: string }): JsonLd {
    const url = this.homeUrl(options.locale);
    return {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      '@id': `${url}#profile`,
      url,
      name: options.title,
      description: options.description,
      inLanguage: getLocaleConfig(options.locale).htmlLang,
      isPartOf: { '@id': this.websiteId },
      about: { '@id': this.personId },
      mainEntity: { '@id': this.personId },
    };
  }

  /** A blog post. */
  public generateArticleSchema(options: StructuredDataOptions & {
    slug: string;
    author?: string;
    tags?: string[];
    /** Words in the article body, when the caller has parsed it. */
    wordCount?: number;
  }): JsonLd {
    const post = getPost(options.slug);
    if (!post) return {};

    const content = postCopy(post, options.language || 'en');
    const publishedDate = new Date(post.date).toISOString();

    return {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      '@id': `${options.url}#article`,
      headline: content.title,
      description: content.description,
      image: post.image.startsWith('http') ? post.image : `${this.baseUrl}${post.image}`,
      author: {
        '@type': 'Person',
        '@id': this.personId,
        name: seoConfig.author.name,
        url: this.homeUrl(),
      },
      publisher: { '@id': this.personId },
      isPartOf: { '@id': this.websiteId },
      datePublished: publishedDate,
      dateModified: options.modifiedDate || publishedDate,
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': options.url,
      },
      ...(post.tags?.length ? { articleSection: post.tags[0], keywords: post.tags.join(', ') } : {}),
      // ISO 8601 duration, from the post's reading time.
      timeRequired: `PT${post.readingMinutes}M`,
      ...(options.wordCount ? { wordCount: options.wordCount } : {}),
      inLanguage: options.language || 'en',
      isAccessibleForFree: true,
      url: options.url,
    };
  }

  /** A case study. */
  public generatePortfolioSchema(options: StructuredDataOptions & {
    projectName: string;
    category: string;
    technologies?: string[];
  }): JsonLd {
    return {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      '@id': `${options.url}#creative-work`,
      name: options.projectName,
      url: options.url,
      ...(options.description ? { description: options.description } : {}),
      creator: { '@id': this.personId },
      ...(options.image
        ? { image: options.image.startsWith('http') ? options.image : `${this.baseUrl}${options.image}` }
        : {}),
      ...(options.publishedDate ? { dateCreated: options.publishedDate } : {}),
      genre: options.category,
      ...(options.technologies?.length ? { keywords: options.technologies.join(', ') } : {}),
      inLanguage: options.language || 'en',
    };
  }

  public generateBreadcrumbSchema(breadcrumbs: Array<{ name: string; url: string }>): JsonLd {
    return {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: crumb.url,
      })),
    };
  }
}

export const structuredDataGenerator = new StructuredDataGenerator();
