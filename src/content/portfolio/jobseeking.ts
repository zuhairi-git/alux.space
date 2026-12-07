import type { Project } from '../schema';

const project: Project = {
  slug: 'jobseeking',
  tier: 'flagship',
  kind: 'prototype',
  state: 'published',
  cover: '/images/portfolio/jobseeking/cover.jpg',
  icon: 'work_history',
  keywords: ['job', 'seeking', 'career', 'coach', 'case', 'study'],
  translated: ['en', 'fi'],
  title: {
    en: 'Career Coach & Job Seeker',
    fi: 'Uravalmentaja & Työnhaku',
    ar: 'مدرب المسار المهني والبحث عن عمل',
  },
  discipline: {
    en: 'Consumer AI Mobile App',
    fi: 'AI-työnhakusovellus',
    ar: 'تطبيق ذكي للتوظيف والتدريب المهني',
  },
  summary: {
    en: 'Transparent local job discovery pairing explainable fit scoring ("Why 94% match") with 1-tap smart apply and mock-interview coaching.',
    fi: 'Läpinäkyvä työnhakusovellus, joka yhdistää selitettävän sopivuusprosentin, yhden painalluksen haun ja tekoälyvalmentajan.',
    ar: 'منصة شفافة لاكتشاف الوظائف تجمع تفسير نسبة التوافق مع التقديم الذكي السريع ومدرب المقابلات التفاعلي.',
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
      summary: 'Explainable Match Scoring & Mock Interview Coach',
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
