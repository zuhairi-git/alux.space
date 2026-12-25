import type { Project } from '../schema';

const project: Project = {
  slug: 'horizon-racer',
  tier: 'games',
  kind: 'case-study',
  state: 'published',
  cover: '/images/portfolio/horizon-racer/cover.jpg',
  icon: 'flag-checkered',
  keywords: ['horizon', 'racer', 'racing', 'cars', 'drift', 'hill climb', 'puzzle', 'game', 'kotlin', 'compose', 'multiplatform', 'wasm', 'android', 'windows'],
  translated: ['en'],
  title: {
    en: 'Horizon Racer',
    fi: 'Horizon Racer',
    ar: 'Horizon Racer',
    sv: 'Horizon Racer',
    de: 'Horizon Racer',
    es: 'Horizon Racer',
    da: 'Horizon Racer',
  },
  discipline: {
    en: 'Racing & Puzzle Collection',
    fi: 'Ajo- ja pulmapelikokoelma',
    ar: 'مجموعة سباقات وألغاز',
    sv: 'Samling med racing och pussel',
    de: 'Renn- und Puzzlesammlung',
    es: 'Colección de carreras y puzles',
    da: 'Samling med racing og puslespil',
  },
  summary: {
    en: 'Five games behind one garage: country racing, city racing, a physics hill climb and two quick traffic puzzles. 149 events, 21 vehicles, and every picture and sound made by the code itself.',
    fi: 'Viisi peliä yhden autotallin takana: maantie- ja kaupunkiajoa, fysiikkaan perustuva mäkikiipeily ja kaksi nopeaa liikennepulmaa. 149 tapahtumaa, 21 ajoneuvoa, ja kaikki kuvat ja äänet syntyvät koodista.',
    ar: 'خمس ألعاب خلف مرآب واحد: سباق في الريف وآخر في المدينة وتسلق تلال بفيزياء حقيقية ولغزان سريعان عن المرور. 149 حدثاً و21 مركبة، وكل صورة وصوت من صنع الكود.',
    sv: 'Fem spel bakom ett garage: racing på landet och i staden, en backklättring med fysik och två snabba trafikpussel. 149 lopp och nivåer, 21 fordon, och varje bild och ljud skapas av koden.',
    de: 'Fünf Spiele hinter einer Garage: Rennen auf dem Land und in der Stadt, ein Bergrennen mit Physik und zwei schnelle Verkehrspuzzles. 149 Events, 21 Fahrzeuge, und jedes Bild und jeder Klang entsteht im Code.',
    es: 'Cinco juegos tras un mismo garaje: carreras en el campo y en la ciudad, subida de colinas con física y dos puzles rápidos de tráfico. 149 eventos, 21 vehículos, y cada imagen y sonido nace del código.',
    da: 'Fem spil bag én garage: racing på landet og i byen, en bakkeklatring med fysik og to hurtige trafikpuslespil. 149 løb og baner, 21 køretøjer, og alle billeder og lyde skabes af koden.',
  },
  metrics: [{ text: { en: '149 Events · 21 Vehicles' }, source: 'measured' }],
  highlights: ['Android · Windows · Web'],
};

export default project;
