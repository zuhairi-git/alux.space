import type { Project } from '../schema';

const project: Project = {
  slug: 'workflow',
  tier: 'flagship',
  kind: 'prototype',
  state: 'published',
  cover: '/images/portfolio/workflow/cover.jpg',
  icon: 'groups',
  keywords: ['workflow', 'collaboration', 'platform', 'case', 'study'],
  translated: ['en', 'fi'],
  title: { en: 'Workflow Platform', fi: 'Työnkulkualusta', ar: 'منصة سير العمل والتعاون الذكي' },
  discipline: {
    en: 'Multi-OS AI Collaboration',
    fi: 'Monialustainen AI-yhteistyö',
    ar: 'منظومة تعاون ذكية متعددة المنصات',
  },
  summary: {
    en: 'Enterprise collaboration hub featuring AI morning briefings, intelligent workspaces, native iOS 26 & Android 16 apps, and a full desktop portal.',
    fi: 'Yritystason yhteistyöalusta tekoälyn aamukatsauksella, älykkäillä työtiloilla sekä iOS 26-, Android 16- ja työpöytäsovelluksilla.',
    ar: 'منظومة عمل مؤسسية تجمع الملخص الصباحي الذكي ومساحات العمل وتطبيقات iOS 26 وAndroid 16 وبوابة إدارة مكتبية.',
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
