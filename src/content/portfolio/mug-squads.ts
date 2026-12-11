import type { Project } from '../schema';

const project: Project = {
  slug: 'mug-squads',
  tier: 'games',
  kind: 'case-study',
  state: 'published',
  cover: '/images/portfolio/mug-squads/cover.jpg',
  icon: 'local_cafe',
  keywords: ['mug', 'squads', 'game', 'rpg', 'action', 'heroes', 'kotlin', 'compose', 'multiplatform', 'android', 'balance'],
  translated: ['en'],
  title: {
    en: 'Mug Squads',
    fi: 'Mug Squads',
    ar: 'Mug Squads',
    sv: 'Mug Squads',
    de: 'Mug Squads',
    es: 'Mug Squads',
    da: 'Mug Squads',
  },
  discipline: {
    en: 'Casual Action RPG · Systems Design',
    fi: 'Kevyt toimintaroolipeli · Järjestelmäsuunnittelu',
    ar: 'لعبة أكشن وتقمّص أدوار خفيفة · تصميم الأنظمة',
    sv: 'Avslappnat action-rollspel · Systemdesign',
    de: 'Casual-Action-RPG · Systemdesign',
    es: 'RPG de acción casual · Diseño de sistemas',
    da: 'Afslappet action-rollespil · Systemdesign',
  },
  summary: {
    en: 'Kitchen mugs as tiny heroes across 100 stages and 8 eras: 16 heroes, 55 weapons and a payout board, balanced by tests and drawn entirely in code across three art worlds that share one save.',
    fi: 'Keittiömukit pieninä sankareina 100 vaiheessa ja 8 aikakaudella: 16 sankaria, 55 asetta ja testeillä tasapainotettu talous, kokonaan koodilla piirrettynä.',
    ar: 'أكواب المطبخ أبطالاً صغاراً عبر 100 مرحلة و8 عصور: 16 بطلاً و55 سلاحاً ولوحة مكافآت، متوازنة بالاختبارات ومرسومة بالكامل بالكود.',
    sv: 'Köksmuggar som små hjältar genom 100 banor och 8 epoker: 16 hjältar, 55 vapen och en utbetalningstavla, balanserat med tester och ritat helt i kod.',
    de: 'Küchentassen als kleine Helden in 100 Stufen und 8 Epochen: 16 Helden, 55 Waffen und ein Auszahlungsbrett, durch Tests ausbalanciert und vollständig im Code gezeichnet.',
    es: 'Tazas de cocina como pequeños héroes en 100 fases y 8 eras: 16 héroes, 55 armas y un tablero de premios, equilibrados con pruebas y dibujados en código.',
    da: 'Køkkenkrus som små helte gennem 100 baner og 8 epoker: 16 helte, 55 våben og en udbetalingsplade, afbalanceret med tests og tegnet helt i kode.',
  },
  metrics: [{ text: { en: '100 Stages · 16 Heroes' }, source: 'measured' }],
  highlights: ['Android · Desktop'],
};

export default project;
