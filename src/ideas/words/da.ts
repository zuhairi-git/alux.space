import type { IdeaWords } from '../types';
import { inArabic } from './samples';

const da: IdeaWords = {
  original: {
    title: 'Ethvert projekt begynder overfyldt.',
    hint: 'Træk i skyderen, så bliver det klart.',
    steps: ['Lyt', 'Afgræns', 'Beslut', 'Skab', 'Lær'],
    notes: [
      'Først væk med pop op-vinduer og advarsler.',
      'Så alt det, der kun sælger.',
      'Én tydelig handling, ikke fem.',
      'Nu er der plads til selve ordren.',
    ],
    drag: 'Træk',
    slider: 'Hvor meget skærmen viser',
    to: 'Det vigtige',
    choose: 'Vælg en skærm',
    frames: { web: 'Web', mobile: 'Mobil' },
    screen: { title: 'Din ordre er på vej.', body: 'Den kommer i dag mellem 14 og 16.', action: 'Følg den' },
    order: {
      heading: 'Din ordre', things: ['Bordlampe', 'Kaffekop'], prices: ['89 €', '14 €'], total: 'I alt', sum: '103 €',
    },
    noise: {
      alert: 'Opdater appen nu', cookies: 'Vi bruger cookies', accept: 'Accepter', promo: '20 % rabat i dag', fresh: 'Nyt',
      extras: ['Tilbud', 'Inviter', 'Premium', 'Hjælp'],
      nav: ['Nyheder', 'Udsalg', 'Mærker'], search: 'Søg', upsell: 'Prøv Premium gratis',
      more: 'Måske kan du også lide', others: ['Vase', 'Stol', 'Ur'],
    },
    done: 'Samme skærm, kun det vigtige. Sådan arbejder jeg.',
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
