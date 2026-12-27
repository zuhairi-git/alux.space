import type { Project } from '../schema';

const project: Project = {
  slug: 'jobseeking',
  tier: 'flagship',
  kind: 'prototype',
  state: 'published',
  cover: '/images/portfolio/jobseeking/cover.jpg',
  icon: 'work_history',
  keywords: ['job', 'seeking', 'career', 'coach', 'case', 'study'],
  translated: ['en', 'fi', 'ar'],
  title: {
    en: 'Career Coach & Job Seeker',
    fi: 'Uravalmentaja ja työnhaku',
    ar: 'مدرب المسار المهني والبحث عن عمل',
    sv: "Karriärcoach och jobbsökning",
    de: "Karrierecoach und Jobsuche",
    es: "Orientación profesional y búsqueda de empleo",
    da: "Karrierecoach og jobsøgning",
  },
  discipline: {
    en: 'Consumer AI Mobile App',
    fi: 'AI-työnhakusovellus',
    ar: 'تطبيق ذكي للتوظيف والتدريب المهني',
    sv: "AI-app för konsumenter",
    de: "Mobile KI-App für Verbraucher",
    es: "Aplicación móvil de IA para consumidores",
    da: "Mobil AI-app til forbrugere",
  },
  summary: {
    en: 'Transparent local job discovery pairing explainable fit scoring with quick apply and interview coaching.',
    fi: 'Läpinäkyvä työnhakusovellus, joka yhdistää selitettävän sopivuusprosentin, pikahakemuksen ja tekoälyvalmentajan.',
    ar: 'منصة شفافة لاكتشاف الوظائف تجمع تفسير نسبة التوافق مع التقديم الذكي السريع ومدرب المقابلات التفاعلي.',
    sv: "Lokal jobbsökning med förklarbara matchningspoäng, snabbansökan och intervjuträning.",
    de: "Lokale Jobsuche mit nachvollziehbarer Eignungsbewertung, Schnellbewerbung und Interviewtraining.",
    es: "Búsqueda de empleo local con puntuación de compatibilidad explicable, solicitud rápida y práctica de entrevistas.",
    da: "Lokal jobsøgning med forklarlig matchscore, hurtig ansøgning og interviewtræning.",
  },
  seo: {
    en: {
      title: 'Job Seeking Application Case Study | Portfolio',
      description: 'A mobile app designed to streamline job searches—especially for local, part-time, and weekend work.',
    },
    fi: {
      title: 'Työnhakusovelluksen tapaustutkimus | Portfolio',
      description: 'Mobiilisovellus, joka on suunniteltu helpottamaan työnhakua—erityisesti paikallisia, osa-aikaisia ja viikonlopputöitä.',
    },
    ar: {
      title: 'دراسة حالة تطبيق البحث عن عمل',
      description: 'تطبيق جوال يبسّط البحث عن عمل، ولا سيما الوظائف المحلية وبدوام جزئي وفي عطلة نهاية الأسبوع.',
    },
  },
  metrics: [
    {
      text: { en: '94% Match Clarity' },
      source: 'illustrative',
    },
    {
      text: { en: '3.2× Apply Speed' },
      source: 'illustrative',
    },
  ],
  highlights: [],
  prototypes: [
    {
      id: 'jobseeking-ios',
      platform: 'ios',
      label: 'iOS 26',
      href: '/mobile/jobseeking/ios',
      localizedRoute: false,
      icon: 'work_history',
      summary: 'Explainable Match Scoring & Interview Coach',
      keywords: ['job', 'seeker', 'career', 'coach', 'cv', 'ios', 'mobile', 'prototype'],
    },
    {
      id: 'jobseeking-android',
      platform: 'android',
      label: 'Android 16',
      href: '/mobile/jobseeking/android',
      localizedRoute: false,
      icon: 'work',
      summary: 'Material 3 Expressive Local Job Discovery',
      keywords: ['job', 'seeker', 'career', 'coach', 'android', 'mobile', 'prototype'],
    },
  ],
};

export default project;
