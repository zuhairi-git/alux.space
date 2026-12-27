import type { Project } from '../schema';

const project: Project = {
  slug: 'healthcare-prioritization',
  tier: 'strategy',
  kind: 'case-study',
  state: 'published',
  cover: '/images/portfolio/healthcare/healthcare.jpg',
  icon: 'verified',
  keywords: ['healthcare', 'prioritization', 'compliance', 'simulator', 'deck'],
  translated: ['en', 'fi', 'ar'],
  title: {
    en: 'Healthcare Product Prioritization',
    fi: 'Terveydenhuollon tuotepriorisointi',
    ar: 'أولويات منتجات الرعاية الصحية',
    sv: "Produktprioritering inom vården",
    de: "Produktpriorisierung im Gesundheitswesen",
    es: "Priorización de producto en el sector sanitario",
    da: "Produktprioritering i sundhedsvæsenet",
  },
  discipline: {
    en: 'Product Ownership + Simulator',
    fi: 'Tuotehallinta + Simulaattori',
    ar: 'ملكية المنتج + محاكي مفاضلات',
    sv: "Produktägarskap och simulator",
    de: "Product Ownership und Simulator",
    es: "Gestión de producto y simulador",
    da: "Produktejerskab og simulator",
  },
  summary: {
    en: 'Balancing clinical compliance, tech debt, and ARR in healthcare SaaS—with an interactive trade-off simulator and executive presentation exporter.',
    fi: 'Kliinisen vaatimustenmukaisuuden, teknisen velan ja kasvun tasapainotus — mukana interaktiivinen priorisointisimulaattori ja esitysvienti.',
    ar: 'الموازنة بين الامتثال الطبي والدين التقني ونمو الإيرادات — مع محاكي قرارات تفاعلي ومُصدّر عروض تنفيذية.',
    sv: "Avvägningar mellan kliniska krav, teknisk skuld och återkommande intäkter i vård-SaaS, med interaktiv simulator och export av presentationer för ledningen.",
    de: "Abwägung zwischen klinischen Vorgaben, technischen Schulden und wiederkehrenden Umsätzen in Gesundheits-SaaS, mit interaktivem Simulator und Präsentationsexport.",
    es: "Equilibrio entre cumplimiento clínico, deuda técnica e ingresos recurrentes en SaaS sanitario, con simulador interactivo y exportación de presentaciones ejecutivas.",
    da: "Afvejning mellem kliniske krav, teknisk gæld og tilbagevendende omsætning i sundheds-SaaS, med interaktiv simulator og eksport af præsentationer til ledelsen.",
  },
  seo: {
    en: {
      title: 'Healthcare Product Prioritization Case Study | Portfolio',
      description: 'A case study on resolving conflicts between QA and Engineering leadership while maintaining delivery momentum in a regulated healthcare environment.',
    },
    fi: {
      title: 'Terveydenhuollon tuotepriorisointi: tapaustutkimus | Portfolio',
      description: 'Tapaustutkimus konfliktien ratkaisemisesta QA:n ja teknisen johdon välillä säilyttäen samalla toimitusvarmuuden säännellyssä terveydenhuoltoympäristössä.',
    },
    ar: {
      title: 'دراسة حالة ترتيب أولويات منتج صحي',
      description: 'دراسة حالة عن حل الخلاف بين ضمان الجودة وقيادة الهندسة مع الحفاظ على وتيرة التسليم في بيئة رعاية صحية خاضعة للتنظيم.',
    },
  },
  metrics: [],
  highlights: ['Interactive Simulator', 'PDF/PPTX Deck'],
};

export default project;
