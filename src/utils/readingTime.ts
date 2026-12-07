type Translate = (key: string, placeholders?: Record<string, string | number>) => string;

/**
 * "8 min read" in the visitor's language.
 *
 * Two keys exist because Arabic counts three to ten with one noun form and
 * eleven and above with another; English and Finnish use the same text for
 * both.
 */
export function readingTimeLabel(t: Translate, minutes: number): string {
  return t(minutes > 10 ? 'blog.readingTimeLong' : 'blog.readingTime', { minutes });
}
