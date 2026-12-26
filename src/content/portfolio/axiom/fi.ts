import type { CaseStudy } from '../../schema';

const study: CaseStudy = {
  title: 'Axiom: ==Tekoälyohjattu== suunnittelu\u00ADjärjestelmä',
  subtitle:
    'Tekoäly osana semanttista token-hallintaa, automaattista WCAG 2.2 \u2011varmistusta ja RTL-monikielisyyttä.',
  roles: ['Tekoälyohjattu järjestelmä', 'WCAG 2.2 AA', 'Semanttiset tokenit', 'RTL'],
  facts: [
    { icon: 'palette', label: 'Komponentit', value: '40+ token-pohjaista osaa' },
    { icon: 'accessibility_new', label: 'Rooli', value: 'Design System Lead' },
    { icon: 'verified', label: 'Saavutettavuustavoite', value: 'WCAG 2.2 AA' },
    { icon: 'code', label: 'Laatuportit', value: 'Automaattiset ESLint-säännöt' },
  ],
  actions: {
    prototype: 'Kokeile tarkastajaa',
    designSystem: 'Suunnittelu\u00ADjärjestelmä',
  },
  chapters: [
    {
      key: 'erosion',
      title: 'Näin suunnittelu\u00ADjärjestelmä rapautuu',
      icon: 'trending_down',
      blocks: [
        {
          type: 'prose',
          lead: true,
          paragraphs: [
            'Suunnittelujärjestelmät ==rapautuvat ajan myötä==, kun nimeäminen hajoaa ja saavutettavuus tarkistetaan vasta lopuksi.',
            'Axiom kytkee tekoälyn ja AST-linttauksen suoraan komponenttiputkeen. Se ohjaa Alux Foundations 2.0 -järjestelmää Paper-, Obsidian- ja Cosmic-teemoissa.',
          ],
        },
        {
          type: 'matrix',
          caption: 'Mikä rapautuu ja mikä sen pysäyttää',
          columns: ['Rapautuminen', 'Mikä sen pysäyttää Axiomissa'],
          rows: [
            {
              header: 'Nimeäminen hajoaa',
              cells: ['Semanttiset tokenit: komponentti pyytää roolia, kuten `var(--surface-1)`, ei väriä'],
            },
            {
              header: 'Heksa-arvoja livahtaa pull requesteihin',
              cells: ['Linttisääntö `no-hardcoded-colors` pysäyttää ne CI:ssä'],
            },
            {
              header: 'Saavutettavuus lykkääntyy',
              cells: ['WCAG 2.2 AA mitataan valmiiksi piirretystä komponentista'],
            },
          ],
        },
      ],
    },
    {
      key: 'workbench',
      title: 'Interaktiivinen Axiom-komponentti- ja saavutettavuus\u00ADtarkastaja',
      icon: 'token',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Tarkastaja arvioi komponentteja, joista tämä sivusto on rakennettu, ei näytteitä, jotka on tehty läpäisemään testi. Jos se hylkää jotain oletustilassa, vika on todellinen.',
          ],
        },
        {
          type: 'demo',
          id: 'axiom-workbench',
          title: 'Axiom-työpöytä',
          intro:
            'Valitse komponentti ja olosuhde. Komponentti piirretään oikeasti, ja tarkastaja mittaa sen, mitä selaimesi piirsi. Kun tarkistus hylätään, ota ehdotettu token-muutos käyttöön ja katso, mitä uusi mittaus näyttää.',
        },
      ],
    },
    {
      key: 'checks',
      title: 'Mitä tarkastaja mittaa',
      icon: 'rule',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Jokainen arvo luetaan piirretystä elementistä. Jos taustalla on liukuväri, sen jokainen väri tarkistetaan ja heikoin suhde ratkaisee.',
          ],
        },
        {
          type: 'matrix',
          caption: 'Tarkistukset ja niiden rajat',
          columns: ['Tarkistus', 'Mitä mitataan', 'Raja'],
          rows: [
            {
              header: 'Tekstin kontrasti',
              cells: [
                'Tekstin väri läpikuultavuuksineen sen takana olevaa pintaa vasten',
                '4,5:1, suurelle tekstille 3:1 (WCAG 1.4.3)',
              ],
            },
            {
              header: 'Käyttöliittymän osat',
              cells: ['Kuvake tai kentän reunaviiva ympäristöään vasten', '3:1 (WCAG 1.4.11)'],
            },
            {
              header: 'Värinäkö',
              cells: [
                'Samat väriparit protanopia- tai deuteranopia-suodattimen jälkeen',
                'Samat suhteet. WCAG ei vaadi tätä tarkistusta',
              ],
            },
            {
              header: 'Teksti 200 %',
              cells: ['Sisällön leveys verrattuna laatikon leveyteen', 'Mitään ei katoa eikä leikkaudu (WCAG 1.4.4)'],
            },
            {
              header: 'Kosketusalue',
              cells: ['Ohjaimen rajaava suorakulmio', '24 × 24 px (WCAG 2.5.8)'],
            },
          ],
        },
      ],
    },
    {
      key: 'remediation',
      title: 'Hylätystä tarkistuksesta token-muutokseen',
      icon: 'build',
      blocks: [
        {
          type: 'prose',
          paragraphs: ['Hylätty tarkistus päättyy ehdotukseen, jonka voi lukea diffinä: token, sen vanha arvo ja uusi arvo.'],
        },
        {
          type: 'steps',
          items: [
            {
              title: 'Nimeä token',
              text: 'Mitattua väriä verrataan komponentin käyttämiin tokeneihin, joten korjaus tehdään siellä, missä väri on määritelty.',
            },
            {
              title: 'Siirrä väriä askel kerrallaan',
              text: 'Väri siirtyy kohti oman puolensa vahvinta väriä prosentin askelin.',
            },
            {
              title: 'Pysähdy tavoitteeseen',
              text: 'Ensimmäinen vaatimuksen täyttävä arvo on ehdotus, joten väri ei muutu enempää kuin on pakko.',
            },
            {
              title: 'Ota käyttöön ja mittaa uudelleen',
              text: 'Uusi arvo menee esikatseluun tokenina, ja tarkastaja lukee komponentin vielä kerran.',
            },
          ],
        },
      ],
    },
    {
      key: 'governance',
      title: 'Tekoälyavusteinen hallintaputki',
      icon: 'account_tree',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Putki kattaa neljä kerrosta. Teema antaa tokenille arvon, komponentti viittaa vain tokeneihin, ja linttisäännöt pitävät raa’at arvot ja elementit poissa.',
          ],
        },
        {
          type: 'layers',
          items: [
            { title: 'Teemat', text: 'Samat nimet, oma arvo joka teemassa', nodes: ['Paper', 'Obsidian', 'Cosmic'] },
            {
              title: 'Semanttiset tokenit',
              text: 'Nimetty roolin mukaan',
              nodes: ['--foreground', '--muted-foreground', '--surface-1', '--color-success'],
            },
            {
              title: 'Komponentit',
              text: 'Viisi työpöydällä olevaa',
              nodes: ['Button', 'Card', 'Input', 'Alert', 'Dialog'],
            },
            { title: 'Linttisäännöt', text: 'Ajetaan CI:ssä', nodes: ['no-hardcoded-colors', 'no-raw-html-elements'] },
          ],
        },
      ],
    },
    {
      key: 'guardrails',
      title: 'Laatuportit työpöydän ulkopuolella',
      icon: 'verified',
      blocks: [
        {
          type: 'prose',
          paragraphs: ['Osa ongelmista ==ratkeaa ennen kuin kenenkään tarvitsee tarkastaa niitä==: CI:ssä tai selaimessa itsessään.'],
        },
        {
          type: 'features',
          items: [
            {
              icon: 'code',
              title: 'AST-linttauksen laatuportti',
              text: '`no-hardcoded-colors` ja `no-raw-html-elements` estävät CI:ssä käyttöliittymän, joka ei käytä tokeneita.',
            },
            {
              icon: 'translate',
              title: 'Optinen ja RTL-sovitus',
              text: 'Loogiset ominaisuudet (`ps-`, `pe-`, `start-`, `end-`) ja suunnan mukaan peilautuvat kuvakkeet mukautuvat ilman JavaScriptiä, kun sivulla on `<html dir="rtl">`.',
            },
          ],
        },
        {
          type: 'links',
          items: [
            {
              icon: 'design_services',
              title: 'Avaa täysi Design System Studio',
              text: 'Kaikki tämän tutkimuksen taustalla olevat tokenit, komponentit ja kirjaintyypit.',
              href: '/design/',
            },
          ],
        },
      ],
    },
  ],
};

export default study;
