import type { IdeaWords } from '../types';
import { inArabic } from './samples';

const fi: IdeaWords = {
  original: {
    title: 'Jokainen projekti alkaa liian täytenä.',
    hint: 'Vedä liukua, niin näkymä selkenee.',
    steps: ['Kuuntelen', 'Rajaan', 'Päätän', 'Teen', 'Opin'],
    notes: [
      'Ensin pois ponnahdusikkunat ja ilmoitukset.',
      'Sitten kaikki, mikä vain myy.',
      'Yksi selkeä toiminto, ei viittä.',
      'Nyt itse tilaukselle on tilaa.',
    ],
    drag: 'Vedä',
    slider: 'Kuinka paljon näkymässä on',
    to: 'Olennainen',
    choose: 'Valitse näyttö',
    frames: { web: 'Web', mobile: 'Mobiili' },
    screen: { title: 'Tilauksesi on matkalla.', body: 'Se saapuu tänään kello 14–16.', action: 'Seuraa' },
    order: {
      heading: 'Tilauksesi', things: ['Pöytälamppu', 'Kahvikuppi'], prices: ['89 €', '14 €'], total: 'Yhteensä', sum: '103 €',
    },
    noise: {
      alert: 'Päivitä sovellus nyt', cookies: 'Käytämme evästeitä', accept: 'Hyväksy', promo: '−20 % tänään', fresh: 'Uusi',
      extras: ['Tarjoukset', 'Kutsu', 'Premium', 'Ohje'],
      nav: ['Uutuudet', 'Ale', 'Merkit'], search: 'Hae', upsell: 'Kokeile Premiumia ilmaiseksi',
      more: 'Saatat pitää myös näistä', others: ['Maljakko', 'Tuoli', 'Kello'],
    },
    done: 'Sama näkymä, vain olennainen. Näin työskentelen.',
  },
  nebula: {
    title: 'Kolmesataa ihmistä. Yksi päätös.',
    hint: 'Jokaisen pisteen takana on ihminen, joka sanoi jotain. Kysy heiltä.',
    note: 'Ihmiset ja heidän sanansa on keksitty tätä esimerkkiä varten.',
    ask: 'Kysy ihmisiltä',
    questions: ['Mitä ihmiset sanovat?', 'Mitä he tarkoittavat?', 'Mikä hiertää eniten?', 'Mitä siis teemme?'],
    themes: ['Odotus ilman tietoa', 'Liikaa vaiheita', 'Sanoja, joita en ymmärrä', 'Sama kysymys kahdesti', 'Virheiden pelko'],
    answer: 'Olet jonossa kolmantena. Noin kymmenen minuuttia.',
    because: '{{count}} ihmistä ei pyytänyt nopeutta. He halusivat tietää.',
  },
  multiverse: {
    title: 'Muuta kaikki. Säilytä ajatus.',
    hint: 'Siirrä viivaa. Toisella puolella on ajattelu, toisella ulkoasu.',
    seam: 'Ajattelun ja ulkoasun raja',
    choose: 'Valitse ulkoasu',
    realities: { web: 'Web', phone: 'Mobiili', comic: 'Sarjakuva' },
    sample: { title: 'Olet seuraavana vuorossa.', body: 'Lääkäri ottaa sinut vastaan noin kymmenen minuutin kuluttua.', action: 'Olen paikalla' },
    turned: inArabic,
  },
  trisolaris: {
    title: 'Tuote on kolmen kappaleen ongelma.',
    hint: 'Siirrä kolmea kappaletta, kunnes tuote pysyy radallaan.',
    people: 'Ihmiset',
    business: 'Liiketoiminta',
    technology: 'Teknologia',
    product: 'tuote',
    move: 'Siirrä: {{name}}',
    balanced: 'Tasapainossa. Tuote pysyy radallaan.',
    pulling: '{{a}} ja {{b}} vetävät yhdessä, ja tuote seuraa niitä.',
  },
};
export default fi;
