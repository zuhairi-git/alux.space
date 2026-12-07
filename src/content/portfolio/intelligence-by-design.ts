import type { Project } from '../schema';

const project: Project = {
  slug: 'intelligence-by-design',
  tier: 'ai-ux',
  kind: 'case-study',
  state: 'published',
  cover: '/images/portfolio/five-cases/IntelligencebyDesign.jpg',
  icon: 'insights',
  keywords: ['intelligence', 'by', 'design', 'metrics', 'adoption'],
  translated: ['en', 'fi', 'ar'],
  title: { en: 'Intelligence by Design', fi: 'Intelligence by Design', ar: 'الذكاء في صميم التصميم' },
  discipline: {
    en: 'Live Product AI Telemetry',
    fi: 'Tuotannon AI-vaikuttavuus',
    ar: 'قياس أثر الذكاء الاصطناعي الحقيقي',
  },
  summary: {
    en: 'Measuring real-world AI workflow acceleration in enterprise analytics: -40% time-to-insight and SUS score lift from 67 → 81.',
    fi: 'Tekoälyintegraation mitattu vaikutus tuotantoympäristössä: -40 % raportointiaika ja SUS-nousu 67 → 81.',
    ar: 'توثيق الأثر الفعلي لدمج الذكاء الاصطناعي في منتج مؤسسي حي: تقليص زمن الوصول للرؤى بنسبة 40%.',
  },
  metrics: [
    {
      text: { en: '-40% Time-to-Insight' },
      source: 'illustrative',
    },
    {
      text: { en: 'SUS 67 → 81' },
      source: 'illustrative',
    },
  ],
  highlights: [],
};

export default project;
