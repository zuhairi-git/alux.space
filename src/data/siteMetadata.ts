/**
 * The site's title and description per language, as search results and link
 * previews show them. Used by the locale layout (the default for every page)
 * and by the homepage, so the two can never disagree.
 */
import { getTranslation } from '@/utils/translations';
import { getLocaleConfig } from '@/i18n';
import { seoConfig } from '../../seo/config';

export interface SiteMetadata {
  /** Full title of the homepage. Keep under about 60 characters. */
  title: string;
  /** The name alone, in this language. Appended to the titles of inner pages. */
  name: string;
  /** Keep under about 160 characters. */
  description: string;
  keywords?: string;
}

export const SOCIAL_IMAGE = {
  path: '/images/main.jpg',
  width: 1200,
  height: 630,
  type: 'image/jpeg',
} as const;

const written: Partial<Record<string, SiteMetadata>> = {
  en: {
    title: seoConfig.siteTitle,
    name: 'Ali Al-Zuhairi',
    description: seoConfig.siteDescription,
    keywords:
      'Ali Al-Zuhairi, Product Owner, Design Leader, Product Designer, AI UX, Design Systems, Enterprise SaaS, Accessibility, Helsinki, Finland',
  },
  fi: {
    title: 'Ali Al-Zuhairi | Tuoteomistaja & muotoilujohtaja, Helsinki',
    name: 'Ali Al-Zuhairi',
    description:
      'Tuoteomistaja ja muotoilujohtaja, jolla on asiantuntemusta UX-suunnittelussa, ketterissä menetelmissä ja luovassa innovaatiossa. Toimii Helsingissä, Suomessa.',
    keywords:
      'Ali Al-Zuhairi, Tuoteomistaja, Muotoilujohtaja, UX-suunnittelu, UI-suunnittelu, Agile, Scrum, Helsinki, Suomi, Digitaalinen innovaatio, Käyttäjäkokemus, Muotoilumenetelmät',
  },
  ar: {
    title: 'علي الزهيري | مالك منتج وقائد تصميم، هلسنكي',
    name: 'علي الزهيري',
    description:
      'مالك منتج وقائد تصميم متخصص في تجربة المستخدم المدعومة بالذكاء الاصطناعي وأنظمة التصميم والمنصات الرقمية. مقيم في هلسنكي، فنلندا.',
    keywords:
      'علي الزهيري, مالك منتج, قائد تصميم, تجربة المستخدم, واجهات الاستخدام, أنظمة التصميم, الذكاء الاصطناعي, هلسنكي, فنلندا',
  },
};

/** Metadata for a language, built from its translations when none is written by hand. */
export function getSiteMetadata(locale: string): SiteMetadata {
  const code = getLocaleConfig(locale).code;
  return (
    written[code] ?? {
      title: `Ali Al-Zuhairi | ${getTranslation(locale, 'footer.profession')}`,
      name: 'Ali Al-Zuhairi',
      description: getTranslation(locale, 'home.hero.subtitle'),
    }
  );
}
