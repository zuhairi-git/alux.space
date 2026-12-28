import type { IdeaWords } from '../types';
import { inArabic } from './samples';

const de: IdeaWords = {
  original: {
    title: 'Jedes Projekt beginnt überladen.',
    hint: 'Zieh den Regler, bis es klar ist.',
    steps: ['Zuhören', 'Klären', 'Entscheiden', 'Bauen', 'Lernen'],
    notes: [
      'Zuerst gehen Pop-ups und Warnungen.',
      'Dann alles, was nur verkaufen will.',
      'Eine klare Aktion statt fünf.',
      'Jetzt ist Platz für die Bestellung selbst.',
    ],
    drag: 'Ziehen',
    slider: 'Wie viel der Bildschirm zeigt',
    to: 'Das Wesentliche',
    choose: 'Bildschirm wählen',
    frames: { web: 'Web', mobile: 'Mobil' },
    screen: { title: 'Deine Bestellung ist unterwegs.', body: 'Sie kommt heute zwischen 14 und 16 Uhr.', action: 'Verfolgen' },
    order: {
      heading: 'Deine Bestellung', things: ['Tischlampe', 'Kaffeetasse'], prices: ['89 €', '14 €'], total: 'Gesamt', sum: '103 €',
    },
    noise: {
      alert: 'App jetzt aktualisieren', cookies: 'Wir verwenden Cookies', accept: 'Akzeptieren', promo: 'Heute 20 % Rabatt', fresh: 'Neu',
      extras: ['Angebote', 'Einladen', 'Premium', 'Hilfe'],
      nav: ['Neu', 'Sale', 'Marken'], search: 'Suchen', upsell: 'Premium gratis testen',
      more: 'Das könnte dir gefallen', others: ['Vase', 'Stuhl', 'Uhr'],
    },
    done: 'Derselbe Bildschirm, nur das Wesentliche. So arbeite ich.',
  },
  nebula: {
    title: 'Dreihundert Stimmen. Eine Entscheidung.',
    hint: 'Jeder Punkt ist etwas, das jemand gesagt hat. Frag nach.',
    note: 'Die Stimmen sind für dieses Beispiel erfunden.',
    ask: 'Die Stimmen befragen',
    questions: ['Was sagen die Leute?', 'Was meinen sie?', 'Was stört besonders?', 'Was bauen wir also?'],
    themes: ['Warten im Ungewissen', 'Zu viele Schritte', 'Unverständliche Wörter', 'Zweimal gefragt', 'Angst vor Fehlern'],
    answer: 'Du bist an dritter Stelle. Noch etwa zehn Minuten.',
    because: '{{count}} Menschen ging es nicht um Tempo. Sie wollten Bescheid wissen.',
  },
  multiverse: {
    title: 'Ändere alles. Behalte die Idee.',
    hint: 'Zieh an der Linie. Hier das Denken, dort das Aussehen.',
    seam: 'Grenze zwischen Denken und Aussehen',
    choose: 'Aussehen wählen',
    realities: { web: 'Web', phone: 'Handy', comic: 'Comic' },
    sample: { title: 'Du bist als Nächstes dran.', body: 'In etwa zehn Minuten ist die Ärztin für dich da.', action: 'Ich bin da' },
    turned: inArabic,
  },
  trisolaris: {
    title: 'Ein Produkt ist ein Dreikörperproblem.',
    hint: 'Verschiebe die drei, bis das Produkt seine Bahn hält.',
    people: 'Menschen',
    business: 'Business',
    technology: 'Technologie',
    product: 'das Produkt',
    move: 'Verschieben: {{name}}',
    balanced: 'Im Gleichgewicht. Das Produkt hält seine Bahn.',
    pulling: '{{a}} und {{b}} ziehen gemeinsam, und das Produkt folgt ihnen.',
  },
};
export default de;
