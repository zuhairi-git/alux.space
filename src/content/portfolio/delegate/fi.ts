import type { CaseStudy } from '../../schema';

const study: CaseStudy = {
  title: 'Delegate: ==agenttitekoälyn== työnkulut',
  subtitle:
    'Kalibroidun luottamuksen, asteittaisen autonomian ja ihmisen ohjauksen muotoilu monivaiheisille tekoälyagenteille.',
  roles: ['Agentti-UX', 'Ihminen mukana päätöksissä', 'Tekoälyn hallintamallit'],
  facts: [
    { icon: 'smart_toy', label: 'Toimiala', value: 'Agentti-UX ja hallintamallit' },
    { icon: 'groups', label: 'Rooli', value: 'Tuotestrategi ja pääsuunnittelija' },
    { icon: 'architecture', label: 'Lopputulos', value: 'Autonomiamalli ja simulaattori' },
    { icon: 'verified', label: 'Periaate', value: 'Peruutettavuus oletuksena' },
  ],
  actions: {
    prototype: 'Kokeile simulaattoria',
  },
  chapters: [
    {
      key: 'trust',
      title: 'Luottamuksen kalibrointiongelma',
      blocks: [
        {
          type: 'prose',
          lead: true,
          paragraphs: [
            'Tekoälyagentit pystyvät suorittamaan monivaiheisia tehtäviä itsenäisesti, mutta useimmat käyttöliittymät pakottavat valitsemaan ==sokean luottamuksen ja mikromanageerauksen välillä.==',
            'Delegate määrittelee selkeän mallin ihmisen ja agentin yhteistyölle.',
          ],
        },
        {
          type: 'features',
          columns: 3,
          items: [
            {
              icon: 'visibility_off',
              title: 'Liiallisen luottamuksen ansa',
              text: 'Läpinäkymättömät ”taikanapit” kätkevät hallusinaatiot, kunnes väärä tieto on jo ulkopuolisen sidosryhmän käsissä.',
            },
            {
              icon: 'notification_important',
              title: 'Liian vähäisen luottamuksen ansa',
              text: 'Jatkuvat vahvistuskyselyt väsyttävät hyväksyjän ja syövät automaation nopeuden.',
            },
            {
              icon: 'tune',
              title: 'Kalibroitu keskitie',
              text: 'Autonomia kasvaa tasoittain sen mukaan, voiko toimen perua ja kuinka varma malli on.',
            },
          ],
        },
      ],
    },
    {
      key: 'levels',
      title: 'Kolme autonomiatasoa',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Kalibroitu keskitie ei ole yksi asetus vaan kolme. Jokainen taso kertoo etukäteen, mitä agentti saa tehdä, mitä ihminen näkee ja hallitsee ja kuinka varma mallin on oltava ennen kuin se toimii.',
          ],
        },
        {
          type: 'matrix',
          caption: 'Mitä kukin taso tarkoittaa',
          columns: ['Taso', 'Mitä agentti tekee', 'Mitä ihminen näkee ja hallitsee', 'Varmuuden alaraja'],
          rows: [
            {
              header: 'Ehdotustila: vain lukua ja yhteenvetoja',
              cells: [
                'Käy läpi sprintin keskustelut, pull requestit ja Figma-kommentit ja nostaa esiin esteet lähdelinkkeineen. Ei muuta mitään agentin ulkopuolella.',
                'Käyttäjä päättää, tekeekö hän havainnosta tehtävän vai ohittaako hän sen.',
                'Mallin varmuus ≥\u00a060\u00a0%',
              ],
            },
            {
              header: 'Valmistelu ja hyväksyntä: ihminen portinvartijana (suositeltu oletus)',
              cells: [
                'Valmistelee muistutukset, Jira-tikettien päivitykset ja kokousten asialistat rinnakkaiseen esikatseluun, jossa ne odottavat ihmisen hyväksyntää yhdellä napautuksella.',
                'Sisältöä voi muokata suoraan, toimet voi hyväksyä yksitellen tai hylätä perustellen, jolloin seuraavat ajot tarkentuvat.',
                'Mallin varmuus ≥\u00a082\u00a0%',
              ],
              marked: true,
            },
            {
              header: 'Rajattu autopilotti ja 30 sekunnin kumoaminen',
              cells: [
                'Hoitaa vähäriskiset rutiinit (tunnisteet, tilojen synkronointi, koosteiden julkaisu) tiukkojen sääntöjen rajoissa ja näyttää 30 sekunnin ajan Kumoa-palkin.',
                'Palautus yhdellä klikkauksella, koko agentin pysäyttävä taukopainike ja muuttumaton tapahtumaloki.',
                'Varmuus ≥\u00a094\u00a0% ja sallittu toimialue',
              ],
            },
          ],
          note: 'Prosentit ovat suunnittelussa asetettuja raja-arvoja, eivät mittaustuloksia.',
        },
      ],
    },
    {
      key: 'simulator',
      title: 'Interaktiivinen autonomiatason simulaattori',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Yksi agentti ja yksi tehtävä: agentti vie eteenpäin sprinttiä, joka on jumissa suunnittelukatselmuksessa. Yksi vaihe vain lukee, useimmat voi kumota ja yhtä ei voi.',
          ],
        },
        {
          type: 'demo',
          id: 'delegate-control-center',
          title: 'Jumissa oleva sprintti liikkeelle',
          intro:
            'Valitse taso ja aja tehtävä vaihe kerrallaan. Hyväksy, hylkää, kumoa tai keskeytä ja katso, miten se vaikuttaa jäljellä oleviin vaiheisiin.',
        },
      ],
    },
    {
      key: 'consequences',
      title: 'Missä agentti pysähtyy',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Samalla vaiheella on eri seuraus eri tasoilla. Sen ratkaisee kaksi asiaa: voiko toimen perua ja kuinka varma malli on.',
          ],
        },
        {
          type: 'matrix',
          caption: 'Yksi vaihe, kolme tasoa',
          columns: ['Vaihe', 'Ehdotustila', 'Valmistelu ja hyväksyntä', 'Rajattu autopilotti'],
          rows: [
            {
              header: 'Keskustelujen, pull requestien ja kommenttien lukeminen',
              cells: ['Tekee itse', 'Tekee itse', 'Tekee itse'],
            },
            {
              header: 'Tunnisteen, tilan tai koosteen päivitys',
              cells: ['Ehdottaa', 'Näyttää ja odottaa', 'Tekee itse, voit kumota'],
            },
            {
              header: 'Sama toimi, kun varmuus jää alle 94 prosentin',
              cells: [
                'Ehdottaa',
                'Näyttää ja odottaa',
                'Pudottautuu valmistelutasolle ja esittää täsmäkysymyksen',
              ],
            },
            {
              header: 'Viestin lähettäminen ihmiselle',
              cells: ['Ehdottaa', 'Näyttää ja odottaa', 'Näyttää ja odottaa'],
            },
          ],
          note: 'Viimeinen rivi on simulaattorin oma sääntö. Lähetettyä viestiä ei saa takaisin, joten agentti ei lähetä sitä yksin millään tasolla. Sääntö seuraa pääperiaatteesta: peruutettavuus oletuksena.',
        },
      ],
    },
    {
      key: 'audit-trail',
      title: 'Tapahtumaloki',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Kaikki tasot kirjoittavat samaan lokiin. Merkintä kertoo, mitä agentti teki, mihin se perustuu ja mitä se odottaa, joten ajon voi lukea jälkikäteen myös se, joka ei ollut paikalla.',
          ],
        },
        {
          type: 'code',
          language: 'Tapahtumaloki',
          code: `[09:14:02] Tiivisti kanavalta #ds-v3 kolme suunnittelukatselmuksen pullonkaulaa (4 lähdettä liitetty).
[09:14:19] Valmisteli Slack-muistutuksen käyttäjälle @mia-chen, muutos esikatselussa · Odottaa ihmisen hyväksyntää.
[09:15:00] Arkistoi itse 6 ratkaistua katselmusketjua · Peruttavissa 09:15:30 asti.
[KESKEYTYS] Ajo pysäytetty turvallisesti vaiheeseen 2/3. Tila tallessa — odottaa käyttäjän uutta rajausta.`,
          caption: 'Esimerkkimerkintöjä: yksi kultakin tasolta ja yksi ajosta, jonka ihminen keskeytti.',
        },
      ],
    },
    {
      key: 'laws',
      title: 'Agentti-UX:n viisi peruslakia',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Tasot, keskeytys ja loki nojaavat viiteen sääntöön. Ne ovat tässä siinä järjestyksessä, jossa ajo ne kohtaa.',
          ],
        },
        {
          type: 'steps',
          items: [
            {
              title: 'Aikomus näkyviin ennen muutosta',
              meta: 'Ennen muutosta',
              text: 'Jokaisesta ulospäin vaikuttavasta toimesta (viestin lähetys, tietueen muokkaus, muutosten yhdistäminen) on näytettävä ihmisen luettava vertailu ennen suoritusta, ellei toimea ole erikseen siirretty rajatulle autopilotille.',
            },
            {
              title: 'Selkokielinen seuranta reaaliajassa',
              meta: 'Agentin työskennellessä',
              text: 'Korvaa mitäänsanomaton latauspyörä jäsennellyllä vaihelokilla, josta näkee, mitä agentti luki, mitä se rajasi pois ja miksi.',
            },
            {
              title: 'Rajattu tauko ja uudelleenohjaus (ei koskaan pelkkä ”Peruuta”)',
              meta: 'Ihmisen puuttuessa',
              text: 'Anna käyttäjän keskeyttää agentti kesken ajon, lisätä tarkentava rajaus ja jatkaa niin, ==etteivät jo tehdyt tutkimusvaiheet katoa.==',
            },
            {
              title: 'Epävarmuus myönnetään ajoissa',
              meta: 'Agentin epäröidessä',
              text: 'Kun varmuus laskee alle raja-arvon, agentin on itse pudottauduttava autopilotilta valmistelutasolle ja esitettävä täsmällinen kysymys.',
            },
            {
              title: 'Muuttumaton loki ja kumoaminen yhdellä klikkauksella',
              meta: 'Ajon jälkeen',
              text: 'Jokaisesta itsenäisestä toimesta jää aikaleimattu kuitti, lähdeviitteet ja ennalta määrätty aika, jonka kuluessa sen voi perua.',
            },
          ],
        },
      ],
    },
  ],
};

export default study;
