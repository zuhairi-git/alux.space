import type { Project } from '../schema';

const project: Project = {
  slug: 'prompt-as-ux',
  tier: 'ai-ux',
  kind: 'case-study',
  state: 'published',
  cover: '/images/portfolio/five-cases/PromptasUX.jpg',
  icon: 'edit_document',
  keywords: ['prompt', 'as', 'ux', 'conversational', 'ergonomics'],
  translated: ['en', 'fi', 'ar'],
  title: { en: 'Prompt as UX', fi: 'Prompt as UX', ar: 'هندسة الأوامر كتجربة مستخدم' },
  discipline: {
    en: 'Conversational Ergonomics',
    fi: 'Keskustelullinen ergonomia',
    ar: 'بيئة التفاعل اللغوي والقصدي',
  },
  summary: {
    en: 'Reframing prompt engineering as core UX architecture—with before/after intent comparators and a 5-pillar specification model.',
    fi: 'Kehotesuunnittelun jäsentäminen UX-arkkitehtuuriksi ennen/jälkeen-vertailujen ja viiden pilarin mallin avulla.',
    ar: 'إعادة صياغة هندسة الأوامر كفرع أصيل من تصميم تجربة المستخدم مع مقارنات عملية قبل وبعد.',
  },
  metrics: [
    {
      // The number of blueprints in the Prompt Lab (src/content/prompts).
      text: { en: '5 Blueprints' },
      source: 'measured',
    },
  ],
  highlights: ['Before/After Lab'],
};

export default project;
