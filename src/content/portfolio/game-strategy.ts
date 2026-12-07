import type { Project } from '../schema';

const project: Project = {
  slug: 'game-strategy',
  tier: 'strategy',
  kind: 'case-study',
  state: 'published',
  cover: '/images/portfolio/game-dev/cover.jpg',
  icon: 'rocket_launch',
  keywords: ['game', 'strategy', 'retention', 'telemetry'],
  translated: ['en', 'fi'],
  title: {
    en: 'Game Development Strategy',
    fi: 'Pelinkehitysstrategia',
    ar: 'استراتيجية تطوير وإطلاق الألعاب',
  },
  discipline: {
    en: 'Quantitative Product Strategy',
    fi: 'Dataohjattu tuotestrategia',
    ar: 'استراتيجية منتج مبنية على البيانات',
  },
  summary: {
    en: 'End-to-end player persona telemetry, core-loop economy modeling, launch funnel planning, and long-term retention mechanics.',
    fi: 'Kokonaisvaltainen pelaajapersoonien, pelitalouden, julkaisusuunnitelman ja pysyvyyden strategia.',
    ar: 'تحليل شخصيات اللاعبين ونمذجة اقتصاد اللعب وخطة الإطلاق والاحتفاظ طويل الأمد.',
  },
  metrics: [],
  highlights: ['Retention Modeling', 'GTM Architecture'],
};

export default project;
