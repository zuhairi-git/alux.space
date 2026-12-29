import type { Project } from '../schema';

const project: Project = {
  slug: 'flappy-paper',
  tier: 'games',
  kind: 'case-study',
  state: 'published',
  cover: '/images/portfolio/flappy-paper/cover.jpg',
  icon: 'send',
  keywords: ['flappy', 'paper', 'plane', 'game', 'one-tap', 'arcade', 'kotlin', 'compose', 'multiplatform', 'wasm', 'android', 'desktop'],
  translated: ['en'],
  title: {
    en: 'Flappy Paper',
    fi: 'Flappy Paper',
    ar: 'Flappy Paper',
    sv: 'Flappy Paper',
    de: 'Flappy Paper',
    es: 'Flappy Paper',
    da: 'Flappy Paper',
  },
  discipline: {
    en: 'One-Tap Arcade',
    fi: 'Yhden napautuksen arcade',
    ar: 'أركيد بلمسة واحدة',
    sv: 'Arkadspel med ett tryck',
    de: 'One-Tap-Arcade',
    es: 'Arcade de un toque',
    da: 'Arkadespil med ét tryk',
  },
  summary: {
    en: 'A paper-craft flyer with seven hand-coded worlds, living hazards, weather and a day cycle, built in Kotlin Multiplatform for Android, with 214 automated tests.',
    fi: 'Paperiaskartelutyylinen lentopeli: seitsemän koodilla piirrettyä maailmaa, eläviä vaaroja, säätä ja vuorokausirytmi Androidille.',
    ar: 'لعبة طيران بأسلوب الورق المقصوص مع سبعة عوالم مرسومة بالكود ومخاطر حية وطقس ودورة نهار، مبنية لنظام Android.',
    sv: 'Ett flygspel i papperspyssel med sju kodritade världar, levande hinder, väder och dygnscykel, byggt för Android.',
    de: 'Ein Flugspiel im Papierbastel-Look mit sieben im Code gezeichneten Welten, lebendigen Gefahren, Wetter und Tageszyklus, gebaut für Android.',
    es: 'Un juego de vuelo de papel con siete mundos dibujados en código, peligros vivos, clima y ciclo de día, creado para Android.',
    da: 'Et flyvespil i papirklip med syv kodetegnede verdener, levende forhindringer, vejr og døgnrytme, bygget til Android.',
  },
  metrics: [{ text: { en: '214 Automated Tests' }, source: 'measured' }],
  highlights: ['Android'],
};

export default project;
