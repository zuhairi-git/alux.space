import type { Project } from '../schema';

const project: Project = {
  slug: 'sugar-break',
  tier: 'games',
  kind: 'case-study',
  state: 'published',
  cover: '/images/portfolio/sugar-break/cover.jpg',
  icon: 'candy',
  keywords: ['sugar', 'break', 'pop', 'rise', 'fling', 'candy', 'match', 'casual', 'game', 'kotlin', 'compose', 'multiplatform', 'wasm', 'android', 'desktop'],
  translated: ['en'],
  title: {
    en: 'Sugar Break',
    fi: 'Sugar Break',
    ar: 'Sugar Break',
    sv: 'Sugar Break',
    de: 'Sugar Break',
    es: 'Sugar Break',
    da: 'Sugar Break',
  },
  discipline: {
    en: 'Casual Game Collection',
    fi: 'Kevyiden pelien kokoelma',
    ar: 'مجموعة ألعاب خفيفة',
    sv: 'Samling med lättsamma spel',
    de: 'Casual-Spielesammlung',
    es: 'Colección de juegos casuales',
    da: 'Samling af afslappede spil',
  },
  summary: {
    en: 'Four sweet games in one app: break a wall, match a board, climb the sky and sling candy at towers. One shared purse, two complete looks, and generated levels that are checked for a way through.',
    fi: 'Neljä makeaa peliä yhdessä sovelluksessa: murra muuri, yhdistele laudalla, kiipeä taivaalle ja ammu karkkia torneihin. Yhteinen kukkaro, kaksi ilmettä ja generoidut tasot, joiden läpäistävyys tarkistetaan.',
    ar: 'أربع ألعاب حلوة في تطبيق واحد: حطّم الجدار، وطابق القطع، واصعد السماء، واقذف الحلوى على الأبراج. محفظة مشتركة ومظهران كاملان ومراحل مولّدة يُتحقق من إمكانية اجتيازها.',
    sv: 'Fyra söta spel i en app: krossa en vägg, matcha på brädet, klättra mot himlen och skjut godis mot torn. En gemensam kassa, två kompletta utseenden och genererade banor som kontrolleras så att de går att klara.',
    de: 'Vier süße Spiele in einer App: eine Wand zerlegen, Steine kombinieren, in den Himmel klettern und Süßes auf Türme schleudern. Eine gemeinsame Kasse, zwei komplette Looks und erzeugte Level, deren Lösbarkeit geprüft wird.',
    es: 'Cuatro juegos dulces en una app: rompe un muro, combina en el tablero, sube por el cielo y lanza caramelos a las torres. Un monedero común, dos estilos completos y niveles generados que se comprueban para que tengan salida.',
    da: 'Fire søde spil i én app: smadr en mur, match på brættet, klatr mod himlen og skyd slik mod tårne. Én fælles pung, to komplette udtryk og genererede baner, der tjekkes for en vej igennem.',
  },
  metrics: [{ text: { en: '4 Games · 302 Automated Tests' }, source: 'measured' }],
  highlights: ['Android · Desktop · Web'],
};

export default project;
