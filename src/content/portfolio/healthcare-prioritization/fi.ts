import type { CaseStudy } from '../../schema';

const study: CaseStudy = {
  title: 'Terveydenhuollon tuotepriorisointi',
  subtitle: 'Strateginen konfliktinratkaisu SaaS-palvelussa',
  roles: ['Tuoteomistaja (Product Owner)'],
  facts: [
    { icon: 'category', label: 'Projektityyppi', value: 'Tuotehallinnan tapaustutkimus' },
    { icon: 'schedule', label: 'Aikataulu', value: '2 viikon sprinttisykli' },
    { icon: 'build', label: 'Työkalut ja menetelmät', value: 'Agile, Jira, riskimatriisi, sidosryhmäkartta' },
    { icon: 'rule', label: 'Vaatimustenmukaisuus', value: 'HIPAA, lääkinnällisten laitteiden säädökset' },
  ],
  actions: {
    prototype: 'Kokeile simulaattoria',
    designSystem: 'Tarkastele suunnittelu\u00ADjärjestelmää',
  },
  chapters: [
    {
      key: 'context',
      title: 'Konteksti',
      blocks: [
        {
          type: 'prose',
          lead: true,
          paragraphs: [
            'Tasapainoilu tiukan sääntelyn noudattamisen ja ketterän tuotekehityksen välillä. Tapaustutkimus priorisoinnista, sidosryhmien hallinnasta ja prosessien optimoinnista.',
          ],
        },
        {
          type: 'quote',
          text: 'Sairaanhoitajia ja lääkäreitä tukevassa terveydenhuollon SaaS-alustassa priorisoinnissa ei ole kyse vain liiketoiminta-arvosta – kyse on potilasturvallisuudesta.',
        },
        {
          type: 'prose',
          paragraphs: [
            'Edessämme oli kriittinen kehitysjono, jossa oli sekoitus turvallisuusongelmia, UX-parannuksia ja strategisia integraatioita. Ratkaistavana oli kaksi kysymystä: mitä rakennetaan ensin ja milloin julkaisu on valmis.',
          ],
        },
      ],
    },
    {
      key: 'priorities',
      title: 'Strateginen priorisointi',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Kehitysjono tiivistyi viiteen kohteeseen. Taulukosta näet, mitä kukin niistä kattaa, kuinka kriittinen se oli ja mihin se päätyi.',
          ],
        },
        {
          type: 'matrix',
          caption: 'Kehitysjonon viisi kohdetta',
          columns: ['Kohde', 'Prioriteetti', 'Tila', 'Sisältö'],
          rows: [
            {
              header: 'Potilasturvallisuus `HC\u2011134`',
              cells: ['Kriittinen', 'Työn alla', 'Tietojen synkronointivirheiden korjaaminen. **Ei neuvoteltavissa.**'],
            },
            {
              header: 'Hoitaja-UX `HC\u2011142`',
              cells: ['Kriittinen', 'Työn alla', 'Hälytysten näkyvyyden parantaminen kliinisen tietoisuuden varmistamiseksi.'],
            },
            {
              header: 'Strateginen kasvu `HC\u2011156`',
              cells: ['Keskitaso', 'Jonossa', 'HL7/FHIR-vientitoiminnot.'],
            },
            {
              header: 'Markkinointianalytiikka `HC\u2011161`',
              cells: ['Matala', 'Jonossa', 'Push-ilmoitustilastot.'],
            },
            {
              header: 'Automaattiset viestit `HC\u2011168`',
              cells: ['—', 'Hylätty', 'Kiireelliset viestit, jotka lähtisivät automaattisesti lomakevastausten perusteella.'],
            },
          ],
        },
        {
          type: 'shares',
          label: 'Tapaamiset, joihin synkronointivirheet vaikuttavat',
          source: 'illustrative',
          items: [
            { label: 'Vaikutus', value: 2, text: 'Pieni osuus, ja silti ensimmäinen korjattava kohde.' },
            { label: 'Ei vaikutusta', value: 98 },
          ],
        },
      ],
    },
    {
      key: 'decisions',
      title: 'Päätöksentekokehys',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Käytimme riskiperusteista lähestymistapaa pyyntöjen suodattamiseen. Kolme viidestä kohteesta näyttää, mitä se tarkoitti käytännössä.',
          ],
        },
        {
          type: 'decisions',
          labels: { context: 'Pyyntö', decision: 'Päätös' },
          items: [
            {
              title: 'Automaattiset kiireelliset viestit',
              status: 'Hylätty',
              context: 'Automaattiset kiireelliset viestit lomakevastausten perusteella.',
              decision:
                'Hylkäsimme pyynnön **korkean kliinisen riskin** sekä lääketieteellisen valvonnan ja sääntelyn edellyttämien suojakeinojen puutteen vuoksi.',
            },
            {
              title: 'HL7/FHIR-vienti',
              status: 'Rajattu',
              context: 'Vientitoiminnot strategisen kasvun tueksi.',
              decision: 'Arvokkaita, mutta vaativat oman resursoinnin.',
            },
            {
              title: 'Markkinointianalytiikka',
              status: 'Lykätty',
              context: 'Push-ilmoitustilastot.',
              decision: 'Arvokkaita kasvulle, mutta voidaan lykätä.',
            },
          ],
        },
      ],
    },
    {
      key: 'simulator',
      title: 'Interaktiivinen priorisointityökalu',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Tässä voit punnita samanlaisia valintoja itse. Simulaattorilla on oma esimerkkijononsa, joka on erillinen edellä kuvatuista viidestä kohteesta, ja se laskee järjestyksen pelkistä painoista. Itse tapauksessa potilasturvallisuudesta ei neuvoteltu.',
          ],
        },
        {
          type: 'demo',
          id: 'healthcare-simulator',
          title: 'Interaktiivinen priorisointi- ja kompromissisimulaattori',
          intro:
            'Säädä potilasturvallisuuden, kliinisen käyttökokemuksen, teknisen velan ja ARR:n strategisia painoja ja katso, miten Q3:n sprintteihin otettavat kohteet vaihtuvat. Aloita valmiista painotuksesta tai tee oma.',
        },
      ],
    },
    {
      key: 'conflict',
      title: 'Konflikti',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'QA:n ja teknologiajohtajan välille syntyi kriittinen julkaisuristiriita. Kummallakin osapuolella oli oma perusteensa.',
          ],
        },
        {
          type: 'matrix',
          caption: 'Kaksi kantaa samaan julkaisuun',
          columns: ['Osapuoli', 'Kanta', 'Perustelu'],
          rows: [
            {
              header: 'QA-tiimi',
              cells: ['Vaati viivästystä', 'Puutteellinen dokumentaatio'],
            },
            {
              header: 'Teknologiajohtaja',
              cells: ['Vaati julkaisua', 'Aikataulussa pysyminen'],
            },
          ],
        },
        { type: 'heading', text: 'Konfliktinratkaisu' },
        {
          type: 'steps',
          items: [
            {
              title: 'Yhteisymmärrys saavutettu',
              text: 'Tunnustettiin, että sääntelyn noudattaminen ja turvallisuus eivät ole neuvoteltavissa, mutta myös toimitusvarmuus on kriittinen.',
            },
            {
              title: 'Keskeinen tulos',
              text: 'Edistetään yhteistyötä kompromissien sijaan. Ylläpidetään toimituskuria standardeja kunnioittaen.',
            },
            {
              title: 'Sovitut toimenpiteet',
              points: [
                'QA määrittää vaatimustenmukaisuuden edellyttämän kriittisen minimidokumentaation.',
                'Kehitys jatkuu rinnakkain alueilla, joihin ei liity riskiä.',
                'Lopullinen valmiustarkistus QA:n hyväksyntää varten.',
              ],
            },
          ],
        },
      ],
    },
    {
      key: 'prevention',
      title: 'Ennaltaehkäisystrategia',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Ratkaistaksemme pysyvästi nopeuden ja turvallisuuden välisen ristiriidan suunnittelimme toimitusprosessimme uudelleen.',
          ],
        },
        {
          type: 'features',
          items: [
            {
              icon: 'checklist',
              title: 'Laadunvarmistuksen aikaistaminen',
              text: 'Integroimme QA-vaatimukset käyttäjätarinoiden ”Definition of Ready” \u2011määritelmään. Siirsimme tarkistukset grooming-vaiheeseen, mikä estää dokumentaatiovelan kertymisen.',
            },
            {
              icon: 'gavel',
              title: 'Yhtenäistetty julkaisukäytäntö',
              text: 'Perustimme virallisen ”Go/No\u2011Go”-neuvoston, jossa tuote-, tekniikka- ja QA-johdon on yksimielisesti hyväksyttävä julkaisu 48 tuntia etukäteen.',
            },
          ],
        },
        {
          type: 'note',
          label: 'Shift-Left-käsite',
          text: 'Kriittisten testaus- ja vaatimustenmukaisuustoimien siirtäminen kehityskaaren aikaisempaan vaiheeseen (”vasemmalle”) sen sijaan, että odotettaisiin lopputarkistuksia.',
        },
      ],
    },
    {
      key: 'outcomes',
      title: 'Tulokset ja oppiminen',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Kolme oivallusta pätee kumpaankin kysymykseen: siihen, mitä rakennetaan ensin, ja siihen, milloin julkaistaan.',
          ],
        },
        {
          type: 'features',
          columns: 3,
          items: [
            {
              icon: 'health_and_safety',
              title: 'Vaikutuslähtöinen',
              text: 'Potilasturvallisuus ja luotettavuus tulevat aina ensin.',
            },
            {
              icon: 'speed',
              title: 'Riskitietoinen',
              text: 'Tasapaino nopeuden ja tiukkojen vaatimusten välillä.',
            },
            {
              icon: 'handshake',
              title: 'Yhteistyökeskeinen',
              text: 'Edistetään yhteistä linjaa auktoriteetin sijaan.',
            },
          ],
        },
        { type: 'heading', text: 'Onnistuminen tuoteomistajana' },
        {
          type: 'prose',
          paragraphs: [
            'Menestys tarkoittaa sidosryhmien tarpeiden, teknisten rajoitteiden ja liiketoiminta-arvon tasapainottamista niin, että huomio pysyy käyttäjätuloksissa ja tiimiyhteistyössä.',
          ],
        },
      ],
    },
  ],
};

export default study;
