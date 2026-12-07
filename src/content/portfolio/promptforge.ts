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
  title: { en: 'PromptForge Studio', fi: 'PromptForge Studio', ar: 'استوديو PromptForge المكتبي' },
  discipline: {
    en: 'Desktop AI UI Workbench',
    fi: 'Työpöydän AI UI -studio',
    ar: 'مختبر توليد الواجهات المهيكلة',
  },
  summary: {
    en: 'Interactive split-pane desktop workbench converting structured product intent into tokenized, accessible UI specifications.',
    fi: 'Vuorovaikutteinen työpöytästudio, joka muuntaa jäsennetyt kehotteet tokenisoiduiksi käyttöliittymiksi.',
    ar: 'استوديو مكتبي تفاعلي يحوّل الأوامر المهيكلة إلى واجهات استخدام متوافقة مع رموز التصميم.',
  },
  metrics: [],
  highlights: ['Live Desktop Studio', 'Token JSON Spec'],
};

export default project;
