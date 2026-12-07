import type { Project } from '../schema';

const project: Project = {
  slug: 'axiom',
  tier: 'ai-ux',
  kind: 'prototype',
  state: 'published',
  cover: '/images/portfolio/five-cases/Axiom.jpg',
  icon: 'token',
  keywords: ['axiom', 'ai', 'design', 'system', 'tokens', 'inspector'],
  translated: ['en', 'fi', 'ar'],
  title: {
    en: 'Axiom AI Design System',
    fi: 'Axiom AI -suunnittelujärjestelmä',
    ar: 'نظام Axiom المدعوم بالذكاء الاصطناعي',
  },
  discipline: {
    en: 'AI Token & A11y Inspector',
    fi: 'AI-tokenit & Tarkastustyökalu',
    ar: 'فاحص الرموز والوصول الذكي',
  },
  summary: {
    en: 'A design system where AI governs semantic token naming, contrast auditing, and live WCAG remediation.',
    fi: 'Suunnittelujärjestelmä, jossa tekoäly ohjaa semanttista nimeämistä ja saavutettavuuden varmistusta.',
    ar: 'نظام تصميم يوظف الذكاء الاصطناعي في تسمية الرموز وفحص التباين ومعالجة الوصول الشامل حياً.',
  },
  metrics: [
    {
      text: { en: '40+ Core Primitives' },
      source: 'illustrative',
    },
  ],
  highlights: ['Live A11y Sandbox'],
};

export default project;
