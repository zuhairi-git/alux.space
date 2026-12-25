import type { Project } from '../schema';

const project: Project = {
  slug: 'unhoard',
  tier: 'games',
  kind: 'case-study',
  state: 'published',
  cover: '/images/portfolio/unhoard/cover.jpg',
  icon: 'treasure-chest',
  keywords: ['unhoard', 'shelf', 'puzzle', 'logic', 'treasure', 'solver', 'deterministic', 'game', 'kotlin', 'compose', 'multiplatform', 'wasm', 'android', 'desktop'],
  translated: ['en'],
  title: {
    en: 'Unhoard',
    fi: 'Unhoard',
    ar: 'Unhoard',
    sv: 'Unhoard',
    de: 'Unhoard',
    es: 'Unhoard',
    da: 'Unhoard',
  },
  discipline: {
    en: 'Logic Puzzle',
    fi: 'Logiikkapulma',
    ar: 'لغز منطقي',
    sv: 'Logikpussel',
    de: 'Logikpuzzle',
    es: 'Puzle de lógica',
    da: 'Logikpuslespil',
  },
  summary: {
    en: 'Slide a shelf and whatever stands on it rides along. 48 puzzles and a new one every day, each solved completely by search so the shortest answer is proven, with free undo and no timers.',
    fi: 'Liu’uta hyllyä, ja kaikki sen päällä kulkee mukana. 48 pulmaa ja joka päivä uusi, kaikki täydellisesti ratkaistuja, joten lyhin vastaus on todistettu. Kumoaminen on ilmaista, eikä ajastimia ole.',
    ar: 'حرّك الرف فيتحرك معه كل ما يقف عليه. 48 لغزاً ولغز جديد كل يوم، وكل منها محلول بالكامل بالبحث فأقصر حل مُثبت، مع تراجع مجاني ومن دون مؤقتات.',
    sv: 'Skjut en hylla och allt som står på den följer med. 48 pussel och ett nytt varje dag, alla fullständigt lösta genom sökning så att den kortaste lösningen är bevisad, med fri ångra-knapp och utan klocka.',
    de: 'Schiebe ein Regal, und alles darauf fährt mit. 48 Rätsel und jeden Tag ein neues, jedes per Suche vollständig gelöst, sodass die kürzeste Lösung bewiesen ist, mit freiem Rückgängig und ohne Zeitdruck.',
    es: 'Desliza un estante y todo lo que hay encima viaja con él. 48 puzles y uno nuevo cada día, todos resueltos por completo mediante búsqueda, así que la solución más corta está demostrada. Deshacer es gratis y no hay reloj.',
    da: 'Skub en hylde, og alt på den følger med. 48 opgaver og en ny hver dag, alle løst fuldstændigt ved søgning, så den korteste løsning er bevist, med gratis fortryd og uden ur.',
  },
  metrics: [{ text: { en: '48 Puzzles, All Proven' }, source: 'measured' }],
  highlights: ['Android · Desktop · Web'],
};

export default project;
