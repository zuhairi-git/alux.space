import type { IdeaWords } from '../types';
import { inArabic } from './samples';

const sv: IdeaWords = {
  original: {
    title: 'Varje projekt börjar som en knut.',
    hint: 'Dra i tråden.',
    steps: ['Lyssna', 'Avgränsa', 'Besluta', 'Skapa', 'Lär'],
    grip: 'Trådens ände',
    done: 'Det var en enda tråd hela tiden. Så arbetar jag.',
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
