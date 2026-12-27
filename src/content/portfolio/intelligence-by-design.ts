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
  title: {
    en: 'Intelligence by Design',
    fi: 'Intelligence by Design',
    ar: 'الذكاء في صميم التصميم',
    sv: "Intelligens genom design",
    de: "Intelligenz durch Design",
    es: "Inteligencia a través del diseño",
    da: "Intelligens gennem design",
  },
  discipline: {
    en: 'AI in a Live Product',
    fi: 'Tekoäly tuotantokäytössä',
    ar: 'الذكاء الاصطناعي في منتج قيد الاستخدام',
    sv: "AI-arbetsflöden",
    de: "KI-Workflows",
    es: "Flujos de trabajo con IA",
    da: "AI-arbejdsgange",
  },
  summary: {
    en: 'AI workflow acceleration in enterprise analytics. Illustrative figures: −40% time-to-insight and SUS score lift from 67 → 81.',
    fi: 'Tekoälyintegraation vaikutus tuotantoympäristössä. Havainnollistavat luvut: raportointiaika −40\u00A0% ja SUS-nousu 67 → 81.',
    ar: 'دمج الذكاء الاصطناعي في منتج مؤسسي حي. رقم توضيحي: تقليص زمن الوصول إلى الرؤى بنسبة 40%.',
    sv: "AI-stödda analysflöden i företag. Illustrativa siffror: 40 % kortare tid till insikt och ett SUS-värde som ökade från 67 till 81.",
    de: "KI-gestützte Analyse-Workflows im Unternehmen. Illustrative Werte: 40 % kürzere Zeit bis zur Erkenntnis und Anstieg des SUS-Werts von 67 auf 81.",
    es: "Flujos de análisis empresarial con IA. Cifras ilustrativas: 40 % menos tiempo hasta obtener una conclusión y mejora de 67 a 81 en la escala SUS.",
    da: "AI-understøttede analyseforløb i virksomheder. Illustrative tal: 40 % kortere tid til indsigt og en stigning i SUS-score fra 67 til 81.",
  },
  seo: {
    en: {
      title: 'Intelligence by Design Case Study | Portfolio',
      description: 'AI integration in a live product at Webropol, with an illustrative before-and-after comparison of the workflow.',
    },
    fi: {
      title: 'Intelligence by Design -tapaustutkimus | Portfolio',
      description: 'Tekoälyintegraatio Webropolin tuotantokäytössä olevassa tuotteessa ja havainnollistava vertailu työnkulusta ennen ja jälkeen.',
    },
    ar: {
      title: 'دراسة حالة Intelligence by Design',
      description: 'دمج الذكاء الاصطناعي في منتج قيد الاستخدام لدى Webropol، مع مقارنة توضيحية لسير العمل قبل الدمج وبعده.',
    },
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
