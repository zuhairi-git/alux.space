import type { Project } from '../schema';

const project: Project = {
  slug: 'delegate',
  tier: 'ai-ux',
  kind: 'case-study',
  state: 'published',
  cover: '/images/portfolio/five-cases/Delegate.jpg',
  icon: 'smart_toy',
  keywords: ['delegate', 'agentic', 'workflows', 'autonomy', 'trust'],
  translated: ['en', 'fi', 'ar'],
  title: { en: 'Delegate', fi: 'Delegate', ar: 'Delegate لتدفقات الوكلاء الأذكياء' },
  discipline: {
    en: 'Agentic AI Workflows',
    fi: 'Agentti-tekoälyn työnkulut',
    ar: 'تصميم الثقة في الوكلاء الأذكياء',
  },
  summary: {
    en: 'Designing progressive autonomy dials, live intervention controls, and transparent audit trails for multi-step AI agents.',
    fi: 'Autonomiatasojen, keskeytysohjauksen ja läpinäkyvän lokituksen suunnittelu tekoälyagenteille.',
    ar: 'تصميم مستويات الاستقلالية وأدوات التدخل الفوري وسجلات التدقيق للوكلاء متعددي الخطوات.',
  },
  metrics: [],
  highlights: ['Autonomy Simulator', '5 Agent UX Laws'],
};

export default project;
