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
    en: 'Kitchen mugs as tiny heroes across 100 stages and 8 eras: 16 heroes, 55 weapons and a payout board, balanced by tests that play the whole campaign, with three art worlds that share one save.',
    fi: 'Keittiömukit pieninä sankareina 100 vaiheessa ja 8 aikakaudella: 16 sankaria, 55 asetta ja talous, jota tasapainottavat koko kampanjan pelaavat testit. Kolme taidemaailmaa, yksi tallennus.',
    ar: 'أكواب المطبخ أبطالاً صغاراً عبر 100 مرحلة و8 عصور: 16 بطلاً و55 سلاحاً ولوحة مكافآت، متوازنة باختبارات تلعب الحملة كاملة، مع ثلاثة عوالم فنية تتشارك حفظاً واحداً.',
    sv: 'Köksmuggar som små hjältar genom 100 banor och 8 epoker: 16 hjältar, 55 vapen och en utbetalningstavla, balanserat av tester som spelar hela kampanjen, med tre bildvärldar som delar samma sparfil.',
    de: 'Küchentassen als kleine Helden in 100 Stufen und 8 Epochen: 16 Helden, 55 Waffen und ein Auszahlungsbrett, ausbalanciert durch Tests, die die ganze Kampagne spielen, mit drei Grafikwelten und einem Spielstand.',
    es: 'Tazas de cocina como pequeños héroes en 100 fases y 8 eras: 16 héroes, 55 armas y un tablero de premios, equilibrados con pruebas que juegan toda la campaña, con tres mundos de arte y una sola partida guardada.',
    da: 'Køkkenkrus som små helte gennem 100 baner og 8 epoker: 16 helte, 55 våben og en udbetalingsplade, afbalanceret af tests, der spiller hele kampagnen, med tre billedverdener og ét gemt spil.',
  },
  metrics: [{ text: { en: '100 Stages · 16 Heroes' }, source: 'measured' }],
  highlights: ['Android · Desktop'],
};

export default project;
