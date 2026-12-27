import type { Project } from '../schema';

const project: Project = {
  slug: 'accessibility',
  tier: 'strategy',
  kind: 'case-study',
  state: 'published',
  cover: '/images/portfolio/accessibility/accessiblity-showcase.jpg',
  icon: 'accessibility_new',
  keywords: ['inclusive', 'accessibility', 'wcag', 'design', 'system'],
  translated: ['en', 'fi', 'ar'],
  title: {
    en: 'Inclusive Design System',
    fi: 'Inklusiivinen suunnittelujärjestelmä',
    ar: 'نظام التصميم الشامل (WCAG\u00A02.2)',
    sv: "Inkluderande designsystem",
    de: "Inklusives Designsystem",
    es: "Sistema de diseño inclusivo",
    da: "Inkluderende designsystem",
  },
  discipline: {
    en: 'Design Systems & WCAG 2.2',
    fi: 'Design System & Saavutettavuus',
    ar: 'أنظمة التصميم والوصول الشامل',
    sv: "Designsystem och WCAG 2.2",
    de: "Designsysteme und WCAG 2.2",
    es: "Sistemas de diseño y WCAG 2.2",
    da: "Designsystemer og WCAG 2.2",
  },
  summary: {
    en: 'Building accessible, multi-theme, multi-script design foundations from day zero so inclusive digital products scale effortlessly.',
    fi: 'Saavutettavan ja moniteemaisen suunnittelujärjestelmän rakentaminen alusta alkaen.',
    ar: 'بناء نظام تصميم شامل متعدد المظاهر واللغات وفق معيار WCAG 2.2 AA منذ اللحظة الأولى.',
    sv: "Tillgängliga designgrunder med stöd för flera teman och skriftsystem från början.",
    de: "Barrierefreie Designgrundlagen für mehrere Themes und Schriftsysteme von Anfang an.",
    es: "Bases de diseño accesibles desde el inicio para múltiples temas y sistemas de escritura.",
    da: "Tilgængeligt designfundament til flere temaer og skriftsystemer fra starten.",
  },
  seo: {
    en: {
      title: 'Inclusive Design System Case Study | Portfolio',
      description: 'A comprehensive case study on building accessible design systems from the ground up—research-driven approach to creating inclusive digital products that work for everyone.',
    },
    fi: {
      title: 'Inklusiivinen suunnittelujärjestelmä: tapaustutkimus | Portfolio',
      description: 'Kattava tapaustutkimus saavutettavien suunnittelujärjestelmien rakentamisesta alusta alkaen—tutkimuspohjainen lähestymistapa inklusiivisten digitaalisten tuotteiden luomiseen, jotka toimivat kaikille.',
    },
    ar: {
      title: 'دراسة حالة نظام تصميم شامل للجميع',
      description: 'دراسة حالة عن بناء أنظمة تصميم سهلة الوصول من الأساس، بنهج قائم على البحث لإنشاء منتجات رقمية تعمل للجميع.',
    },
  },
  metrics: [],
  highlights: ['WCAG 2.2 AA', 'Multi-Theme Tokens'],
};

export default project;
