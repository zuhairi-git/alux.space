import type { CaseStudy } from '../../schema';

const study: CaseStudy = {
  title: '==PromptForge== Desktop Studio',
  subtitle: 'Jäsennettyjen tuotekehotteiden muuntaminen suoraan tokenisoiduiksi ja saavutettaviksi käyttöliittymiksi.',
  roles: ['Työpöytästudio', 'Tekoälypohjaiset suunnittelutyökalut', 'Design-tokenit'],
  facts: [
    { icon: 'laptop_windows', label: 'Tuotetyyppi', value: 'Työpöydän AI-suunnittelustudio' },
    { icon: 'auto_awesome', label: 'Rooli', value: 'Pääsuunnittelija & AI-arkkitehti' },
    { icon: 'devices', label: 'Kohdealustat', value: 'iOS 26, Android 16, työpöytäselain' },
    { icon: 'verified', label: 'Laatusopimus', value: 'Token-sidottu + WCAG 2.2 AA' },
  ],
  actions: {
    prototype: 'Kokeile studiota',
  },
  chapters: [
    {
      key: 'constraints',
      title: 'Miksi token-ohjattu generointi voittaa',
      icon: 'lightbulb',
      blocks: [
        {
          type: 'prose',
          lead: true,
          paragraphs: [
            'Perinteiset tekoälygeneraattorit tuottavat kertakäyttöisiä kuvia ilman design system -tokeneita tai saavutettavuutta. PromptForge ==sitoo generoinnin semanttisiin tokeneihin==, alustasääntöihin ja WCAG 2.2 AA -vaatimuksiin.',
          ],
        },
        {
          type: 'compare',
          before: {
            label: 'Rajoittamaton',
            title: 'Kuva käyttöliittymästä',
            points: [
              'Kuvakaappaus on rakennettava uudelleen, ennen kuin sitä voi käyttää',
              'Heksaväri ei vastaa mitään tokenia, joten jokainen teema väritetään erikseen',
              'Saavutettavuus jää sen vastuulle, joka rakentaa näkymän uudelleen',
            ],
          },
          after: {
            label: 'Rajattu',
            title: 'Käyttöliittymän määrittely',
            points: [
              'Määrittelyn voi lukea ja kopioida, ja siitä voi rakentaa',
              'Semanttinen token mukautuu teemaan itsestään',
              'Alustan käytännöt ja WCAG-säännöt ovat voimassa ennen kuin mitään piirretään',
            ],
          },
        },
        {
          type: 'prose',
          paragraphs: [
            'Tokeneita, alustojen käytäntöjä ja WCAG-kriteerejä yhdistää yksi asia: jokaisen niistä voi tarkistaa säännöllä. Siksi tiimi pystyy varmistamaan lopputuloksen itse. Projektin väite on, että samalla matka konseptista prototyyppiin lyhenee.',
          ],
        },
        {
          type: 'metrics',
          items: [{ value: '−60 %', label: 'Konseptointiaika', source: 'illustrative' }],
        },
      ],
    },
    {
      key: 'studio',
      title: 'Interaktiivinen PromptForge-työpöytästudio',
      icon: 'auto_awesome',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Studio on jaettu kahteen osaan. Vasemmalle kirjataan jäsennelty toimeksianto. Oikealla näkyy siitä syntyvä näkymä sekä sen taustalla olevat kehote, design-tokenit ja saavutettavuustarkistus.',
          ],
        },
        {
          type: 'demo',
          id: 'promptforge-canvas',
          title: 'PromptForge Studio',
          intro:
            'Aloita valmiista toimeksiannosta tai kuvaile näkymä omin sanoin. Vaihda sitten alustaa, tiheyttä, sävyä tai suojasääntöä ja katso, miten esikatselu ja tarkistus muuttuvat.',
        },
      ],
    },
    {
      key: 'structured-prompt',
      title: 'Jäsennelty kehote',
      icon: 'edit_document',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Tyhjä kehotekenttä jättää kaikki avoimet kysymykset generaattorin ratkaistaviksi. PromptForge esittää kysymykset itse ja aina samassa järjestyksessä, joten näkymään vaikuttavat valinnat on kirjattu ennen kuin näkymää on olemassa.',
          ],
        },
        {
          type: 'steps',
          items: [
            {
              title: 'Valmis toimeksianto',
              text: 'Kolme lähtötilannetta. Valmis toimeksianto täyttää kaikki sen alla olevat kentät, ja jokaista kenttää voi yhä muuttaa.',
            },
            {
              title: 'Tuotteen tarkoitusta kuvaava kehote',
              text: 'Lause näkymästä. Studio etsii siitä tuntemiaan sanoja, valitsee niitä vastaavan tarkoituksen ja näyttää, mitkä sanat ratkaisivat valinnan.',
            },
            {
              title: 'Kohdealusta',
              text: 'iOS 26 Glass, Android 16 M3 tai työpöytäselain. Alusta määrää kulmat, ohjainten muodon ja toimintojen paikan.',
            },
            {
              title: 'Tiheys',
              text: 'Väljä tai tiivis. Tiheys määrää välit ja kaikkien painettavien osien korkeuden.',
            },
            {
              title: 'Sävy',
              text: 'Neutraali, lempeä tai niukka. Sävy muuttaa sanoja ja jättää asettelun ennalleen.',
            },
            {
              title: 'Suojasäännöt',
              text: 'Säännöt, jotka ohittavat muut valinnat.',
              points: [
                'Kosketusalueen vähimmäiskoko myös tiiviissä näkymässä',
                'AA-tason kontrasti tekstille',
                'Tila, joka ei koskaan ole pelkän värin varassa',
                'Vahvistus ennen kaikkea, mitä ei voi perua',
              ],
            },
          ],
        },
      ],
    },
    {
      key: 'one-spec',
      title: 'Yksi määrittely, neljä esitystapaa',
      icon: 'layers',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Toimeksiannosta syntyy yksi määrittely, ja kaikki oikealla puolella luetaan siitä. Esikatselu ottaa kulmat ja välit samoista arvoista, jotka JSON luettelee, joten ne eivät voi erkaantua toisistaan.',
          ],
        },
        {
          type: 'layers',
          items: [
            {
              title: 'Toimeksianto',
              text: 'Mitä sinä valitset',
              nodes: ['Tarkoitus', 'Alusta', 'Tiheys', 'Sävy', 'Suojasäännöt'],
            },
            {
              title: 'Token-sidottu määrittely',
              text: 'Mitä säännöt siitä tekevät',
              nodes: ['Semanttiset tokenit', 'Kulmien säteet', 'Kohteiden koot', 'Toimintojen paikka', 'Vahvistusvaihe'],
            },
            {
              title: 'Esitystavat',
              text: 'Mitä voit tarkistaa ja ottaa mukaasi',
              nodes: ['Esikatselu', 'Kehote', 'Token-JSON', 'WCAG-tarkistus'],
            },
          ],
        },
        {
          type: 'code',
          language: 'JSON',
          code: `{
  "component": "briefing",
  "platformTarget": "ios",
  "density": "spacious",
  "tokens": {
    "surface": "var(--surface-floating)",
    "border": "var(--border-strong)",
    "accent": "var(--project-accent)",
    "radius": "24px",
    "smallestTarget": "44px",
    "numericFont": "var(--font-mono)"
  }
}`,
          caption: 'Osa ensimmäisen valmiin toimeksiannon token-JSONista. Studio näyttää sen kokonaan.',
        },
        {
          type: 'prose',
          paragraphs: [
            'Tarkistuksessa mikään ei mene läpi oletuksena. Se lukee kohteiden koot määrittelystä, mittaa värien kontrastin siinä teemassa, joka sinulla on käytössä, ja etsii vahvistusta jokaisen peruuttamattoman toiminnon edestä. Kun kytket suojasäännön pois, siihen perustuva tarkistus ei mene läpi.',
          ],
        },
      ],
    },
    {
      key: 'platforms',
      title: 'Mitä kohdealusta ratkaisee',
      icon: 'devices',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Alusta on ainoa kenttä, joka muuttaa näkymän muotoa. Sisältö pysyy samana, samoin reunaviivan (`var(--border-strong)`), korostusvärin ja numeroiden (`var(--font-mono)`) tokenit.',
          ],
        },
        {
          type: 'matrix',
          caption: 'Sama toimeksianto kolmella alustalla',
          columns: ['Sääntö', 'iOS 26 Glass', 'Android 16 M3', 'Työpöytäselain'],
          rows: [
            {
              header: 'Paneelin kulmat',
              cells: ['24 px (Liquid Glass)', '28 px (M3 Expressive)', '16 px (työpöytäpaneeli)'],
            },
            { header: 'Ohjaimet', cells: ['Kapseli', 'Kulmat 16 px', 'Kulmat 8 px'] },
            { header: 'Pinnan token', cells: ['`--surface-floating`', '`--surface-1`', '`--surface-1`'] },
            {
              header: 'Toiminnot',
              cells: ['Kelluva palkki alareunassa', 'Kiinteä palkki alareunassa', 'Yläpalkin loppureunassa'],
            },
            { header: 'Otsikko', cells: ['Keskellä', 'Alkureunassa', 'Alkureunassa'] },
            { header: 'Pienin kosketusalue suojasäännöllä', cells: ['44 px', '48 px', '44 px'] },
          ],
        },
      ],
    },
    {
      key: 'presets',
      title: 'Kolme valmista toimeksiantoa',
      icon: 'checklist',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Jokainen valmis toimeksianto kuvaa näkymää, ==jonka tietojen varassa ihminen toimii==: liikevaihtolukua, allergiaa tai viestiä, jonka agentti on lähettämässä. Mukana ovat vaatimukset, jotka tällaisen näkymän on täytettävä.',
          ],
        },
        {
          type: 'features',
          columns: 1,
          items: [
            {
              icon: 'trending_up',
              title: 'Lähteistetty tuloskortti',
              text: 'Luotettava Q4-tuloskortti, jossa on SEC 10-K -lähdeviite ja vaihto nousu- ja laskunäkemyksen välillä',
              points: [
                'Tasalevyiset numerot (`font-variant-numeric: tabular-nums`) estävät asettelun nykimisen',
                'Muutoksen ilmaisin yhdistää väriin näkyvän `+`-merkin ja tekstiselitteen (WCAG 1.4.1)',
                'Lähdeviitteen kosketusalue on mobiilissa vähintään 44 × 44 px',
              ],
            },
            {
              icon: 'health_and_safety',
              title: 'Kliinisen poikkeaman triagekortti',
              text: 'Leikkausta edeltävä hälytys allergiasta ja suostumuksesta, jonka hoitaja kuittaa yhdellä napautuksella',
              points: [
                'FocusTrap pitää näppäimistökohdistuksen kiireellisen kliinisen hälytyksen sisällä',
                'Varoituspalkin kontrasti on vähintään 7,2:1 (AAA) sekä vaaleassa että tummassa teemassa',
                'Ruudunlukijan `role="alertdialog"` ilmoittaa vakavuuden heti',
              ],
            },
            {
              icon: 'smart_toy',
              title: 'Agentin vaiheistettu toiminto',
              text: 'Hyväksyntäkortti ihmiselle, ennen kuin tekoälyagentti lähettää muistutukset sprintin esteistä',
              points: [
                'Tietoja muuttava tai poistava painike on erillään Keskeytä- ja Muokkaa-toiminnoista',
                '`Escape` keskeyttää vaiheistetun suorituksen turvallisesti näppäimistöltä',
                'Loogiset CSS-ominaisuudet (`ps-`, `pe-`, `ms-`) peilautuvat siististi oikealta vasemmalle luettaviin kieliin',
              ],
            },
          ],
        },
        {
          type: 'note',
          label: 'Vaatimuksia, ei tuloksia',
          text: 'Nämä rivit kertovat, mitä valmiin komponentin on tehtävä. Studion tarkistus kattaa niistä ne, jotka se pystyy laskemaan: kohteen koon, kontrastin, värien käytön ja vahvistuksen.',
        },
        {
          type: 'matrix',
          caption: 'Esikatselujen esimerkkisisältö',
          columns: ['Osa', 'Tuloskortti', 'Triagekortti', 'Vaiheistettu toiminto'],
          rows: [
            {
              header: 'Otsikko',
              cells: [
                'NVDA · Q4-liikevaihdon yhteenveto',
                'Leikkausta edeltävä tarkistus · osasto 4B',
                'Agentin vaiheistettu ajo · #design-system-v3',
              ],
            },
            { header: 'Arvo', cells: ['$39.3B', 'Penisilliiniallergia', '3 katselmoijaa'] },
            {
              header: 'Tila',
              cells: [
                '+78 % vuodessa · datakeskusten kysyntä',
                'Vaihtoehto kefatsoliini vahvistettu',
                'Muutosten esikatselu valmis · mitään ei ole vielä lähetetty',
              ],
            },
            {
              header: 'Lähde',
              cells: [
                'SEC Form 10-K (Item 7, s. 42) · varmuus 98 %',
                'Potilastietojärjestelmä, HL7-synkronointi · tohtori Lindholm tarkisti 2 min sitten',
                'Suojasääntö: vaiheistettu tila (varmuus 89 %)',
              ],
            },
          ],
          note: 'Kirjoitettu valmiita toimeksiantoja varten. Mikään tiedoista ei ole reaaliaikaista eikä tarkistettua.',
        },
      ],
    },
  ],
};

export default study;
