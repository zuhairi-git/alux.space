import type { Project } from '../schema';

const project: Project = {
  slug: 'delegate',
  tier: 'ai-ux',
  kind: 'case-study',
  state: 'published',
  cover: '/images/portfolio/five-cases/Delegate.jpg',
  icon: 'smart_toy',
  keywords: ['delegate', 'agentic', 'workflows', 'autonomy', 'trust'],
  translated: ['en', 'fi', 'ar'],
  title: {
    en: 'Delegate',
    fi: 'Delegate',
    ar: 'Delegate لتدفقات الوكلاء الأذكياء',
    sv: "Delegate",
    de: "Delegate",
    es: "Delegate",
    da: "Delegate",
  },
  discipline: {
    en: 'Agentic AI Workflows',
    fi: 'Agenttitekoälyn työnkulut',
    ar: 'تصميم الثقة في الوكلاء الأذكياء',
    sv: "Agentbaserade AI-flöden",
    de: "Agentenbasierte KI-Workflows",
    es: "Flujos de trabajo con agentes de IA",
    da: "Arbejdsgange med AI-agenter",
  },
  summary: {
    en: 'Designing progressive autonomy dials, live intervention controls, and transparent audit trails for multi-step AI agents.',
    fi: 'Autonomiatasojen, keskeytysohjauksen ja läpinäkyvän lokituksen suunnittelu tekoälyagenteille.',
    ar: 'تصميم مستويات الاستقلالية وأدوات التدخل الفوري وسجلات التدقيق للوكلاء متعددي الخطوات.',
    sv: "Justerbar autonomi, kontroller för att ingripa direkt och tydliga granskningsloggar för AI-agenter som arbetar i flera steg.",
    de: "Abgestufte Autonomie, Eingriffsmöglichkeiten in Echtzeit und transparente Auditprotokolle für mehrstufige KI-Agenten.",
    es: "Autonomía gradual, controles de intervención en tiempo real y registros de auditoría claros para agentes de IA de varios pasos.",
    da: "Gradvis autonomi, mulighed for at gribe ind i realtid og gennemskuelige revisionslogfiler for AI-agenter med flere trin.",
  },
  seo: {
    en: {
      title: 'Delegate Case Study | Portfolio',
      description: 'Designing trust, transparency, and control for agentic AI workflows.',
    },
    fi: {
      title: 'Delegate-tapaustutkimus | Portfolio',
      description: 'Luottamuksen, läpinäkyvyyden ja hallinnan suunnittelu agenttipohjaisiin tekoälytyönkulkuihin.',
    },
    ar: {
      title: 'دراسة حالة Delegate',
      description: 'تصميم الثقة والشفافية والتحكم في سير العمل القائم على وكلاء الذكاء الاصطناعي.',
    },
  },
  metrics: [],
  highlights: ['Autonomy Simulator', '5 Agent UX Laws'],
};

export default project;
