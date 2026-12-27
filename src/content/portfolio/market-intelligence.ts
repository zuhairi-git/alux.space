import type { Project } from '../schema';

const project: Project = {
  slug: 'market-intelligence',
  tier: 'flagship',
  kind: 'prototype',
  state: 'published',
  cover: '/images/portfolio/market/market-intellegence.jpg',
  icon: 'candlestick_chart',
  keywords: ['market', 'intelligence', 'financial', 'enterprise', 'case', 'study'],
  translated: ['en', 'fi', 'ar'],
  title: {
    en: 'AI Market Intelligence',
    fi: 'Tekoälypohjainen markkinatieto',
    ar: 'منصة ذكاء الأسواق المالية',
    sv: "AI-baserad marknadsanalys",
    de: "KI-gestützte Marktanalyse",
    es: "Inteligencia de mercado con IA",
    da: "AI-baseret markedsanalyse",
  },
  discipline: {
    en: 'Institutional Fintech Mobile',
    fi: 'Fintech-mobiilisovellus',
    ar: 'محطة أبحاث مالية ذكية للجوال',
    sv: "Mobil fintech för institutioner",
    de: "Mobile Fintech für Institutionen",
    es: "Fintech móvil institucional",
    da: "Mobil fintech til institutioner",
  },
  summary: {
    en: 'Source-grounded financial research terminal delivering cited SEC/earnings synthesis, scrubbable multi-timeframe charts, and AI volatility alerts.',
    fi: 'Lähdeviitteellinen sijoitustutkimussovellus reaaliaikaisilla tulosyhteenvedoilla, vuorovaikutteisilla kaavioilla ja älykkäillä hälytyksillä.',
    ar: 'تطبيق أبحاث مالية للمؤسسات يقدم ملخصات أرباح موثقة بالمصادر الرسمية ومخططات سعرية تفاعلية وتنبيهات فورية.',
    sv: "Finansiell analysterminal med källbelagda rapportöversikter från SEC, interaktiva diagram och AI-baserade volatilitetsaviseringar.",
    de: "Finanzanalyse mit quellenbasierten SEC- und Ergebnisübersichten, interaktiven Zeitreihen und KI-Volatilitätsmeldungen.",
    es: "Terminal financiero con resúmenes de informes SEC y resultados con fuentes, gráficos interactivos y alertas de volatilidad con IA.",
    da: "Finansiel analyseterminal med kildebelagte SEC- og regnskabsoversigter, interaktive diagrammer og AI-baserede volatilitetsbeskeder.",
  },
  seo: {
    en: {
      title: 'AI-Powered Market Intelligence Mobile App | Portfolio',
      description: 'A comprehensive case study on designing a mobile-first, AI-powered market intelligence application for enterprise users relying on trusted financial content.',
    },
    fi: {
      title: 'Tekoälypohjainen markkinatiedon mobiilisovellus | Portfolio',
      description: 'Kattava tapaustutkimus mobiililähtöisen, tekoälypohjaisen markkinatietosovelluksen suunnittelusta yrityskäyttäjille, jotka luottavat luotettavaan taloudelliseen sisältöön.',
    },
    ar: {
      title: 'تطبيق ذكي لمعلومات السوق: دراسة حالة',
      description: 'دراسة حالة عن تصميم تطبيق جوال مدعوم بالذكاء الاصطناعي لمعلومات السوق، موجّه إلى المستخدمين في المؤسسات الذين يعتمدون على محتوى مالي موثوق.',
    },
  },
  metrics: [
    {
      text: { en: '100% Cited Answers' },
      source: 'illustrative',
    },
  ],
  highlights: ['iOS 26 · Android 16'],
  prototypes: [
    {
      id: 'market-intelligence-ios',
      platform: 'ios',
      label: 'iOS 26',
      href: '/mobile/market-intelligence/ios',
      localizedRoute: false,
      icon: 'candlestick_chart',
      summary: 'Financial Terminal, Scrubbable Charts & Cited Copilot',
      keywords: ['market', 'intelligence', 'finance', 'stocks', 'nvda', 'ios', 'mobile', 'prototype'],
    },
    {
      id: 'market-intelligence-android',
      platform: 'android',
      label: 'Android 16',
      href: '/mobile/market-intelligence/android',
      localizedRoute: false,
      icon: 'insights',
      summary: 'Material 3 Expressive Financial Research App',
      keywords: ['market', 'intelligence', 'finance', 'stocks', 'android', 'mobile', 'prototype'],
    },
  ],
};

export default project;
