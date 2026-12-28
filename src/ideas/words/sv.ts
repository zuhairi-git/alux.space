import type { IdeaWords } from '../types';
import { inArabic } from './samples';

const sv: IdeaWords = {
  original: {
    title: 'Varje projekt börjar överfullt.',
    hint: 'Dra reglaget så får allt sin plats.',
    steps: ['Lyssna', 'Avgränsa', 'Besluta', 'Skapa', 'Lär'],
    notes: [
      'Allt här är viktigt för någon, så allt ropar.',
      'Varje meddelande flyttar dit det hör hemma.',
      'En handling leder. De andra väntar ett tryck bort.',
      'Sök och erbjudanden tar ett steg tillbaka, men finns kvar.',
    ],
    drag: 'Dra',
    slider: 'Hur tydlig skärmen är',
    to: 'Allt på sin plats',
    choose: 'Välj skärm',
    frames: { web: 'Webb', mobile: 'Mobil' },
    screen: { title: 'Din beställning är på väg.', body: 'Den kommer i dag mellan 14 och 16.', action: 'Spåra' },
    order: {
      heading: 'Din beställning', things: ['Bordslampa', 'Kaffekopp'], prices: ['89 €', '14 €'], total: 'Totalt', sum: '103 €',
    },
    news: {
      count: '3', driver: '3 stopp bort', next: 'Du är näst på tur', paid: 'Betalt', home: 'Ingen hemma?', answer: 'Svara',
    },
    around: {
      promo: '20 % rabatt i dag', fresh: 'Nytt',
      extras: ['Erbjudanden', 'Bjud in', 'Premium', 'Hjälp'],
      nav: ['Nyheter', 'Rea', 'Märken'], search: 'Sök', upsell: 'Prova Premium gratis',
      more: 'Du kanske också gillar', others: ['Vas', 'Stol', 'Klocka'], offers: 'Erbjudanden till dig',
    },
    done: 'Inget gick förlorat. Allt hittade sin plats. Så arbetar jag.',
  },
  nebula: {
    title: 'Trehundra människor. Ett beslut.',
    hint: 'Varje prick är något som någon har sagt. Ställ en fråga.',
    note: 'Personerna och deras ord är påhittade för exemplet.',
    ask: 'Ställ en fråga',
    questions: ['Vad säger folk?', 'Vad menar de?', 'Vad skaver mest?', 'Så vad bygger vi?'],
    themes: ['Väntan utan besked', 'För många steg', 'Ord jag inte förstår', 'Samma fråga två gånger', 'Rädsla för att göra fel'],
    answer: 'Du är trea i kön. Ungefär tio minuter.',
    because: '{{count}} personer bad inte om mer fart. De ville få besked.',
  },
  multiverse: {
    title: 'Ändra allt. Behåll idén.',
    hint: 'Dra i linjen. På ena sidan finns tanken, på den andra utseendet.',
    seam: 'Gränsen mellan tanke och utseende',
    choose: 'Välj utseende',
    realities: { web: 'Webb', phone: 'Mobil', comic: 'Serie' },
    sample: { title: 'Du är näst på tur.', body: 'Läkaren tar emot dig om ungefär tio minuter.', action: 'Jag är här' },
    turned: inArabic,
  },
  trisolaris: {
    title: 'En produkt är ett trekropparsproblem.',
    hint: 'Flytta de tre tills produkten håller kursen.',
    people: 'Människor',
    business: 'Affär',
    technology: 'Teknik',
    product: 'produkten',
    move: 'Flytta: {{name}}',
    balanced: 'I balans. Produkten håller kursen.',
    pulling: '{{a}} och {{b}} drar tillsammans, och produkten följer med.',
  },
};
export default sv;
