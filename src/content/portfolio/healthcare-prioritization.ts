import type { Project } from '../schema';

const project: Project = {
  slug: 'healthcare-prioritization',
  tier: 'strategy',
  kind: 'case-study',
  state: 'published',
  cover: '/images/portfolio/healthcare/healthcare.jpg',
  icon: 'verified',
  keywords: ['healthcare', 'prioritization', 'buddy', 'compliance', 'simulator', 'deck'],
  translated: ['en', 'fi'],
  title: {
    en: 'Healthcare Product Prioritization',
    fi: 'Terveydenhuollon tuotepriorisointi',
    ar: 'أولويات منتجات الرعاية الصحية',
  },
  discipline: {
    en: 'Product Ownership + Simulator',
    fi: 'Tuotehallinta + Simulaattori',
    ar: 'ملكية المنتج + محاكي مفاضلات',
  },
  summary: {
    en: 'Balancing clinical compliance, tech debt, and ARR in healthcare SaaS—with an interactive trade-off simulator and executive presentation exporter.',
    fi: 'Kliinisen vaatimustenmukaisuuden, teknisen velan ja kasvun tasapainotus — mukana interaktiivinen priorisointisimulaattori ja esitysvienti.',
    ar: 'الموازنة بين الامتثال الطبي والدين التقني ونمو الإيرادات — مع محاكي قرارات تفاعلي ومُصدّر عروض تنفيذية.',
  },
  metrics: [],
  highlights: ['Interactive Simulator', 'PDF/PPTX Deck'],
};

export default project;
