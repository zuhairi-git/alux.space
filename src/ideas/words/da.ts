import type { IdeaWords } from '../types';
import { inArabic } from './samples';

const da: IdeaWords = {
  original: {
    title: 'Ethvert projekt begynder overfyldt.',
    hint: 'Træk i skyderen, så får alt sin plads.',
    steps: ['Lyt', 'Afgræns', 'Beslut', 'Skab', 'Lær'],
    notes: [
      'Alt her er vigtigt for nogen, så alt råber.',
      'Hver besked flytter hen, hvor den hører til.',
      'Én handling fører an. De andre er et tryk væk.',
      'Søgning og tilbud træder tilbage, men de er der stadig.',
    ],
    drag: 'Træk',
    slider: 'Hvor klar skærmen er',
    to: 'Alt på sin plads',
    choose: 'Vælg en skærm',
    frames: { web: 'Web', mobile: 'Mobil' },
    screen: { title: 'Din ordre er på vej.', body: 'Den kommer i dag mellem 14 og 16.', action: 'Følg den' },
    order: {
      heading: 'Din ordre', things: ['Bordlampe', 'Kaffekop'], prices: ['89 €', '14 €'], total: 'I alt', sum: '103 €',
    },
    news: {
      count: '3', driver: '3 stop væk', next: 'Du er den næste', paid: 'Betalt', home: 'Ingen hjemme?', answer: 'Svar',
    },
    around: {
      promo: '20 % rabat i dag', fresh: 'Nyt',
      extras: ['Tilbud', 'Inviter', 'Premium', 'Hjælp'],
      nav: ['Nyheder', 'Udsalg', 'Mærker'], search: 'Søg', upsell: 'Prøv Premium gratis',
      more: 'Måske kan du også lide', others: ['Vase', 'Stol', 'Ur'], offers: 'Tilbud til dig',
    },
    done: 'Intet gik tabt. Alt fandt sin plads. Sådan arbejder jeg.',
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
