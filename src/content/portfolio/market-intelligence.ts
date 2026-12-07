import type { Project } from '../schema';

const project: Project = {
  slug: 'market-intelligence',
  tier: 'flagship',
  kind: 'prototype',
  state: 'published',
  cover: '/images/portfolio/market/market-intellegence.jpg',
  icon: 'candlestick_chart',
  keywords: ['market', 'intelligence', 'financial', 'enterprise', 'case', 'study'],
  translated: ['en', 'fi'],
  title: {
    en: 'AI Market Intelligence',
    fi: 'Tekoälypohjainen markkinatieto',
    ar: 'منصة ذكاء الأسواق المالية',
  },
  discipline: {
    en: 'Institutional Fintech Mobile',
    fi: 'Fintech-mobiilisovellus',
    ar: 'محطة أبحاث مالية ذكية للجوال',
  },
  summary: {
    en: 'Source-grounded financial research terminal delivering cited SEC/earnings synthesis, scrubbable multi-timeframe charts, and AI volatility alerts.',
    fi: 'Lähdeviitteellinen sijoitustutkimussovellus reaaliaikaisilla tulosyhteenvedoilla, vuorovaikutteisilla kaavioilla ja älykkäillä hälytyksillä.',
    ar: 'تطبيق أبحاث مالية للمؤسسات يقدم ملخصات أرباح موثقة بالمصادر الرسمية ومخططات سعرية تفاعلية وتنبيهات فورية.',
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
