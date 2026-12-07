import PortfolioClient from '@/components/portfolio/PortfolioClient';
import type { PortfolioCardItem } from '@/components/portfolio/PortfolioCard';
import { Metadata } from 'next';
import { i18n, alternateLanguages } from '@/i18n';

export function generateStaticParams() {
  return i18n.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://alux.space';
  const localizedMetadata = {
    en: {
      title: 'Portfolio & Live Applications | Ali Al-Zuhairi',
      description:
        'Explore 11 UX design, AI product architecture, and product leadership case studies with live iOS 26, Android 16, and desktop prototypes.',
    },
    fi: {
      title: 'Portfolio & Interaktiiviset Sovellukset | Ali Al-Zuhairi',
      description:
        'Tutustu 11 UX-suunnittelun, tekoälyarkkitehtuurin ja tuotejohtajuuden tapaustutkimukseen sekä eläviin iOS-, Android- ja työpöytäprototyyppeihin.',
    },
    ar: {
      title: 'معرض الأعمال والتطبيقات التفاعلية | علي الزهيري',
      description:
        'استكشف 11 دراسة حالة في قيادة المنتجات وأنظمة التصميم والذكاء الاصطناعي مع تطبيقات تفاعلية حية لـ iOS 26 وAndroid 16 والويب.',
    },
  };

  const metadata =
    localizedMetadata[locale as keyof typeof localizedMetadata] || localizedMetadata.en;

  return {
    title: metadata.title,
    description: metadata.description,
    alternates: {
      canonical: `${baseUrl}/${locale}/portfolio`,
      languages: alternateLanguages(baseUrl, '/portfolio'),
    },
  };
}

