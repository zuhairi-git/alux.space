import type { Project } from '../schema';

const project: Project = {
  slug: 'cue-masters',
  tier: 'games',
  kind: 'case-study',
  state: 'published',
  cover: '/images/portfolio/cue-masters/cover.jpg',
  icon: 'pool-8-ball',
  keywords: ['cue', 'masters', 'pool', 'billiards', 'snooker', '8-ball', '9-ball', 'game', 'sports', 'typescript', 'babylonjs', 'tauri', 'online', 'android', 'windows', 'web'],
  translated: ['en'],
  title: {
    en: 'Cue Masters',
    fi: 'Cue Masters',
    ar: 'Cue Masters',
    sv: 'Cue Masters',
    de: 'Cue Masters',
    es: 'Cue Masters',
    da: 'Cue Masters',
  },
  discipline: {
    en: 'Pool & Snooker',
    fi: 'Biljardi ja snooker',
    ar: 'بلياردو وسنوكر',
    sv: 'Biljard och snooker',
    de: 'Billard und Snooker',
    es: 'Billar y snooker',
    da: 'Pool og snooker',
  },
  summary: {
    en: 'Eight-ball, nine-ball and snooker in four worlds that share one engine. Tables built to tournament proportions, online play by QR invite, ten languages and 408 automated tests.',
    fi: 'Kasipallo, ysipallo ja snooker neljässä maailmassa, joilla on yhteinen pelimoottori. Turnausmittaiset pöydät, verkkopeli QR-kutsulla, kymmenen kieltä ja 408 automaattista testiä.',
    ar: 'الكرة الثامنة والتاسعة والسنوكر في أربعة عوالم تتشارك محركاً واحداً. طاولات بنسب البطولات، ولعب عبر الإنترنت بدعوة QR، وعشر لغات و408 اختبارات آلية.',
    sv: 'Åttaboll, nioboll och snooker i fyra världar som delar en spelmotor. Bord med turneringsmått, onlinespel via QR-inbjudan, tio språk och 408 automatiska tester.',
    de: 'Achtball, Neunball und Snooker in vier Welten mit gemeinsamer Engine. Tische in Turnierproportionen, Online-Spiel per QR-Einladung, zehn Sprachen und 408 automatische Tests.',
    es: 'Bola 8, bola 9 y snooker en cuatro mundos que comparten un motor. Mesas con proporciones de torneo, juego en línea por invitación QR, diez idiomas y 408 pruebas automáticas.',
    da: 'Ottebold, nibold og snooker i fire verdener, der deler én motor. Borde med turneringsmål, onlinespil via QR-invitation, ti sprog og 408 automatiske tests.',
  },
  metrics: [{ text: { en: '3 Games · 4 Worlds' }, source: 'measured' }],
  highlights: ['Web · Android · Windows'],
};

export default project;
