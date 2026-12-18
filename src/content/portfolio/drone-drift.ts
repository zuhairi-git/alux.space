import type { Project } from '../schema';

const project: Project = {
  slug: 'drone-drift',
  tier: 'games',
  kind: 'case-study',
  state: 'published',
  cover: '/images/portfolio/drone-drift/cover.jpg',
  icon: 'rocket_launch',
  keywords: ['drone', 'drift', 'overcharge', 'game', 'arcade', 'shooter', 'kotlin', 'compose', 'multiplatform', 'android', 'windows'],
  translated: ['en'],
  title: {
    en: 'Drone Drift: Overcharge',
    fi: 'Drone Drift: Overcharge',
    ar: 'Drone Drift: Overcharge',
    sv: 'Drone Drift: Overcharge',
    de: 'Drone Drift: Overcharge',
    es: 'Drone Drift: Overcharge',
    da: 'Drone Drift: Overcharge',
  },
  discipline: {
    en: 'Arcade Shooter · Android & Windows',
    fi: 'Arcade-räiskintä · Android ja Windows',
    ar: 'لعبة إطلاق نار أركيد · Android وWindows',
    sv: 'Arkadskjutspel · Android och Windows',
    de: 'Arcade-Shooter · Android und Windows',
    es: 'Shooter arcade · Android y Windows',
    da: 'Arkadeskydespil · Android og Windows',
  },
  summary: {
    en: 'A vertical arcade shooter where your battery is the clock: 36 levels, 7 drones, 12 upgrades, a pilot skill profile, synthesized audio and two art styles drawn entirely in code, packaged for Google Play and the Microsoft Store.',
    fi: 'Pystysuuntainen arcade-räiskintä, jossa akku on kello: 36 tasoa, 7 droonia, 12 päivitystä, lentäjän taitoprofiili, syntetisoitu ääni ja kaksi koodilla piirrettyä tyyliä.',
    ar: 'لعبة أركيد عمودية تكون فيها البطارية هي الساعة: 36 مرحلة و7 طائرات و12 ترقية وملف مهارات للطيار وصوت مُركّب وأسلوبان فنيان مرسومان بالكامل بالكود.',
    sv: 'Ett vertikalt arkadskjutspel där batteriet är klockan: 36 banor, 7 drönare, 12 uppgraderingar, en färdighetsprofil för piloten, syntetiserat ljud och två stilar ritade helt i kod.',
    de: 'Ein vertikaler Arcade-Shooter, in dem der Akku die Uhr ist: 36 Level, 7 Drohnen, 12 Upgrades, ein Pilotenprofil mit Fähigkeiten, synthetisierter Sound und zwei vollständig im Code gezeichnete Stile.',
    es: 'Un shooter arcade vertical en el que la batería es el reloj: 36 niveles, 7 drones, 12 mejoras, un perfil de habilidades del piloto, audio sintetizado y dos estilos dibujados por completo en código.',
    da: 'Et vertikalt arkadeskydespil, hvor batteriet er uret: 36 baner, 7 droner, 12 opgraderinger, en færdighedsprofil for piloten, syntetiseret lyd og to stilarter tegnet helt i kode.',
  },
  metrics: [{ text: { en: '36 Levels · 7 Languages' }, source: 'measured' }],
  highlights: ['Android · Windows'],
};

export default project;
