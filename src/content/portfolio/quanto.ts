import type { Project } from '../schema';

const project: Project = {
  slug: 'quanto',
  tier: 'games',
  kind: 'case-study',
  state: 'published',
  cover: '/images/portfolio/quanto/cover.jpg',
  icon: 'rule',
  keywords: ['quanto', 'unit', 'converter', 'learning', 'education', 'offline', 'gamification', 'kotlin', 'compose', 'multiplatform'],
  translated: ['en'],
  title: {
    en: 'Quanto',
    fi: 'Quanto',
    ar: 'Quanto',
    sv: 'Quanto',
    de: 'Quanto',
    es: 'Quanto',
    da: 'Quanto',
  },
  discipline: {
    en: 'Learning App · Optional Gamification',
    fi: 'Oppimissovellus · Valinnainen pelillistäminen',
    ar: 'تطبيق تعليمي · تلعيب اختياري',
    sv: 'Läroapp · Valfri spelifiering',
    de: 'Lern-App · Optionale Gamification',
    es: 'App educativa · Gamificación opcional',
    da: 'Læringsapp · Valgfri gamification',
  },
  summary: {
    en: 'An offline unit converter that grows into a world to explore: 17 categories, a knowledge base, a country explorer and learning games you can switch off, wrapped in six themed worlds defined as data.',
    fi: 'Offline-yksikkömuunnin, josta kasvaa tutkittava maailma: 17 luokkaa, tietopankki, maatutkija ja oppimispelit, jotka voi kytkeä pois.',
    ar: 'محوّل وحدات يعمل دون اتصال ويتحول إلى عالم للاستكشاف: 17 فئة وقاعدة معرفة ومستكشف دول وألعاب تعليمية يمكن إيقافها.',
    sv: 'En enhetsomvandlare utan nätverk som växer till en värld att utforska: 17 kategorier, kunskapsbank, länder och lärospel som går att stänga av.',
    de: 'Ein Offline-Einheitenrechner, der zu einer Welt zum Entdecken wird: 17 Kategorien, Wissensbasis, Länder-Explorer und abschaltbare Lernspiele.',
    es: 'Un conversor de unidades sin conexión que crece hasta ser un mundo por explorar: 17 categorías, saberes, países y juegos educativos que se pueden desactivar.',
    da: 'En enhedsomregner uden net, der vokser til en verden at udforske: 17 kategorier, vidensbank, lande og læringsspil, der kan slås fra.',
  },
  metrics: [{ text: { en: '17 Categories · 95 Units' }, source: 'measured' }],
  highlights: ['Android · Desktop'],
};

export default project;
