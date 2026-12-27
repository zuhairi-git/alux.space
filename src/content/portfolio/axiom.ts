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
    sv: "Designsystemet Axiom för AI",
    de: "Axiom-Designsystem für KI",
    es: "Axiom, sistema de diseño para IA",
    da: "Axiom-designsystemet til AI",
  },
  discipline: {
    en: 'AI Token & A11y Inspector',
    fi: 'AI-tokenit & Tarkastustyökalu',
    ar: 'فاحص الرموز والوصول الذكي',
    sv: "AI-granskning av tokens och tillgänglighet",
    de: "KI-Inspektor für Tokens und Barrierefreiheit",
    es: "Inspector de tokens y accesibilidad con IA",
    da: "AI-inspektør til tokens og tilgængelighed",
  },
  summary: {
    en: 'A design system where AI governs semantic token naming, contrast auditing, and live WCAG remediation.',
    fi: 'Suunnittelujärjestelmä, jossa tekoäly ohjaa semanttista nimeämistä ja saavutettavuuden varmistusta.',
    ar: 'نظام تصميم يوظف الذكاء الاصطناعي في تسمية الرموز وفحص التباين ومعالجة الوصول الشامل حياً.',
    sv: "Ett designsystem där AI hjälper till att namnge semantiska tokens, granska kontrast och åtgärda WCAG-problem.",
    de: "Ein Designsystem mit KI für die Benennung semantischer Tokens, Kontrastprüfungen und direkte WCAG-Korrekturen.",
    es: "Un sistema de diseño con IA para nombrar tokens semánticos, auditar el contraste y corregir problemas de WCAG.",
    da: "Et designsystem med AI til navngivning af semantiske tokens, kontrastkontrol og rettelse af WCAG-problemer.",
  },
  seo: {
    en: {
      title: 'Axiom Case Study | Portfolio',
      description: 'A design system where AI is part of the foundation, not an afterthought.',
    },
    fi: {
      title: 'Axiom-tapaustutkimus | Portfolio',
      description: 'Suunnittelujärjestelmä, jossa tekoäly on osa perustaa eikä jälkikäteen lisätty.',
    },
    ar: {
      title: 'دراسة حالة Axiom',
      description: 'نظام تصميم يشكّل فيه الذكاء الاصطناعي جزءًا من الأساس، لا إضافة لاحقة.',
    },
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
