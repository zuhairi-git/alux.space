import { MetadataRoute } from 'next'

export const dynamic = 'force-static'

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://alux.space'

/**
 * Internal pages: the design-system reference and the portal admin. The
 * wildcard form covers the same paths under a language prefix (/en/admin/).
 *
 * /_next/ is deliberately not listed. It holds the CSS and JavaScript, and a
 * search engine that cannot fetch them cannot render the page it is indexing.
 */
const internalPaths = [
  '/admin/',
  '/*/admin/',
  '/design/',
  '/*/design/',
  '/portfolio/workflow/admin/',
  '/*/portfolio/workflow/admin/',
]

/**
 * Crawlers behind AI search and assistants. They are welcome by name as well
 * as through the `*` rule, because several only act on a rule that names them.
 * Three kinds are listed: search indexes (OAI-SearchBot, Claude-SearchBot,
 * PerplexityBot), fetchers that load a page when a person asks about it
 * (ChatGPT-User, Claude-User, Perplexity-User), and training crawlers
 * (GPTBot, ClaudeBot, Google-Extended, CCBot).
 */
const aiCrawlers = [
  // OpenAI
  'OAI-SearchBot',
  'ChatGPT-User',
  'GPTBot',
  // Anthropic
  'Claude-SearchBot',
  'Claude-User',
  'ClaudeBot',
  'anthropic-ai',
  // Perplexity
  'PerplexityBot',
  'Perplexity-User',
  // Google (Gemini) and Apple
  'Google-Extended',
  'Applebot',
  'Applebot-Extended',
  // Others
  'Amazonbot',
  'Meta-ExternalAgent',
  'Meta-ExternalFetcher',
  'MistralAI-User',
  'DuckAssistBot',
  'YouBot',
  'cohere-ai',
  'CCBot',
  'AI2Bot',
]

/** SEO-tool crawlers that index the site for third parties' reports, not for search. */
const blockedCrawlers = ['SemrushBot', 'AhrefsBot', 'MJ12bot', 'DotBot', 'DataForSeoBot']

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: internalPaths },
      { userAgent: aiCrawlers, allow: '/', disallow: internalPaths },
      { userAgent: blockedCrawlers, disallow: '/' },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
