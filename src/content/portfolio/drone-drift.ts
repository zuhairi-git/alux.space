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
    en: 'A vertical arcade shooter where your battery is the clock: 36 levels, 8 drones, 12 upgrades, synthesized audio and three art styles drawn entirely in code, packaged for Google Play and the Microsoft Store.',
    fi: 'Pystysuuntainen arcade-räiskintä, jossa akku on kello: 36 tasoa, 8 droonia, 12 päivitystä, syntetisoitu ääni ja kolme koodilla piirrettyä tyyliä.',
    ar: 'لعبة أركيد عمودية تكون فيها البطارية هي الساعة: 36 مرحلة و8 طائرات و12 ترقية وصوت مُركّب وثلاثة أساليب فنية مرسومة بالكامل بالكود.',
    sv: 'Ett vertikalt arkadskjutspel där batteriet är klockan: 36 banor, 8 drönare, 12 uppgraderingar, syntetiserat ljud och tre stilar ritade helt i kod.',
    de: 'Ein vertikaler Arcade-Shooter, in dem der Akku die Uhr ist: 36 Level, 8 Drohnen, 12 Upgrades, synthetisierter Sound und drei vollständig im Code gezeichnete Stile.',
    es: 'Un shooter arcade vertical en el que la batería es el reloj: 36 niveles, 8 drones, 12 mejoras, audio sintetizado y tres estilos dibujados por completo en código.',
    da: 'Et vertikalt arkadeskydespil, hvor batteriet er uret: 36 baner, 8 droner, 12 opgraderinger, syntetiseret lyd og tre stilarter tegnet helt i kode.',
  },
  metrics: [{ text: { en: '36 Levels · 7 Languages' }, source: 'measured' }],
  highlights: ['Android · Windows'],
};

export default project;
