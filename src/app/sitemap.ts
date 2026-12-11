import { MetadataRoute } from 'next'
import { i18n } from '../i18n'
import { posts, postLocales } from '../content/blog'
import { projectPath, publishedProjects } from '../content/portfolio'
import { audioLibrary, getAudioLanguages } from '../content/audio'

export const dynamic = 'force-static'

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://alux.space'

type Entry = MetadataRoute.Sitemap[number]
type Options = Pick<Entry, 'lastModified' | 'changeFrequency' | 'priority'>

/**
 * One entry per language a page is written in, each pointing at the others.
 * A page that only falls back to English in some language is not listed for
 * that language.
 *
 * URLs end in a slash because the export is built with `trailingSlash`: the
 * slash-less form answers with a redirect, and a sitemap should list final URLs.
 */
function localized(path: string, locales: string[], options: Options): MetadataRoute.Sitemap {
  const languages = locales.reduce((acc, locale) => {
    acc[locale] = `${baseUrl}/${locale}${path}/`
    return acc
  }, {} as Record<string, string>)

  return locales.map((locale) => ({
    url: languages[locale],
    ...options,
    alternates: { languages },
  }))
}

/**
 * The sitemap is derived from src/content, so a new post, case study or audio
 * item appears here without touching this file.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const all = i18n.locales

  return [
    // Site sections
    ...localized('', all, { lastModified: now, changeFrequency: 'weekly', priority: 1.0 }),
    ...localized('/portfolio', all, { lastModified: now, changeFrequency: 'weekly', priority: 0.9 }),
    ...localized('/blog', all, { lastModified: now, changeFrequency: 'weekly', priority: 0.9 }),
    ...localized('/audio', all, { lastModified: now, changeFrequency: 'monthly', priority: 0.7 }),
    ...localized('/prompt', all, { lastModified: now, changeFrequency: 'monthly', priority: 0.7 }),

    // Case studies
    ...publishedProjects.flatMap((project) =>
      localized(projectPath(project), project.translated, {
        lastModified: now,
        changeFrequency: 'monthly',
        priority: 0.8,
      })
    ),

    // Articles
    ...posts.flatMap((post) =>
      localized(`/blog/${post.slug}`, postLocales(post), {
        lastModified: new Date(post.date),
        changeFrequency: 'monthly',
        priority: 0.7,
      })
    ),

    // Audio
    ...audioLibrary.flatMap((audio) =>
      localized(`/audio/${audio.slug}`, getAudioLanguages(audio), {
        lastModified: new Date(audio.publishedDate),
        changeFrequency: 'monthly',
        priority: 0.5,
      })
    ),
  ]
}
