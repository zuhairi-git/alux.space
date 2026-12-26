import type { DelegateDemoCopy } from './demo';

const fi: DelegateDemoCopy = {
  scripted:
    'Ajo on käsikirjoitettu: havainnot, tekstit ja varmuusluvut ovat kiinteitä, eikä mitään lähetetä. Se, missä agentti pysähtyy, lasketaan valinnoistasi.',
  level: 'Autonomiataso',
  levels: {
    suggest: { label: '1 · Ehdotustila', summary: 'Agentti lukee ja ehdottaa. Näet, mitä se löysi, ja teet työn itse.' },
    stage: { label: '2 · Valmistelu ja hyväksyntä', summary: 'Agentti valmistelee jokaisen muutoksen. Näet sen etukäteen ja hyväksyt tai hylkäät sen.' },
    autopilot: { label: '3 · Rajattu autopilotti', summary: 'Agentti hoitaa rutiinit yksin. Näet ne jälkikäteen ja voit kumota ne. Kaikessa muussa se pysähtyy edelleen.' },
  },
  counts: { alone: 'Vaiheita, jotka se tekee yksin', stops: 'Vaiheita, joissa se odottaa sinua', floor: 'Varmuuden alaraja' },
  plan: 'Suunnitelma',
  risk: { reads: 'Vain lukee', reversible: 'Voi kumota', final: 'Ei voi kumota' },
  mode: { runs: 'Tekee yksin', asks: 'Kysyy sinulta', suggests: 'Ehdottaa' },
  result: {
    ran: 'Agentti teki', approved: 'Hyväksyit', task: 'Omalla listallasi', rejected: 'Hylkäsit',
    ignored: 'Ohitit', undone: 'Kumosit', leftOut: 'Jätetty pois',
  },
  status: {
    idle: 'Valmiina', asks: 'Odottaa hyväksyntääsi', suggests: 'Ehdotus sinulle', replan: 'Pyyntö vedetty takaisin',
    finished: 'Ajo on valmis',
  },
  stepOf: 'Vaihe {n}/{total}',
  idle: { title: 'Sprintti on jumissa suunnittelukatselmuksessa', text: 'Agentilla on viiden vaiheen suunnitelma. Mitään ei ole vielä tapahtunut.' },
  replan: 'Muutit sääntöjä agentin odottaessa, joten se veti pyyntönsä takaisin. Seuraava vaihe suunnittelee sen uudelleen.',
  agentDoes: 'Mitä agentti tekee',
  youSee: 'Mitä sinä näet',
  percent: '{n}\u00a0%',
  confidence: 'Varmuus {value}\u00a0%, taso vaatii {floor}\u00a0%',
  reasons: {
    reading: 'Lukeminen ei muuta mitään, joten sen ei tarvitse koskaan odottaa.',
    suggestOnly: 'Tällä tasolla agentti ei muuta mitään oman ikkunansa ulkopuolella.',
    stageLevel: 'Tällä tasolla jokainen muutos odottaa sinua.',
    final: 'Lähetettyä viestiä ei saa takaisin, joten agentti ei lähetä sitä yksin millään tasolla.',
    scope: 'Kokousten asialistat eivät kuulu autopilotin rutiineihin.',
    confidence: 'Tämä on rutiinia, mutta agentti ei ole tarpeeksi varma. Tässä vaiheessa se pudottautuu valmistelutasolle ja kysyy.',
    routine: 'Rutiinia, kumottavissa ja varmuuden alarajan yläpuolella.',
  },
  sees: {
    findings: 'Kolme havaintoa, jokaisella lähteensä. Hyväksyttävää ei ole.',
    runs: 'Muutoksen sen jälkeen, kun se on tehty, sekä merkinnän lokissa ja Kumoa-painikkeen.',
    asks: 'Muutoksen ennen kuin se tehdään. Mikään ei liiku ennen päätöstäsi.',
    suggests: 'Ehdotuksen ja luonnoksen. Teet siitä tehtävän tai ohitat sen.',
  },
  after: {
    approved: { does: 'Tekee muutoksen juuri sellaisena kuin näit sen.', sees: 'Muutoksen ja sen vieressä oman hyväksyntäsi lokissa.' },
    task: { does: 'Ei muuta. Työ on nyt sinun.', sees: 'Uuden tehtävän omalla listallasi.' },
    rejected: { does: 'Luopuu muutoksesta ja jatkaa ilman sitä.', sees: 'Hylkäyksesi lokissa. Mikään ulkopuolella ei ole muuttunut.' },
    ignored: { does: 'Luopuu ehdotuksesta ja jatkaa.', sees: 'Merkinnän lokissa, ei muuta.' },
    undone: { does: 'Palauttaa kaiken ennalleen.', sees: 'Aiemman tilan ja molemmat toimet lokissa.' },
    sent: { does: 'Lähettää viestin juuri sellaisena kuin näit sen.', sees: 'Lähetetyn viestin. Sitä ei voi kumota, ja siksi agentti kysyi ensin.' },
    rerouted: { does: 'Ei lähetä viestiä. Se muuttaa suunnitelmaa ja tarjoutuu viemään katselmuksen seuraavan kokouksen asialistalle.', sees: 'Hylkäyksesi lokissa ja uuden vaiheen suunnitelmassa.' },
  },
  question: 'En ole tarpeeksi varma tehdäkseni tämän yksin. Onko tiketti todella estynyt?',
  before: 'Ennen',
  afterLabel: 'Jälkeen',
  messageTo: 'Slack-viesti käyttäjälle @mia-chen',
  message: 'Hei Mia, tokenien katselmus kanavalla #ds-v3 odottaa sinua. Ehditkö katsoa sitä tänään?',
  messageExtra: 'Tiketti on siihen asti merkitty estyneeksi.',
  digestTo: 'Julkaisu tiimin kanavalle',
  digest: {
    threads: { done: 'Kuusi ratkaistua keskusteluketjua on arkistoitu.', todo: 'Kuuden ketjun arkistointi on ihmisen tehtävälistalla.', open: 'Kuusi ratkaistua ketjua on yhä auki.' },
    ticket: { done: 'Katselmustiketti on merkitty estyneeksi.', todo: 'Katselmustiketin päivitys on ihmisen tehtävälistalla.', open: 'Katselmustiketti on ennallaan.' },
    reminder: { done: 'Miaa on muistutettu katselmuksesta.', todo: 'Katselmuksen perään kysyminen on ihmisen tehtävälistalla.', open: 'Kukaan ei ole vielä kysynyt katselmuksen perään.' },
    agenda: { done: 'Katselmus on seuraavan kokouksen asialistalla.' },
  },
  findings: [
    { text: 'Tokenien katselmus odottaa Mia Cheniä.', sources: '#ds-v3, Figma-kommentti' },
    { text: 'Kuusi katselmusketjua on ratkaistu, mutta yhä auki.', sources: '#ds-v3' },
    { text: 'Katselmustiketti ei ole liikkunut katselmuksen alettua.', sources: 'Pull request' },
  ],
  steps: {
    read: {
      title: 'Selvitä, mikä jarruttaa sprinttiä',
      does: { runs: 'Lukee kanavan #ds-v3 keskustelut, avoimet pull requestit ja Figma-kommentit ja listaa kolme pullonkaulaa. Ei muuta mitään.' },
      log: { ran: 'Tiivisti kanavalta #ds-v3 kolme suunnittelukatselmuksen pullonkaulaa (4 lähdettä liitetty).' },
    },
    threads: {
      title: 'Arkistoi 6 ratkaistua ketjua',
      does: {
        runs: 'Arkistoi kuusi ketjua, koska jokainen niistä on merkitty ratkaistuksi.',
        asks: 'Valitsee kuusi ratkaistua ketjua ja valmistelee niiden arkistoinnin.',
        suggests: 'Huomauttaa kuudesta ketjusta, jotka on ratkaistu, mutta jotka ovat yhä auki.',
      },
      change: ['6 ratkaistua ketjua yhä auki', '6 ketjua arkistoitu'],
      log: {
        ran: 'Arkistoi itse 6 ratkaistua katselmusketjua · Peruttavissa {until} asti.',
        staged: 'Valmisteli 6 ratkaistun ketjun arkistoinnin · Odottaa ihmisen hyväksyntää.',
        suggested: 'Ehdotti 6 ratkaistun ketjun arkistointia.',
      },
    },
    ticket: {
      title: 'Merkitse tiketti estyneeksi',
      does: {
        asks: 'Luonnostelee Jira-päivityksen, joka siirtää tiketin katselmuksesta estyneisiin.',
        suggests: 'Huomauttaa, että Jira-tiketin pitäisi olla merkitty estyneeksi.',
      },
      change: ['Tila: katselmuksessa', 'Tila: estynyt'],
      log: {
        staged: 'Valmisteli Jira-päivityksen katselmuksesta estyneeksi · Odottaa ihmisen hyväksyntää.',
        escalated: 'Varmuus 88\u00a0% on alle 94\u00a0%. Pudottautui valmistelutasolle ja kysyi tiketistä.',
        suggested: 'Ehdotti tiketin merkitsemistä estyneeksi.',
      },
    },
    reminder: {
      title: 'Muistuta käyttäjää @mia-chen',
      does: {
        asks: 'Kirjoittaa katselmoijalle Slack-viestin. Ei lähetä vielä mitään.',
        suggests: 'Ehdottaa, että muistutat katselmoijaa, ja luonnostelee viestin.',
      },
      log: {
        staged: 'Valmisteli Slack-muistutuksen käyttäjälle @mia-chen, muutos esikatselussa · Odottaa ihmisen hyväksyntää.',
        suggested: 'Ehdotti muistutusta käyttäjälle @mia-chen.',
      },
    },
    agenda: {
      title: 'Vie katselmus seuraavalle asialistalle',
      does: {
        asks: 'Luonnostelee asialistan kohdan, koska muistutusta ei lähetetty.',
        suggests: 'Ehdottaa asialistan kohtaa, koska muistutusta ei lähetetty.',
      },
      change: ['Ei mainintaa katselmuksesta', 'Tokenien katselmus: kuka tekee ja milloin'],
      log: {
        staged: 'Muutti suunnitelmaa. Valmisteli muistutuksen tilalle asialistan kohdan · Odottaa ihmisen hyväksyntää.',
        suggested: 'Muutti suunnitelmaa. Ehdotti muistutuksen tilalle asialistan kohtaa.',
      },
    },
    digest: {
      title: 'Julkaise kooste',
      does: {
        runs: 'Kirjoittaa ajosta lyhyen koosteen ja julkaisee sen tiimin kanavalla.',
        asks: 'Kirjoittaa ajosta lyhyen koosteen. Ei julkaise vielä mitään.',
        suggests: 'Kirjoittaa lyhyen koosteen, jonka voit julkaista itse.',
      },
      log: {
        ran: 'Julkaisi koosteen · Peruttavissa {until} asti.',
        staged: 'Valmisteli koosteen · Odottaa ihmisen hyväksyntää.',
        suggested: 'Ehdotti koostetta.',
      },
    },
  },
  actions: {
    start: 'Käynnistä ajo', next: 'Seuraava vaihe', finish: 'Päätä ajo', approve: 'Hyväksy', reject: 'Hylkää',
    makeTask: 'Tee tehtäväksi', ignore: 'Ohita', undo: 'Kumoa', pause: 'Keskeytä agentti', resume: 'Jatka ajoa',
    reset: 'Aloita alusta', again: 'Aja uudelleen',
  },
  undoHint: 'Suunnitelman mukaan kumoamiseen on aikaa 30 sekuntia. Tässä voit kumota, kunnes jatkat eteenpäin.',
  pause: { title: 'Keskeytetty vaiheessa {n}/{total}', text: 'Valmiit vaiheet säilyvät. Lisää tarvittaessa rajaus ja jatka sitten.', none: 'Vaiheet, joita voisi rajata, ovat jo takanapäin.' },
  limits: { messages: 'Älä lähetä viestejä ihmisille', tickets: 'Älä koske Jira-tiketteihin' },
  limitSet: {
    messages: 'Suunnitelma muuttui: katselmus menee viestin sijaan seuraavalle asialistalle.',
    tickets: 'Suunnitelma muuttui: tiketti jätetään rauhaan.',
  },
  limitOff: 'Rajaus on taas pois päältä.',
  resumed: 'Agentti jatkaa.',
  log: {
    title: 'Tapahtumaloki', empty: 'Loki on tyhjä, kunnes ajo alkaa.',
    approved: 'Hyväksyit: {step}', task: 'Teit tehtäväksesi: {step}', rejected: 'Hylkäsit: {step}',
    ignored: 'Ohitit: {step}', undone: 'Kumosit: {step}', leftOut: 'Jätetty pois rajauksesi vuoksi: {step}',
    paused: 'Ajo pysäytetty turvallisesti vaiheeseen {n}/{total}. Tila tallessa.', resumed: 'Ajo jatkuu.',
    level: 'Autonomia vaihtui: {level}', finished: 'Ajo on valmis.',
  },
  summary: {
    title: 'Ajo numeroina', asked: 'Kertoja, jolloin agentti odotti sinua', made: 'Tehtyjä muutoksia', alone: 'Näistä sinulta kysymättä',
    tasks: 'Omalle listallesi siirtyneitä tehtäviä', dropped: 'Hylättyjä, ohitettuja, kumottuja tai pois jätettyjä vaiheita',
    digest: 'Mitä tiimi lukee', draft: 'Kooste on luonnoksena listallasi.', none: 'Ei mitään. Koostetta ei julkaistu.',
    hint: 'Kokeile samaa ajoa toisella tasolla ja vertaa lukuja.',
  },
};

export default fi;
