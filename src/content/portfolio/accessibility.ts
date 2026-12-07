import type { Project } from '../schema';

const project: Project = {
  slug: 'accessibility',
  tier: 'strategy',
  kind: 'case-study',
  state: 'published',
  cover: '/images/portfolio/accessibility/accessiblity-showcase.jpg',
  icon: 'accessibility_new',
  keywords: ['inclusive', 'accessibility', 'wcag', 'design', 'system'],
  translated: ['en', 'fi'],
  title: {
    en: 'Inclusive Design System',
    fi: 'Inklusiivinen suunnittelujärjestelmä',
    ar: 'نظام التصميم الشامل (WCAG 2.2)',
  },
  discipline: {
    en: 'Design Systems & WCAG 2.2',
    fi: 'Design System & Saavutettavuus',
    ar: 'أنظمة التصميم والوصول الشامل',
  },
  summary: {
    en: 'Building accessible, multi-theme, multi-script design foundations from day zero so inclusive digital products scale effortlessly.',
    fi: 'Saavutettavan ja moniteemaisen suunnittelujärjestelmän rakentaminen alusta alkaen.',
    ar: 'بناء نظام تصميم شامل متعدد المظاهر واللغات وفق معيار WCAG 2.2 AA منذ اللحظة الأولى.',
  },
  metrics: [],
  highlights: ['WCAG 2.2 AA', 'Multi-Theme Tokens'],
};

export default project;
