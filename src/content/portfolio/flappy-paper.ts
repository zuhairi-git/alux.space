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
    en: 'One-Tap Arcade · Android, Desktop & Web',
    fi: 'Yhden napautuksen arcade · Android, työpöytä ja verkko',
    ar: 'أركيد بلمسة واحدة · Android وسطح المكتب والويب',
    sv: 'Arkadspel med ett tryck · Android, dator och webb',
    de: 'One-Tap-Arcade · Android, Desktop und Web',
    es: 'Arcade de un toque · Android, escritorio y web',
    da: 'Arkadespil med ét tryk · Android, computer og web',
  },
  summary: {
    en: 'A paper-craft flyer with seven hand-coded worlds, living hazards, weather and a day cycle, built once in Kotlin Multiplatform for Android, desktop and the browser, with 192 automated tests.',
    fi: 'Paperiaskartelutyylinen lentopeli: seitsemän koodilla piirrettyä maailmaa, eläviä vaaroja, säätä ja vuorokausirytmi Androidille, työpöydälle ja selaimeen.',
    ar: 'لعبة طيران بأسلوب الورق المقصوص مع سبعة عوالم مرسومة بالكود ومخاطر حية وطقس ودورة نهار، مبنية مرة واحدة لـ Android وسطح المكتب والمتصفح.',
    sv: 'Ett flygspel i papperspyssel med sju kodritade världar, levande hinder, väder och dygnscykel, byggt en gång för Android, dator och webbläsare.',
    de: 'Ein Flugspiel im Papierbastel-Look mit sieben im Code gezeichneten Welten, lebendigen Gefahren, Wetter und Tageszyklus, einmal gebaut für Android, Desktop und Browser.',
    es: 'Un juego de vuelo de papel con siete mundos dibujados en código, peligros vivos, clima y ciclo de día, creado una vez para Android, escritorio y navegador.',
    da: 'Et flyvespil i papirklip med syv kodetegnede verdener, levende forhindringer, vejr og døgnrytme, bygget én gang til Android, computer og browser.',
  },
  metrics: [{ text: { en: '192 Automated Tests' }, source: 'measured' }],
  highlights: ['Android · Desktop · Web'],
};

export default project;
