import type { Project } from '../schema';

const project: Project = {
  slug: 'game-strategy',
  tier: 'strategy',
  kind: 'case-study',
  state: 'published',
  cover: '/images/portfolio/game-dev/cover.jpg',
  icon: 'rocket_launch',
  keywords: ['game', 'strategy', 'retention', 'telemetry'],
  translated: ['en', 'fi'],
  title: {
    en: 'Game Development Strategy',
    fi: 'Pelinkehitysstrategia',
    ar: 'استراتيجية تطوير وإطلاق الألعاب',
    sv: "Strategi för spelutveckling",
    de: "Strategie für die Spieleentwicklung",
    es: "Estrategia de desarrollo de videojuegos",
    da: "Strategi for spiludvikling",
  },
  discipline: {
    en: 'Quantitative Product Strategy',
    fi: 'Dataohjattu tuotestrategia',
    ar: 'استراتيجية منتج مبنية على البيانات',
    sv: "Kvantitativ produktstrategi",
    de: "Quantitative Produktstrategie",
    es: "Estrategia cuantitativa de producto",
    da: "Kvantitativ produktstrategi",
  },
  summary: {
    en: 'End-to-end player persona telemetry, core-loop economy modeling, launch funnel planning, and long-term retention mechanics.',
    fi: 'Kokonaisvaltainen pelaajapersoonien, pelitalouden, julkaisusuunnitelman ja pysyvyyden strategia.',
    ar: 'تحليل شخصيات اللاعبين ونمذجة اقتصاد اللعب وخطة الإطلاق والاحتفاظ طويل الأمد.',
    sv: "Spelardata per målgrupp, modellering av spelets kärnekonomi, lanseringsplanering och långsiktig spelarretention.",
    de: "Spielerdaten nach Zielgruppe, Modellierung der Kernspielökonomie, Planung der Markteinführung und langfristige Spielerbindung.",
    es: "Telemetría por perfil, modelado de la economía del bucle de juego, planificación del lanzamiento y retención a largo plazo.",
    da: "Spillerdata pr. målgruppe, modellering af spillets kerneøkonomi, lanceringsplan og langsigtet spillerfastholdelse.",
  },
  metrics: [],
  highlights: ['Retention Modeling', 'GTM Architecture'],
};

export default project;
