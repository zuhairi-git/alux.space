import type { Project } from '../schema';

const project: Project = {
  slug: 'promptforge',
  tier: 'ai-ux',
  kind: 'prototype',
  state: 'published',
  cover: '/images/portfolio/five-cases/PromptForge.jpg',
  icon: 'auto_awesome',
  keywords: ['promptforge', 'studio', 'prompt', 'ui', 'generator'],
  translated: ['en', 'fi', 'ar'],
  title: {
    en: 'PromptForge Studio',
    fi: 'PromptForge Studio',
    ar: 'استوديو PromptForge المكتبي',
    sv: "PromptForge Studio",
    de: "PromptForge Studio",
    es: "PromptForge Studio",
    da: "PromptForge Studio",
  },
  discipline: {
    en: 'Desktop AI UI Workbench',
    fi: 'Työpöydän AI UI -studio',
    ar: 'مختبر توليد الواجهات المهيكلة',
    sv: "AI-verktyg för gränssnittsdesign",
    de: "KI-Werkzeug für UI-Design",
    es: "Herramienta de diseño de interfaces con IA",
    da: "AI-værktøj til grænsefladedesign",
  },
  summary: {
    en: 'Interactive split-pane desktop workbench converting structured product intent into tokenized, accessible UI specifications.',
    fi: 'Vuorovaikutteinen työpöytästudio, joka muuntaa jäsennetyt kehotteet tokenisoiduiksi käyttöliittymiksi.',
    ar: 'استوديو مكتبي تفاعلي يحوّل الأوامر المهيكلة إلى واجهات استخدام متوافقة مع رموز التصميم.',
    sv: "Ett interaktivt datorverktyg med delad vy som omvandlar strukturerade produktidéer till tillgängliga gränssnittsspecifikationer med designtokens.",
    de: "Ein interaktives Desktop-Werkzeug mit geteilter Ansicht, das strukturierte Produktideen in barrierefreie UI-Spezifikationen auf Basis von Design-Tokens überführt.",
    es: "Una herramienta de escritorio con paneles divididos que convierte ideas estructuradas de producto en especificaciones accesibles con tokens de diseño.",
    da: "Et interaktivt desktopværktøj med delt visning, der omsætter strukturerede produktidéer til tilgængelige grænsefladespecifikationer med designtokens.",
  },
  seo: {
    en: {
      title: 'PromptForge Case Study | Portfolio',
      description: 'An AI-powered design workflow tool that turns prompts into UI concepts.',
    },
    fi: {
      title: 'PromptForge-tapaustutkimus | Portfolio',
      description: 'Tekoälypohjainen suunnittelutyökalu, joka muuttaa kehotteet käyttöliittymäkonsepteiksi.',
    },
    ar: {
      title: 'دراسة حالة PromptForge',
      description: 'أداة لسير عمل التصميم مدعومة بالذكاء الاصطناعي تحوّل الأوامر النصية إلى نماذج واجهات أولية.',
    },
  },
  metrics: [],
  highlights: ['Live Desktop Studio', 'Token JSON Spec'],
};

export default project;
