import type { IdeaWords } from '../types';
import { inArabic } from './samples';

const da: IdeaWords = {
  original: {
    title: 'Ethvert projekt begynder som en knude.',
    hint: 'Træk i tråden.',
    steps: ['Lyt', 'Afgræns', 'Beslut', 'Skab', 'Lær'],
    grip: 'Enden af tråden',
    done: 'Det var én tråd hele tiden. Sådan arbejder jeg.',
  },
  nebula: {
    title: 'Tre hundrede mennesker. Én beslutning.',
    hint: 'Hver prik er noget, nogen har sagt. Stil et spørgsmål.',
    note: 'Personerne og deres udsagn er opdigtede.',
    ask: 'Stil et spørgsmål',
    questions: ['Hvad siger folk?', 'Hvad mener de?', 'Hvad gør mest ondt?', 'Så hvad bygger vi?'],
    themes: ['Ventetid uden besked', 'For mange trin', 'Ord, jeg ikke forstår', 'Samme spørgsmål to gange', 'Frygt for at lave fejl'],
    answer: 'Du er nummer tre i køen. Cirka ti minutter.',
    because: '{{count}} mennesker bad ikke om mere fart. De ville vide besked.',
  },
  multiverse: {
    title: 'Lav alt om. Behold idéen.',
    hint: 'Træk i linjen. På den ene side er tanken, på den anden udseendet.',
    seam: 'Grænsen mellem tanke og udseende',
    choose: 'Vælg et udseende',
    realities: { web: 'Web', phone: 'Mobil', comic: 'Tegneserie' },
    sample: { title: 'Du er den næste.', body: 'Lægen tager imod dig om cirka ti minutter.', action: 'Jeg er her' },
    turned: inArabic,
  },
  trisolaris: {
    title: 'Et produkt er et trelegemeproblem.',
    hint: 'Flyt de tre, indtil produktet holder kursen.',
    people: 'Mennesker',
    business: 'Forretning',
    technology: 'Teknologi',
    product: 'produktet',
    move: 'Flyt: {{name}}',
    balanced: 'I balance. Produktet holder kursen.',
    pulling: '{{a}} og {{b}} trækker sammen, og produktet følger med.',
  },
};
export default da;
