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
    en: 'Live Product AI Telemetry',
    fi: 'Tuotannon AI-vaikuttavuus',
    ar: 'قياس أثر الذكاء الاصطناعي الحقيقي',
    sv: "Mätning av AI-arbetsflöden",
    de: "Messung von KI-Workflows",
    es: "Medición de flujos de trabajo con IA",
    da: "Måling af AI-arbejdsgange",
  },
  summary: {
    en: 'Measuring real-world AI workflow acceleration in enterprise analytics: -40% time-to-insight and SUS score lift from 67 → 81.',
    fi: 'Tekoälyintegraation mitattu vaikutus tuotantoympäristössä: -40 % raportointiaika ja SUS-nousu 67 → 81.',
    ar: 'توثيق الأثر الفعلي لدمج الذكاء الاصطناعي في منتج مؤسسي حي: تقليص زمن الوصول للرؤى بنسبة 40%.',
    sv: "Mätning av AI-stödda analysflöden i företag: 40 % kortare tid till insikt och ett SUS-värde som ökade från 67 till 81.",
    de: "Messung KI-gestützter Analyse-Workflows im Unternehmen: 40 % kürzere Zeit bis zur Erkenntnis und Anstieg des SUS-Werts von 67 auf 81.",
    es: "Medición de flujos de análisis empresarial con IA: 40 % menos tiempo hasta obtener una conclusión y mejora de 67 a 81 en la escala SUS.",
    da: "Måling af AI-understøttede analyseforløb i virksomheder: 40 % kortere tid til indsigt og en stigning i SUS-score fra 67 til 81.",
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
