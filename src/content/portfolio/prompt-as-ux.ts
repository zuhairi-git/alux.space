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
  title: {
    en: 'Prompt as UX',
    fi: 'Prompt as UX',
    ar: 'هندسة الأوامر كتجربة مستخدم',
    sv: "Prompten som användargränssnitt",
    de: "Der Prompt als Benutzeroberfläche",
    es: "El prompt como interfaz",
    da: "Prompten som brugergrænseflade",
  },
  discipline: {
    en: 'Conversational Ergonomics',
    fi: 'Keskustelullinen ergonomia',
    ar: 'بيئة التفاعل اللغوي والقصدي',
    sv: "Design för konversation",
    de: "Konversationsdesign",
    es: "Diseño conversacional",
    da: "Samtaledesign",
  },
  summary: {
    en: 'Reframing prompt engineering as core UX architecture—with before/after intent comparators and a 5-pillar specification model.',
    fi: 'Kehotesuunnittelun jäsentäminen UX-arkkitehtuuriksi ennen/jälkeen-vertailujen ja viiden pilarin mallin avulla.',
    ar: 'إعادة صياغة هندسة الأوامر كفرع أصيل من تصميم تجربة المستخدم مع مقارنات عملية قبل وبعد.',
    sv: "Promptdesign som en del av UX-arkitekturen, med jämförelser före och efter och en specifikationsmodell i fem delar.",
    de: "Prompt-Engineering als Teil der UX-Architektur, mit Vorher-nachher-Vergleichen und einem Spezifikationsmodell aus fünf Bausteinen.",
    es: "Diseño de prompts como parte de la arquitectura UX, con comparaciones de antes y después y un modelo de especificación de cinco partes.",
    da: "Promptdesign som del af UX-arkitekturen med før-og-efter-sammenligninger og en specifikationsmodel med fem dele.",
  },
  seo: {
    en: {
      title: 'Prompt as UX Case Study | Portfolio',
      description: 'What if writing prompts is the most important UX skill of the next decade?',
    },
    fi: {
      title: 'Prompt as UX -tapaustutkimus | Portfolio',
      description: 'Entä jos kehotteiden kirjoittaminen on tulevan vuosikymmenen tärkein UX-taito?',
    },
    ar: {
      title: 'دراسة حالة Prompt as UX',
      description: 'ماذا لو كانت كتابة الأوامر النصية أهم مهارة في تجربة المستخدم خلال العقد القادم؟',
    },
  },
  metrics: [
    {
      // Counted: the blueprints in the Prompt Lab (src/content/prompts). Change it when one is added.
      text: {
        en: '5 Blueprints in the Prompt Lab',
        fi: '5 kehotemallia Kehotelaboratoriossa',
        ar: '5 قوالب في مختبر الأوامر',
        sv: '5 promptmallar i labbet',
        de: '5 Prompt-Vorlagen im Labor',
        es: '5 plantillas en el laboratorio de prompts',
        da: '5 promptskabeloner i laboratoriet',
      },
      source: 'measured',
    },
  ],
  highlights: ['Before/After Lab'],
};

export default project;
