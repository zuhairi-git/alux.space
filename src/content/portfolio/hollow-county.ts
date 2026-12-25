import type { Project } from '../schema';

const project: Project = {
  slug: 'hollow-county',
  tier: 'games',
  kind: 'case-study',
  state: 'published',
  cover: '/images/portfolio/hollow-county/cover.jpg',
  icon: 'house-night',
  keywords: ['hollow', 'county', 'fracture', 'neon', 'tide', 'blockout', 'horror', 'open world', 'battle royale', 'game', 'threejs', 'webgl', 'typescript', 'electron', 'capacitor', '3d'],
  translated: ['en'],
  title: {
    en: 'Hollow County',
    fi: 'Hollow County',
    ar: 'Hollow County',
    sv: 'Hollow County',
    de: 'Hollow County',
    es: 'Hollow County',
    da: 'Hollow County',
  },
  discipline: {
    en: 'Three 3D Games, One Engine',
    fi: 'Kolme 3D-peliä, yksi moottori',
    ar: 'ثلاث ألعاب ثلاثية الأبعاد بمحرك واحد',
    sv: 'Tre 3D-spel, en motor',
    de: 'Drei 3D-Spiele, eine Engine',
    es: 'Tres juegos 3D, un motor',
    da: 'Tre 3D-spil, én motor',
  },
  summary: {
    en: 'One app, three games: a road-trip horror story whose rules change with its art style, an open-world city and a battle royale where you build. Every mesh, texture and sound is made in code. In active development.',
    fi: 'Yksi sovellus, kolme peliä: kauhutarina tien päällä, jossa säännöt vaihtuvat tyylin mukana, avoin kaupunki ja rakentava battle royale. Kaikki mallit, pinnat ja äänet syntyvät koodista. Kehitys on kesken.',
    ar: 'تطبيق واحد وثلاث ألعاب: قصة رعب على الطريق تتغير قواعدها مع أسلوبها الفني، ومدينة مفتوحة، ومعركة بقاء تعتمد على البناء. كل مجسم وخامة وصوت مصنوع بالكود. ما زالت قيد التطوير.',
    sv: 'En app, tre spel: en skräckhistoria på vägen där reglerna byts med bildstilen, en öppen stad och en battle royale där du bygger. Alla modeller, ytor och ljud skapas i kod. Under utveckling.',
    de: 'Eine App, drei Spiele: eine Horrorgeschichte auf der Straße, deren Regeln mit dem Grafikstil wechseln, eine offene Stadt und ein Battle Royale mit Bauen. Alle Modelle, Texturen und Klänge entstehen im Code. In Entwicklung.',
    es: 'Una app, tres juegos: una historia de terror en carretera cuyas reglas cambian con el estilo visual, una ciudad abierta y un battle royale en el que se construye. Todo modelo, textura y sonido nace del código. En desarrollo.',
    da: 'Én app, tre spil: en gyserhistorie på landevejen, hvor reglerne skifter med stilen, en åben by og en battle royale, hvor du bygger. Alle modeller, overflader og lyde skabes i kode. Under udvikling.',
  },
  metrics: [{ text: { en: '3 Games · 6 Platforms' }, source: 'measured' }],
  highlights: ['Web · Desktop · Mobile'],
};

export default project;
