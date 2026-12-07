/**
 * Display names for post tags. A tag without an entry is shown as written.
 */
import type { Localized } from '../schema';
import { localize } from '../schema';

export const topicLabels: Record<string, Localized> = {
  'Artificial Intelligence': { en: 'Artificial Intelligence', fi: 'Tekoäly', ar: 'الذكاء الاصطناعي' },
  Technology: { en: 'Technology', fi: 'Teknologia', ar: 'التقنية' },
  Productivity: { en: 'Productivity', fi: 'Tuottavuus', ar: 'الإنتاجية' },
  Future: { en: 'Future', fi: 'Tulevaisuus', ar: 'المستقبل' },
  Ethics: { en: 'Ethics', fi: 'Etiikka', ar: 'الأخلاقيات' },
  Education: { en: 'Education', fi: 'Koulutus', ar: 'التعليم' },
  Innovation: { en: 'Innovation', fi: 'Innovaatio', ar: 'الابتكار' },
  'Design Process': { en: 'Design Process', fi: 'Suunnitteluprosessi', ar: 'منهجية التصميم' },
  Creativity: { en: 'Creativity', fi: 'Luovuus', ar: 'الإبداع' },
  'Critical Thinking': { en: 'Critical Thinking', fi: 'Kriittinen ajattelu', ar: 'التفكير النقدي' },
};

export function topicLabel(tag: string, locale: string): string {
  const entry = topicLabels[tag];
  return entry ? localize(entry, locale) : tag;
}
