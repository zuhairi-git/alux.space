import type { Project } from '../schema';

const project: Project = {
  slug: 'warverse',
  tier: 'games',
  kind: 'case-study',
  state: 'published',
  cover: '/images/portfolio/warverse/cover.jpg',
  icon: 'jet-fighter',
  keywords: ['warverse', 'war', 'strategy', 'rts', 'flight', 'naval', 'submarine', 'zombie', 'game', 'threejs', 'webgl', 'typescript', 'electron', 'capacitor', '3d', 'prototype'],
  translated: ['en'],
  title: {
    en: 'WarVerse',
    fi: 'WarVerse',
    ar: 'WarVerse',
    sv: 'WarVerse',
    de: 'WarVerse',
    es: 'WarVerse',
    da: 'WarVerse',
  },
  discipline: {
    en: '3D War Games Prototype',
    fi: '3D-sotapelien prototyyppi',
    ar: 'نموذج أولي لألعاب حرب ثلاثية الأبعاد',
    sv: 'Prototyp för krigsspel i 3D',
    de: 'Prototyp für 3D-Kriegsspiele',
    es: 'Prototipo de juegos de guerra 3D',
    da: 'Prototype på krigsspil i 3D',
  },
  summary: {
    en: 'Five battles, three worlds, one game: command an army, fly a fighter, survive the infected, or hunt from a destroyer or a submarine. The world changes everything you see and none of the rules.',
    fi: 'Viisi taistelua, kolme maailmaa, yksi peli: johda armeijaa, lennä hävittäjää, selviydy tartunnan saaneista tai saalista hävittäjälaivasta tai sukellusveneestä. Maailma muuttaa kaiken näkyvän, ei yhtään sääntöä.',
    ar: 'خمس معارك وثلاثة عوالم ولعبة واحدة: قُد جيشاً، أو حلّق بمقاتلة، أو انجُ من المصابين، أو طارد من مدمرة أو غواصة. يغيّر العالم كل ما تراه ولا يغيّر أي قاعدة.',
    sv: 'Fem strider, tre världar, ett spel: led en armé, flyg ett jaktplan, överlev de smittade eller jaga från en jagare eller ubåt. Världen ändrar allt du ser och ingen av reglerna.',
    de: 'Fünf Schlachten, drei Welten, ein Spiel: eine Armee führen, einen Jet fliegen, die Infizierten überleben oder vom Zerstörer oder U-Boot aus jagen. Die Welt ändert alles, was man sieht, und keine einzige Regel.',
    es: 'Cinco batallas, tres mundos, un juego: dirige un ejército, pilota un caza, sobrevive a los infectados o caza desde un destructor o un submarino. El mundo cambia todo lo que ves y ninguna regla.',
    da: 'Fem slag, tre verdener, ét spil: led en hær, flyv et jagerfly, overlev de smittede, eller jag fra en destroyer eller ubåd. Verdenen ændrer alt, du ser, og ingen af reglerne.',
  },
  metrics: [{ text: { en: '5 Battles · 3 Worlds' }, source: 'measured' }],
  highlights: ['Web · Desktop · Mobile'],
};

export default project;