export default async function PortfolioPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  const portfolioItems: PortfolioCardItem[] = [
    // TIER 1: FLAGSHIP MULTI-PLATFORM ECOSYSTEMS
    {
      tier: 'flagship',
      title: {
        en: 'Workflow Platform',
        fi: 'Työnkulkualusta',
        ar: 'منصة سير العمل والتعاون الذكي',
      },
      type: {
        en: 'Multi-OS AI Collaboration',
        fi: 'Monialustainen AI-yhteistyö',
        ar: 'منظومة تعاون ذكية متعددة المنصات',
      },
      desc: {
        en: 'Enterprise collaboration hub featuring AI morning briefings, intelligent workspaces, native iOS 26 & Android 16 apps, and a full desktop portal.',
        fi: 'Yritystason yhteistyöalusta tekoälyn aamukatsauksella, älykkäillä työtiloilla sekä iOS 26-, Android 16- ja työpöytäsovelluksilla.',
        ar: 'منظومة عمل مؤسسية تجمع الملخص الصباحي الذكي ومساحات العمل وتطبيقات iOS 26 وAndroid 16 وبوابة إدارة مكتبية.',
      },
      link: `/${locale}/portfolio/workflow`,
      gradient: 'from-ds-blue-400 to-primary-500',
      status: { en: 'Published', fi: 'Julkaistu', ar: 'منشور', type: 'accomplished' },
      category: 'prototype',
      metrics: ['92% Copilot Adoption', 'iOS · Android · Web'],
      platforms: [
        { label: 'Web Portal', href: `/${locale}/portfolio/workflow/admin` },
        { label: 'iOS 26', href: '/mobile/workflow/ios' },
        { label: 'Android 16', href: '/mobile/workflow/android' },
      ],
      photo: { url: '/images/portfolio/workflow/cover.jpg' },
      displayState: 'published',
    },
    {
      tier: 'flagship',
      title: {
        en: 'AI Market Intelligence',
        fi: 'Tekoälypohjainen markkinatieto',
        ar: 'منصة ذكاء الأسواق المالية',
      },
      type: {
        en: 'Institutional Fintech Mobile',
        fi: 'Fintech-mobiilisovellus',
        ar: 'محطة أبحاث مالية ذكية للجوال',
      },
      desc: {
        en: 'Source-grounded financial research terminal delivering cited SEC/earnings synthesis, scrubbable multi-timeframe charts, and AI volatility alerts.',
        fi: 'Lähdeviitteellinen sijoitustutkimussovellus reaaliaikaisilla tulosyhteenvedoilla, vuorovaikutteisilla kaavioilla ja älykkäillä hälytyksillä.',
        ar: 'تطبيق أبحاث مالية للمؤسسات يقدم ملخصات أرباح موثقة بالمصادر الرسمية ومخططات سعرية تفاعلية وتنبيهات فورية.',
      },
      link: `/${locale}/portfolio/market-intelligence`,
      gradient: 'from-ds-blue-600 to-ds-indigo-500',
      status: { en: 'Published', fi: 'Julkaistu', ar: 'منشور', type: 'accomplished' },
      category: 'prototype',
      metrics: ['100% Cited Answers', 'iOS 26 · Android 16'],
      platforms: [
        { label: 'iOS 26', href: '/mobile/market-intelligence/ios' },
        { label: 'Android 16', href: '/mobile/market-intelligence/android' },
      ],
      photo: { url: '/images/portfolio/market/market-intellegence.jpg' },
      displayState: 'published',
    },
    {
      tier: 'flagship',
      title: {
        en: 'Career Coach & Job Seeker',
        fi: 'Uravalmentaja & Työnhaku',
        ar: 'مدرب المسار المهني والبحث عن عمل',
      },
      type: {
        en: 'Consumer AI Mobile App',
        fi: 'AI-työnhakusovellus',
        ar: 'تطبيق ذكي للتوظيف والتدريب المهني',
      },
      desc: {
        en: 'Transparent local job discovery pairing explainable fit scoring ("Why 94% match") with 1-tap smart apply and mock-interview coaching.',
        fi: 'Läpinäkyvä työnhakusovellus, joka yhdistää selitettävän sopivuusprosentin, yhden painalluksen haun ja tekoälyvalmentajan.',
        ar: 'منصة شفافة لاكتشاف الوظائف تجمع تفسير نسبة التوافق مع التقديم الذكي السريع ومدرب المقابلات التفاعلي.',
      },
      link: `/${locale}/portfolio/jobseeking`,
      gradient: 'from-primary-400 to-ds-pink-500',
      status: { en: 'Published', fi: 'Julkaistu', ar: 'منشور', type: 'accomplished' },
      category: 'prototype',
      metrics: ['94% Match Clarity', '3.2× Apply Speed'],
      platforms: [
        { label: 'iOS 26', href: '/mobile/jobseeking/ios' },
        { label: 'Android 16', href: '/mobile/jobseeking/android' },
      ],
      photo: { url: '/images/portfolio/jobseeking/cover.jpg' },
      displayState: 'published',
    },

    // TIER 2: STRATEGY, GOVERNANCE & DESIGN SYSTEMS
    {
      tier: 'strategy',
      title: {
        en: 'Healthcare Product Prioritization',
        fi: 'Terveydenhuollon tuotepriorisointi',
        ar: 'أولويات منتجات الرعاية الصحية',
      },
      type: {
        en: 'Product Ownership + Simulator',
        fi: 'Tuotehallinta + Simulaattori',
        ar: 'ملكية المنتج + محاكي مفاضلات',
      },
      desc: {
        en: 'Balancing clinical compliance, tech debt, and ARR in healthcare SaaS—with an interactive trade-off simulator and executive presentation exporter.',
        fi: 'Kliinisen vaatimustenmukaisuuden, teknisen velan ja kasvun tasapainotus — mukana interaktiivinen priorisointisimulaattori ja esitysvienti.',
        ar: 'الموازنة بين الامتثال الطبي والدين التقني ونمو الإيرادات — مع محاكي قرارات تفاعلي ومُصدّر عروض تنفيذية.',
      },
      link: `/${locale}/portfolio/healthcare-prioritization`,
      gradient: 'from-ds-blue-500 to-ds-cyan-400',
      status: { en: 'Published', fi: 'Julkaistu', ar: 'منشور', type: 'accomplished' },
      category: 'case-study',
      metrics: ['Interactive Simulator', 'PDF/PPTX Deck'],
      photo: { url: '/images/portfolio/healthcare/healthcare.jpg' },
      displayState: 'published',
    },
    {
      tier: 'strategy',
      title: {
        en: 'Inclusive Design System',
        fi: 'Inklusiivinen suunnittelujärjestelmä',
        ar: 'نظام التصميم الشامل (WCAG 2.2)',
      },
      type: {
        en: 'Design Systems & WCAG 2.2',
        fi: 'Design System & Saavutettavuus',
        ar: 'أنظمة التصميم والوصول الشامل',
      },
      desc: {
        en: 'Building accessible, multi-theme, multi-script design foundations from day zero so inclusive digital products scale effortlessly.',
        fi: 'Saavutettavan ja moniteemaisen suunnittelujärjestelmän rakentaminen alusta alkaen.',
        ar: 'بناء نظام تصميم شامل متعدد المظاهر واللغات وفق معيار WCAG 2.2 AA منذ اللحظة الأولى.',
      },
      link: `/${locale}/portfolio/accessibility`,
      gradient: 'from-ds-indigo-400 to-primary-500',
      status: { en: 'Published', fi: 'Julkaistu', ar: 'منشور', type: 'accomplished' },
      category: 'case-study',
      metrics: ['WCAG 2.2 AA', 'Multi-Theme Tokens'],
      photo: { url: '/images/portfolio/accessibility/accessiblity-showcase.jpg' },
      displayState: 'published',
    },
    {
      tier: 'strategy',
      title: {
        en: 'Game Development Strategy',
        fi: 'Pelinkehitysstrategia',
        ar: 'استراتيجية تطوير وإطلاق الألعاب',
      },
      type: {
        en: 'Quantitative Product Strategy',
        fi: 'Dataohjattu tuotestrategia',
        ar: 'استراتيجية منتج مبنية على البيانات',
      },
      desc: {
        en: 'End-to-end player persona telemetry, core-loop economy modeling, launch funnel planning, and long-term retention mechanics.',
        fi: 'Kokonaisvaltainen pelaajapersoonien, pelitalouden, julkaisusuunnitelman ja pysyvyyden strategia.',
        ar: 'تحليل شخصيات اللاعبين ونمذجة اقتصاد اللعب وخطة الإطلاق والاحتفاظ طويل الأمد.',
      },
      link: `/${locale}/portfolio/game-strategy`,
      gradient: 'from-ds-error to-accent',
      status: { en: 'Published', fi: 'Julkaistu', ar: 'منشور', type: 'accomplished' },
      category: 'case-study',
      metrics: ['Retention Modeling', 'GTM Architecture'],
      photo: { url: '/images/portfolio/game-dev/cover.jpg' },
      displayState: 'published',
    },

    // TIER 3: AI-NATIVE UX SERIES & DESKTOP LABS
    {
      tier: 'ai-ux',
      title: {
        en: 'PromptForge Studio',
        fi: 'PromptForge Studio',
        ar: 'استوديو PromptForge المكتبي',
      },
      type: {
        en: 'Desktop AI UI Workbench',
        fi: 'Työpöydän AI UI -studio',
        ar: 'مختبر توليد الواجهات المهيكلة',
      },
      desc: {
        en: 'Interactive split-pane desktop workbench converting structured product intent into tokenized, accessible UI specifications.',
        fi: 'Vuorovaikutteinen työpöytästudio, joka muuntaa jäsennetyt kehotteet tokenisoiduiksi käyttöliittymiksi.',
        ar: 'استوديو مكتبي تفاعلي يحوّل الأوامر المهيكلة إلى واجهات استخدام متوافقة مع رموز التصميم.',
      },
      link: `/${locale}/portfolio/promptforge`,
      gradient: 'from-primary-500 to-ds-indigo-500',
      status: { en: 'Published', fi: 'Julkaistu', ar: 'منشور', type: 'accomplished' },
      category: 'prototype',
      metrics: ['Live Desktop Studio', 'Token JSON Spec'],
      photo: { url: '/images/portfolio/five-cases/PromptForge.jpg' },
      displayState: 'published',
    },
    {
      tier: 'ai-ux',
      title: {
        en: 'Axiom AI Design System',
        fi: 'Axiom AI -suunnittelujärjestelmä',
        ar: 'نظام Axiom المدعوم بالذكاء الاصطناعي',
      },
      type: {
        en: 'AI Token & A11y Inspector',
        fi: 'AI-tokenit & Tarkastustyökalu',
        ar: 'فاحص الرموز والوصول الذكي',
      },
      desc: {
        en: 'A design system where AI governs semantic token naming, contrast auditing, and live WCAG remediation.',
        fi: 'Suunnittelujärjestelmä, jossa tekoäly ohjaa semanttista nimeämistä ja saavutettavuuden varmistusta.',
        ar: 'نظام تصميم يوظف الذكاء الاصطناعي في تسمية الرموز وفحص التباين ومعالجة الوصول الشامل حياً.',
      },
      link: `/${locale}/portfolio/axiom`,
      gradient: 'from-ds-emerald-600 to-ds-cyan-400',
      status: { en: 'Published', fi: 'Julkaistu', ar: 'منشور', type: 'accomplished' },
      category: 'prototype',
      metrics: ['40+ Core Primitives', 'Live A11y Sandbox'],
      photo: { url: '/images/portfolio/five-cases/Axiom.jpg' },
      displayState: 'published',
    },
    {
      tier: 'ai-ux',
      title: {
        en: 'Delegate',
        fi: 'Delegate',
        ar: 'Delegate لتدفقات الوكلاء الأذكياء',
      },
      type: {
        en: 'Agentic AI Workflows',
        fi: 'Agentti-tekoälyn työnkulut',
        ar: 'تصميم الثقة في الوكلاء الأذكياء',
      },
      desc: {
        en: 'Designing progressive autonomy dials, live intervention controls, and transparent audit trails for multi-step AI agents.',
        fi: 'Autonomiatasojen, keskeytysohjauksen ja läpinäkyvän lokituksen suunnittelu tekoälyagenteille.',
        ar: 'تصميم مستويات الاستقلالية وأدوات التدخل الفوري وسجلات التدقيق للوكلاء متعددي الخطوات.',
      },
      link: `/${locale}/portfolio/delegate`,
      gradient: 'from-ds-gold-600 to-accent',
      status: { en: 'Published', fi: 'Julkaistu', ar: 'منشور', type: 'accomplished' },
      category: 'case-study',
      metrics: ['Autonomy Simulator', '5 Agent UX Laws'],
      photo: { url: '/images/portfolio/five-cases/Delegate.jpg' },
      displayState: 'published',
    },
    {
      tier: 'ai-ux',
      title: {
        en: 'Intelligence by Design',
        fi: 'Intelligence by Design',
        ar: 'الذكاء في صميم التصميم',
      },
      type: {
        en: 'Live Product AI Telemetry',
        fi: 'Tuotannon AI-vaikuttavuus',
        ar: 'قياس أثر الذكاء الاصطناعي الحقيقي',
      },
      desc: {
        en: 'Measuring real-world AI workflow acceleration in enterprise analytics: -40% time-to-insight and SUS score lift from 67 → 81.',
        fi: 'Tekoälyintegraation mitattu vaikutus tuotantoympäristössä: -40 % raportointiaika ja SUS-nousu 67 → 81.',
        ar: 'توثيق الأثر الفعلي لدمج الذكاء الاصطناعي في منتج مؤسسي حي: تقليص زمن الوصول للرؤى بنسبة 40%.',
      },
      link: `/${locale}/portfolio/intelligence-by-design`,
      gradient: 'from-ds-blue-600 to-ds-cyan-500',
      status: { en: 'Published', fi: 'Julkaistu', ar: 'منشور', type: 'accomplished' },
      category: 'case-study',
      metrics: ['-40% Time-to-Insight', 'SUS 67 → 81'],
      photo: { url: '/images/portfolio/five-cases/IntelligencebyDesign.jpg' },
      displayState: 'published',
    },
    {
      tier: 'ai-ux',
      title: {
        en: 'Prompt as UX',
        fi: 'Prompt as UX',
        ar: 'هندسة الأوامر كتجربة مستخدم',
      },
      type: {
        en: 'Conversational Ergonomics',
        fi: 'Keskustelullinen ergonomia',
        ar: 'بيئة التفاعل اللغوي والقصدي',
      },
      desc: {
        en: 'Reframing prompt engineering as core UX architecture—with before/after intent comparators and a 5-pillar specification model.',
        fi: 'Kehotesuunnittelun jäsentäminen UX-arkkitehtuuriksi ennen/jälkeen-vertailujen ja viiden pilarin mallin avulla.',
        ar: 'إعادة صياغة هندسة الأوامر كفرع أصيل من تصميم تجربة المستخدم مع مقارنات عملية قبل وبعد.',
      },
      link: `/${locale}/portfolio/prompt-as-ux`,
      gradient: 'from-ds-pink-500 to-ds-pink-400',
      status: { en: 'Published', fi: 'Julkaistu', ar: 'منشور', type: 'accomplished' },
      category: 'case-study',
      metrics: ['30+ Blueprints', 'Before/After Lab'],
      photo: { url: '/images/portfolio/five-cases/PromptasUX.jpg' },
      displayState: 'published',
    },
  ];

  return <PortfolioClient items={portfolioItems} />;
}
