import type { Project } from '../schema';

const project: Project = {
  slug: 'workflow',
  tier: 'flagship',
  kind: 'prototype',
  state: 'published',
  cover: '/images/portfolio/workflow/cover.jpg',
  icon: 'groups',
  keywords: ['workflow', 'collaboration', 'platform', 'case', 'study'],
  translated: ['en', 'fi', 'ar'],
  title: {
    en: 'Workflow Platform',
    fi: 'Työnkulkualusta',
    ar: 'منصة سير العمل والتعاون الذكي',
    sv: "Plattform för arbetsflöden",
    de: "Workflow-Plattform",
    es: "Plataforma de flujos de trabajo",
    da: "Platform til arbejdsgange",
  },
  discipline: {
    en: 'Multi-OS AI Collaboration',
    fi: 'Monialustainen AI-yhteistyö',
    ar: 'منظومة تعاون ذكية متعددة المنصات',
    sv: "AI-samarbete på flera plattformar",
    de: "Plattformübergreifende KI-Zusammenarbeit",
    es: "Colaboración multiplataforma con IA",
    da: "AI-samarbejde på tværs af platforme",
  },
  summary: {
    en: 'Enterprise collaboration hub featuring AI morning briefings, intelligent workspaces, native iOS 26 & Android 16 apps, and a full desktop portal.',
    fi: 'Yritystason yhteistyöalusta tekoälyn aamukatsauksella, älykkäillä työtiloilla sekä iOS 26-, Android 16- ja työpöytäsovelluksilla.',
    ar: 'منظومة عمل مؤسسية تجمع الملخص الصباحي الذكي ومساحات العمل وتطبيقات iOS 26 وAndroid 16 وبوابة إدارة مكتبية.',
    sv: "Företagssamarbete med AI-morgonsammanfattningar, intelligenta arbetsytor, appar för iOS 26 och Android 16 samt en datorportal.",
    de: "Zusammenarbeit im Unternehmen mit KI-Morgenbriefings, intelligenten Arbeitsbereichen, Apps für iOS 26 und Android 16 sowie einem Desktop-Portal.",
    es: "Colaboración empresarial con informes matinales de IA, espacios de trabajo inteligentes, aplicaciones para iOS 26 y Android 16 y un portal de escritorio.",
    da: "Virksomhedssamarbejde med AI-morgenbriefinger, intelligente arbejdsrum, apps til iOS 26 og Android 16 samt en desktopportal.",
  },
  seo: {
    en: {
      title: 'Workflow Platform Case Study | Portfolio',
      description: 'A case study on building an AI-powered platform for seamless team collaboration, intelligent workspaces, and real-time activity tracking across iOS, Android, and collaboration portal.',
    },
    fi: {
      title: 'Työnkulkualustan tapaustutkimus | Portfolio',
      description: 'Tapaustutkimus tekoälypohjaisesta alustasta saumattomaan tiimityöskentelyyn, älykkäisiin työtiloihin ja reaaliaikaiseen toiminnan seurantaan iOS:lle, Androidille ja hallintaportaalille.',
    },
    ar: {
      title: 'دراسة حالة منصة سير العمل',
      description: 'منظومة عمل مؤسسية تجمع الملخص الصباحي الذكي ومساحات العمل وتطبيقات iOS 26 وAndroid 16 وبوابة إدارة مكتبية.',
    },
  },
  metrics: [
    {
      text: { en: '92% Copilot Adoption' },
      source: 'illustrative',
    },
  ],
  highlights: ['iOS · Android · Web'],
  prototypes: [
    {
      id: 'workflow-portal',
      platform: 'web',
      label: 'Web Portal',
      href: '/portfolio/workflow/admin',
      localizedRoute: true,
      icon: 'laptop_windows',
      summary: 'Desktop Web Workspace · Copilot, KPIs, Workspaces & Audit Logs',
      keywords: ['workflow', 'admin', 'portal', 'desktop', 'web', 'collaboration', 'copilot', 'table'],
    },
    {
      id: 'workflow-ios',
      platform: 'ios',
      label: 'iOS 26',
      href: '/mobile/workflow/ios',
      localizedRoute: false,
      icon: 'ios',
      summary: 'Liquid Glass Mobile App · Alux Device Studio',
      keywords: ['workflow', 'ios', 'iphone', 'liquid', 'glass', 'mobile', 'prototype'],
    },
    {
      id: 'workflow-android',
      platform: 'android',
      label: 'Android 16',
      href: '/mobile/workflow/android',
      localizedRoute: false,
      icon: 'android',
      summary: 'Material 3 Expressive Mobile App · Alux Device Studio',
      keywords: ['workflow', 'android', 'pixel', 'material', 'expressive', 'mobile', 'prototype'],
    },
  ],
};

export default project;
