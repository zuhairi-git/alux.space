import type { CaseStudy } from '../../schema';

const study: CaseStudy = {
  title: 'Pelinkehitys- ja ==markkinointi\u00ADstrategia==',
  subtitle:
    'Dataohjattu lähestymistapa pelisuunnitteluun, käyttäjäkokemukseen ja kasvustrategiaan — käyttäjäpersoonista julkaisusuunnitelmiin.',
  roles: ['Pelisuunnittelu', 'Markkinointistrategia', 'Käyttäjätutkimus', 'Kasvu'],
  facts: [
    { icon: 'category', label: 'Projektityyppi', value: 'Strateginen tapaustutkimus' },
    { icon: 'target', label: 'Painopiste', value: 'Kehitys & markkinointi' },
    { icon: 'build', label: 'Menetelmät', value: 'Persoonat, data-analyysi, A/B-testaus' },
    { icon: 'devices', label: 'Alusta', value: 'Mobiili, PC, konsoli' },
  ],
  actions: {
    prototype: 'Kokeile talousmallia',
  },
  chapters: [
    {
      key: 'market-and-audience',
      title: 'Markkinatutkimus ja kohderyhmä',
      icon: 'analytics',
      blocks: [
        {
          type: 'prose',
          lead: true,
          paragraphs: [
            'Tämä strateginen tapaustutkimus yhdistää pelisuunnittelun, markkinointistrategian ja käyttäjätutkimuksen yhtenäiseksi viitekehykseksi. Jokainen päätös — mekaniikasta monetisaatioon — ==pohjautuu kohderyhmätietoihin ja käyttäjäpersooniin.==',
          ],
        },
        {
          type: 'metrics',
          items: [
            { value: '187,7 mrd.\u00A0$', label: 'Globaalit pelimarkkinat, liikevaihto 2024', source: 'illustrative' },
            { value: '49%', label: 'Mobiilipelien osuus, suurin segmentti', source: 'illustrative' },
            { value: '28 min', label: 'Session keskipituus, mobiilin F2P-pelit', source: 'illustrative' },
            { value: '3,4 mrd.', label: 'Pelaajia maailmassa, aktiiviset pelaajat', source: 'illustrative' },
          ],
        },
        { type: 'heading', text: 'Kilpailuanalyysi' },
        {
          type: 'prose',
          paragraphs: [
            'Markkinatutkimus paljasti aliedustetun segmentin: pelit, jotka yhdistävät taitopohjaisen PvP:n, rikkaan tarinankerronnan ja reilun monetisaation. Suurimmat kilpailijat suosivat joko hardcore- tai casual-segmenttejä, jolloin taitavien pelaajien keskisegmentti (”skilled mid-core”) jää liian vähälle huomiolle.',
          ],
        },
        {
          type: 'metrics',
          items: [
            { value: '12', label: 'Suoraa kilpailijaa', source: 'illustrative' },
            { value: '2,4 mrd.\u00A0$', label: 'Markkina\u00ADmahdollisuus', source: 'illustrative' },
            { value: '1,80 $', label: 'Keskimääräinen CPI', source: 'illustrative' },
            { value: 'n=1\u00A0200', label: 'Persoonien taustalla oleva kyselytutkimus', source: 'illustrative' },
          ],
        },
        { type: 'heading', text: 'Käyttäjäpersoonat & kohderyhmätutkimus' },
        {
          type: 'prose',
          paragraphs: [
            'Nämä persoonat on rakennettu kyselytutkimusten, pelikäyttäytymisdatan ja markkinatutkimuksen pohjalta ohjaamaan jokaista suunnittelu- ja markkinointipäätöstä.',
          ],
        },
        {
          type: 'personas',
          labels: {
            traits: 'Suosikkigenret',
            needs: 'Motivaatio',
            goals: 'Kulutus\u00adkäyttäytyminen',
            painPoints: 'Kipupisteet',
          },
          items: [
            {
              name: 'Victor Chen',
              role: 'Opiskelija / osa-aikainen striimaaja',
              photo: '/images/portfolio/profile-img/vector-chen.jpg',
              quote: '”Haluan näyttää taitoni ja näyttää samalla hyvältä.”',
              facts: [
                { label: 'Ikä', value: '16–22' },
                { label: 'Pelitunnit/viikko', value: '20–30 h' },
                { label: 'Alustat', value: 'Mobiili, PC, konsoli' },
              ],
              traits: ['Battle royale', 'MOBA-pelit', 'Toimintaroolipelit'],
              needs: ['Kilpailu', 'Muiden arvostus', 'Sisältö striimeihin'],
              goals: ['Käyttää rahaa kosmeettisiin esineisiin ja Battle Passeihin (10–25 $/kk)'],
              painPoints: ['Pay-to-win-mekaniikat', 'Hidas pelinhaku', 'Crossplay-tuen puute'],
            },
            {
              name: 'Vivian Wonderoos',
              role: 'UX-suunnittelija / satunnaispelaaja',
              photo: '/images/portfolio/profile-img/vivian-wonderoos.jpg',
              quote: '”Pelit ovat luova pakopaikkani — älkää pilatko sitä ponnahdusikkunoilla.”',
              facts: [
                { label: 'Ikä', value: '25–34' },
                { label: 'Pelitunnit/viikko', value: '5–10 h' },
                { label: 'Alustat', value: 'Mobiili, Nintendo Switch' },
              ],
              traits: ['Pulmapelit', 'Tarinalliset seikkailupelit', 'Simulaatiot'],
              needs: ['Rentoutuminen', 'Tarinaan uppoutuminen', 'Esteettinen nautinto'],
              goals: ['Valikoivia premium-ostoksia (5–15 $/kk)'],
              painPoints: ['Aggressiivinen monetisaatio', 'Liialliset ilmoitukset', 'Aikalukittu sisältö'],
            },
            {
              name: 'Marcus Johnson',
              role: 'Ohjelmistokehittäjä / hardcore-pelaaja',
              photo: '/images/portfolio/profile-img/markus-johnson.jpg',
              quote: '”Antakaa minulle järjestelmiä, joiden hallitsemista voin hioa satoja tunteja.”',
              facts: [
                { label: 'Ikä', value: '28–40' },
                { label: 'Pelitunnit/viikko', value: '15–25 h' },
                { label: 'Alustat', value: 'PC, konsoli' },
              ],
              traits: ['Strategiapelit', 'Selviytymispelit', 'MMORPG-pelit'],
              needs: ['Osaamisen hiominen', 'Syvät etenemisjärjestelmät', 'Yhteisön johtaminen'],
              goals: ['Arvokkaita ostoksia merkityksellisestä sisällöstä (30–60 $/kk)'],
              painPoints: ['Ohut loppupeli', 'Palvelinten epävakaus', 'Modituen puute'],
            },
            {
              name: 'Yuki Tanaka',
              role: 'Sisällöntuottaja / yhteisömanageri',
              photo: '/images/portfolio/profile-img/yuki-tanaka.jpg',
              quote: '”Parhaat pelit ovat niitä, joita pelaan yhteisöni kanssa.”',
              facts: [
                { label: 'Ikä', value: '18–28' },
                { label: 'Pelitunnit/viikko', value: '10–20 h' },
                { label: 'Alustat', value: 'Mobiili, PC' },
              ],
              traits: ['Co-op-roolipelit', 'Sosiaaliset simulaatiot', 'Seurapelit'],
              needs: ['Sosiaalinen yhteys', 'Yhteisön rakentaminen', 'Yhteistyökokemukset'],
              goals: ['Yhteisöön ja lahjoihin liittyviä ostoksia sekä tilauksia (15–30 $/kk)'],
              painPoints: ['Yksinpeliin keskittyvä suunnittelu', 'Myrkylliset yhteisöt', 'Kiltajärjestelmän puute'],
            },
          ],
        },
        {
          type: 'matrix',
          caption: 'Mihin kukin persoona johti',
          columns: ['Persoona', 'Suunnittelupäätökset', 'Markkinoinnin lähestymistapa'],
          rows: [
            {
              header: 'Victor',
              cells: ['Kilpailulliset ranked-tilat + kosmetiikkakauppa', 'Vaikuttajakampanjat Twitchissä ja YouTubessa'],
            },
            {
              header: 'Vivian',
              cells: ['Saavutettavuusominaisuudet + eettinen monetisaatio', 'ASO + visuaalinen somesisältö'],
            },
            {
              header: 'Marcus',
              cells: ['Syvä eteneminen + loppupelin järjestelmät', 'Yhteisöfoorumit + kehittäjäpäiväkirjat'],
            },
            {
              header: 'Yuki',
              cells: ['Sosiaaliset killat + jatkuva co-op-sisältö', 'Discord-yhteisö + sisällönluojaohjelma'],
            },
          ],
        },
      ],
    },
    {
      key: 'concept-and-ux',
      title: 'Pelikonsepti, mekaniikka ja UX',
      icon: 'sports_esports',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            '**Ydinvisio.** Tarinavetoinen action-RPG, jossa yhdistyvät taitopohjaiset taistelut, sosiaaliset yhteistyöjärjestelmät ja reilun free-to-play-monetisaation malli — suunniteltu palvelemaan kaikkia neljää kohdepersoonaa.',
          ],
        },
        {
          type: 'matrix',
          caption: 'Pelimekaniikat ja kenelle ne on tehty',
          columns: ['Mekaniikka', 'Miten se toimii', 'Miksi se on pelissä'],
          rows: [
            {
              header: 'Ydinsilmukka',
              cells: [
                'Tutki → Taistele → Kerää saalis (loot) → Paranna — palkitseva silmukka',
                'Perustuu persoonatutkimukseen: kohderyhmän pelaajat asettavat etenemisen etusijalle.',
              ],
            },
            {
              header: 'Sosiaaliset järjestelmät',
              cells: [
                'Kiltojen liittoumat, reaaliaikaiset co-op-raidit ja lahjojen antaminen.',
                'Suunniteltu Yukin persoonalle — pelaajille, jotka viihtyvät pidempään, kun pelissä on sosiaalisia ominaisuuksia.',
              ],
            },
            {
              header: 'Taitopohjainen PvP',
              cells: [
                'ELO-luokitukseen perustuva pelinhaku ja kausittaiset liigat.',
                'Victorin persoonadatan mukaan kilpailullisten pelaajien ARPU on korkeampi.',
              ],
            },
            {
              header: 'Dynaaminen vaikeustaso',
              cells: [
                'Koneoppiminen säätää vaikeustason pelaajan taitojen mukaan.',
                'Vähentää poistumaa Vivianin casual-segmentissä.',
              ],
            },
            {
              header: 'Haarautuva tarina',
              cells: [
                'Valintojen ohjaama tarina, jolla on 4 loppua.',
                'Vivianin persoonatutkimuksen mukaan tarinalliset pelit pelataan useammin loppuun.',
              ],
            },
            {
              header: 'Livetapahtumat',
              cells: [
                'Rajoitetun ajan kausitapahtumat ja niiden omat palkinnot.',
                'Datan mukaan pelin jättäneet pelaajat palaavat suurten tapahtumien aikana.',
              ],
            },
          ],
        },
        {
          type: 'metrics',
          items: [
            { value: '73%', label: 'Kohdepelaajista asettaa etenemisen etusijalle', source: 'illustrative' },
            { value: '2,4×', label: 'Pidempi pysyvyys, kun käytössä on sosiaalisia ominaisuuksia', source: 'illustrative' },
            { value: '40%', label: 'Korkeampi ARPU kilpailullisilla pelaajilla', source: 'illustrative' },
            { value: '58%', label: 'Korkeampi loppuun\u00ADpelaamisaste tarinallisissa peleissä', source: 'illustrative' },
          ],
        },
        { type: 'heading', text: 'UX-suunnitteluperiaatteet' },
        {
          type: 'features',
          items: [
            {
              icon: 'school',
              title: 'Käyttöönotto',
              text: 'Asteittain avautuva opastus — 3 ohjattua sessiota esittelee mekaniikat vähitellen.',
            },
            {
              icon: 'accessibility_new',
              title: 'Saavutettavuus',
              meta: 'WCAG 2.1 AA',
              text: 'Kattavat värisokeustilat, skaalautuva käyttöliittymä, yhden käden ohjaus ja tekstitykset, joista näkee puhujan.',
            },
            {
              icon: 'hourglass_top',
              title: 'Sessioiden suunnittelu',
              meta: '3–45 min',
              text: 'Mielekkäitä 3 minuutin sessioita mobiilissa ja syviä, yli 45 minuutin sessioita PC:llä ja konsolilla. Kunnioittaa jokaisen persoonan ajankäyttöä.',
            },
            {
              icon: 'notifications_off',
              title: 'Ilmoitusten etiikka',
              meta: 'Vain luvalla',
              text: 'Älykkäitä ilmoituksia vain pelaajan luvalla. Vivianin persoonadata: satunnaispelaajat poistavat pelejä, jotka lähettävät aggressiivisia push-ilmoituksia.',
            },
          ],
        },
        {
          type: 'metrics',
          items: [
            {
              value: '42% → 11%',
              label: 'Opastuksen ohittaneiden osuus ennen A/B-testausta ja sen jälkeen',
              source: 'illustrative',
            },
            {
              value: '31%',
              label: 'Pienempi poistuma casual-segmentissä dynaamisen vaikeustason ansiosta',
              source: 'illustrative',
            },
            {
              value: '67%',
              label: 'Satunnaispelaajista poistaa pelin aggressiivisten push-ilmoitusten takia',
              source: 'illustrative',
            },
          ],
        },
      ],
    },
    {
      key: 'economy-and-retention',
      title: 'Pelitalous ja pitkäaikainen pysyvyys',
      icon: 'payments',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Reilun monetisaation malli, joka on suunniteltu persoonatietojen perusteella — ei pay-to-win-mekaniikkoja, keskittyen kosmeettisiin ostoksiin ja vapaaehtoiseen mainosten katseluun.',
          ],
        },
        {
          type: 'shares',
          label: 'Tulojakauma (ennuste)',
          source: 'estimated',
          items: [
            {
              label: 'Kosmeettiset',
              value: 45,
              text: 'Skinit, emotet ja efektit — ei pelillistä etua. Victorin persoona vahvistaa: itseilmaisusta ollaan valmiita maksamaan.',
            },
            {
              label: 'Battle Pass',
              value: 30,
              text: '9,99 $/kausi, ja arvo on taattu. Marcuksen data: sitoutuneet pelaajat suosivat ennakoitavaa kulutusta.',
            },
            {
              label: 'Mainokset',
              value: 15,
              text: 'Vain vapaaehtoisia palkkiovideoita. Kunnioittaa Vivianin toivetta pelata ilman keskeytyksiä ja tuo silti tuloja pelaajista, jotka eivät maksa.',
            },
            {
              label: 'Aloituspaketit',
              value: 10,
              text: 'Kertaluonteisia etutarjouksia etenemisen avainkohdissa. Konversio optimoitu uusille pelaajille 2., 5. ja 10. pelitunnin kohdalla.',
            },
          ],
        },
        {
          type: 'prose',
          paragraphs: [
            'Kaupan alla pyörii toinenkin talous, ydinsilmukan oma: saalis tuo kolikoita, ja parannukset vievät ne takaisin. Alla oleva malli asettaa kolikkosaldon pysyvyyskäyrän rinnalle, jolloin näet, kuinka moni pelaaja on yhä mukana, kun kolikot loppuvat.',
          ],
        },
        {
          type: 'demo',
          id: 'game-economy',
          title: 'Kolmekymmentä päivää kolikoita ja pysyvyyttä',
          intro:
            'Valitse persoona ja siirrä sitten liukusäätimiä. Kaaviot, luvut ja neuvo lasketaan samalla uudelleen. Osoita kaaviota tai käytä säädintä **Päivä**, kun haluat lukea yhden päivän arvot.',
        },
        { type: 'heading', text: 'Pitkäaikainen pysyvyys' },
        {
          type: 'prose',
          paragraphs: ['Viisi keinoa antaa pelaajille syyn palata.'],
        },
        {
          type: 'list',
          items: [
            '**Battle Pass -järjestelmä.** Ilmainen ja premium-polku, joissa on 100 tasoa. Marcuksen persoonadata: etenemistä tavoittelevat pelaajat konvertoituvat keskimääräistä paremmin.',
            '**Päivittäisten palkintojen kalenteri.** Palkintojen arvo kasvaa 30 päivän ajan, ja 7. päivänä odottaa premium-palkinto. Suunniteltu Vivianin casual-segmentin konversioon.',
            '**Kiltasodat ja kaudet.** Neljännesvuosittaiset kilpailukaudet ja kiltojen tulostaulukot. Yukin persoona: sosiaalinen kilpailu lisää sessioiden määrää.',
            '**Uudelleenaktivointikampanjat.** Personoidut push-viestit ja sähköpostit pelin jättäneille käyttäjille päivinä D3, D7, D14 ja D30, kannustimet kasvavat kerta kerralta.',
            '**Pelaajan virstanpylväät.** Saavutuksia juhlitaan 1, 10 ja 100 pelitunnin kohdalla jaettavilla korteilla. Hyödyntää käyttäytymisdataa Victorin striimaajapersoonasta.',
          ],
        },
        {
          type: 'metrics',
          items: [
            { value: '+28%', label: 'D30-pysyvyys Battle Passin myötä', source: 'illustrative' },
            { value: '3×', label: 'Etenemistä tavoittelevien pelaajien konversio keskiarvoon verrattuna', source: 'illustrative' },
            { value: '+15%', label: 'DAU palkintokalenterin myötä', source: 'illustrative' },
            { value: '+42%', label: 'Sosiaalinen sitoutuminen kiltasotien ja kausien myötä', source: 'illustrative' },
            { value: '2,1×', label: 'Sessioiden tiheys, kun mukana on sosiaalista kilpailua', source: 'illustrative' },
            { value: '12%', label: 'Uudelleen\u00ADaktivointi\u00ADkampanjoiden palautusaste', source: 'illustrative' },
            { value: '+23%', label: 'Jakamisaste virstanpylväs\u00ADkorttien myötä', source: 'illustrative' },
            { value: '67%', label: 'Pelin jättäneistä palaa suurten tapahtumien aikana', source: 'illustrative' },
          ],
        },
      ],
    },
    {
      key: 'development',
      title: 'Kehitysvaiheet & aikataulu',
      icon: 'schedule',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Globaaliin julkaisuun johtaa viisi vaihetta, yhteensä 48 viikkoa. Live-operointi jatkuu julkaisun jälkeen.',
          ],
        },
        {
          type: 'steps',
          items: [
            {
              title: 'Konsepti ja esituotanto',
              meta: '8 viikkoa',
              points: [
                'Pelin ydinkonseptin määrittely',
                'Kilpailukentän analyysi',
                'Teknisen toteutettavuuden selvitys',
                'Taidetyylin kartoitus ja tunnelmataulut',
                'GDD:n (Game Design Document) ensimmäinen versio',
              ],
            },
            {
              title: 'Prototypointi',
              meta: '6 viikkoa',
              points: [
                'Ydinsilmukan toteutus',
                'Ohjaustavan validointi',
                'Pelaajalle annettava palaute (haptiikka, ääni)',
                'Vertical slice -versio',
                'Varhaiset pelitestaukset',
              ],
            },
            {
              title: 'Tuotanto',
              meta: '20 viikkoa',
              points: [
                'Ominaisuuksien kehitys sprinteissä',
                'Assettien tuotantoputki ja grafiikan tuotanto',
                'Äänisuunnittelu ja musiikin integrointi',
                'Taustajärjestelmät ja analytiikka-SDK',
                'Laadunvarmistus mukaan vaiheittain',
              ],
            },
            {
              title: 'Viimeistely ja testaus',
              meta: '8 viikkoa',
              points: [
                'Suorituskyvyn optimointikierrokset',
                'Saavutettavuusvaatimusten auditointi',
                'Suljettu betatestausohjelma',
                'Kaatumisten ja ANR-tilanteiden vähentäminen',
                'Lokalisointi 12 kielelle',
              ],
            },
            {
              title: 'Soft launch',
              meta: '6 viikkoa',
              points: [
                'Maantieteellisesti rajattu julkaisu (3 markkinaa)',
                'KPI-vertailuarvot (D1/D7/D30)',
                'Pelitalouden tasapainotus',
                'Palvelinten kuormitus- ja skaalautuvuustestit',
                'Mainosmediaation kalibrointi',
              ],
            },
            {
              title: 'Globaali julkaisu ja live-operointi',
              meta: 'Jatkuva',
              points: [
                'Samanaikainen julkaisu maailmanlaajuisesti',
                'Kausipassi ja tapahtumakalenteri',
                'Yhteisön palaute osaksi kehitystä',
                'Kuukausittaiset sisältöpäivitykset',
                'Monetisaation A/B-testaus',
              ],
            },
          ],
        },
      ],
    },
    {
      key: 'marketing-and-launch',
      title: 'Markkinointi\u00ADstrategia, julkaisu ja yhteisö',
      icon: 'campaign',
      blocks: [
        {
          type: 'quote',
          text: '”Reilu taitopohjainen RPG, joka kunnioittaa pelaajan aikaa ja lompakkoa.”',
          cite: 'Asemointi ja brändäys',
        },
        {
          type: 'prose',
          paragraphs: [
            'Brändi-identiteetti yhdistää elokuvallisen visuaalisuuden saavutettavaan pelattavuuteen — houkutellen sekä Victorin kilpailullista intoa että Vivianin esteettistä herkkyyttä.',
          ],
        },
        {
          type: 'chips',
          items: [
            { icon: 'campaign', label: 'Ääni: Rohkea, reilu, yhteisöllinen' },
            { icon: 'palette', label: 'Visuaalinen identiteetti: Elokuvallinen mutta leikkisä' },
            { icon: 'verified', label: 'Arvolupaus: Ei pay-to-win, kaikki ovat tervetulleita' },
          ],
        },
        {
          type: 'matrix',
          caption: 'Hankintakanavat ja tavoitteet',
          columns: ['Kanava', 'Lähestymistapa', 'Tavoite'],
          rows: [
            {
              header: 'Vaikuttaja\u00ADkumppanuudet',
              cells: [
                'Mikrovaikuttajat (10\u00A0000–100\u00A0000 seuraajaa) tuovat aitoutta, makrovaikuttajat julkaisuun. Pääosassa pelattavuus, eivät mainokset.',
                'CPI: 1,20 $',
              ],
            },
            {
              header: 'Sovelluskauppa\u00ADoptimointi',
              cells: [
                'Avainsanoilla optimoidut kauppasivut, A/B-testatut kuvakaappaukset ja esittelyvideot. Konversioasteen optimointi.',
                'CVR: 35%',
              ],
            },
            {
              header: 'Tulos\u00ADmarkkinointi',
              cells: [
                'UA-kampanjat Metassa, TikTokissa ja Unity Adsissa. Samankaltaiset kohderyhmät soft launch -datan pohjalta.',
                'ROAS: 140% D30',
              ],
            },
            {
              header: 'Yhteisö ja Discord',
              cells: [
                'Discord-palvelin ennen julkaisua, pääsy betaan ja sisällönluojaohjelma. Yhteisö rakennetaan ennen julkaisua.',
                '50\u00A0000 ennakkorekisteröintiä',
              ],
            },
            {
              header: 'Ristiin\u00ADmarkkinointi',
              cells: [
                'Strategiset kumppanuudet toisiaan täydentävien pelistudioiden kanssa. Yhteiset yleisöt, yhteinen kasvu.',
                '15% orgaaninen kasvu',
              ],
            },
            {
              header: 'Sisältö\u00ADmarkkinointi',
              cells: [
                'Kehittäjäpäiväkirjoja, kulissien takaista sisältöä ja taide-esittelyjä. Tunneside syntyy ennen julkaisua.',
                '500\u00A0000 näyttökertaa/kk',
              ],
            },
          ],
        },
        { type: 'heading', text: 'Julkaisuaikataulu' },
        {
          type: 'steps',
          items: [
            {
              title: 'Tease & hype',
              meta: 'T-12 viikkoa',
              points: ['Elokuvallinen teaser-traileri', 'Sosiaalisen median kanavien avaus', 'Lehdistöpaketin jakelu'],
            },
            {
              title: 'Yhteisön rakentaminen',
              meta: 'T-8 viikkoa',
              points: ['Discord-palvelimen avaus', 'Betakäyttö sisällönluojille', 'Kehittäjäpäiväkirjojen aloitus'],
            },
            {
              title: 'UA-ramppi',
              meta: 'T-4 viikkoa',
              points: ['Tulosmarkkinointikampanjat', 'Pelikuvan paljastukset vaikuttajien kanavilla', 'Ennakkorekisteröinnin vauhditus'],
            },
            {
              title: 'Globaali julkaisu',
              meta: 'Julkaisupäivä',
              points: ['Näkyvyyden hakeminen App Storen nostoihin', 'Julkaisutapahtuman suora lähetys', '24 tunnin yhteisösota'],
            },
          ],
        },
        { type: 'heading', text: 'Yhteisö' },
        {
          type: 'features',
          columns: 3,
          items: [
            {
              icon: 'forum',
              title: 'Discord-yhteisö',
              meta: 'Tavoite: yli 50\u00A0000 jäsentä',
              text: 'Moderoidut kanavat, AMA-sessiot kehittäjien kanssa, pelaajapalautejärjestelmä',
            },
            {
              icon: 'videocam',
              title: 'Sisällönluojaohjelma',
              meta: 'Tavoite: 200 sisällönluojaa julkaisussa',
              text: 'Porrastettu kumppanuusohjelma yksinomaisella pääsyllä, tulonjako ja markkinointituki',
            },
            {
              icon: 'how_to_vote',
              title: 'Pelaajan ääni -ohjelma',
              meta: 'Tavoite: 82% tyytyväisyys',
              text: 'Kuukausittaiset kyselyt, ominaisuusäänestykset ja beeta-testiryhmä — pelaajat ohjaavat tuotetta',
            },
          ],
        },
      ],
    },
    {
      key: 'data-and-takeaways',
      title: 'Dataohjattu päätöksenteko ja keskeiset opit',
      icon: 'insights',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Silta yleisötutkimuksen, tuotesuunnittelun ja markkinoinnin toteutuksen välillä — jokainen piirre ja kampanja on jäljitettävissä persoonatietoihin.',
          ],
        },
        { type: 'heading', text: 'Kuinka data ohjaa jokaista päätöstä' },
        {
          type: 'layers',
          items: [
            {
              title: 'Tutkimus → Suunnittelu',
              text: 'Havainto pelaajista ja suunnitteluratkaisu, johon se johti.',
              nodes: [
                'Pelaajat haluavat etenemistä → Monikerroksinen loot-järjestelmä',
                'Aggressiivinen peli poistetaan → Eettinen monetisaatio',
                'Pidempi sessio sosiaalisella → Kiltajärjestelmä päivästä 1',
              ],
            },
            {
              title: 'Suunnittelu → Markkinointi',
              text: 'Pelin osa ja tapa, jolla sitä markkinoidaan.',
              nodes: [
                'Taitopohjainen PvP → Esports-markkinointi',
                'Kaunis taide → Visuaalinen somesisältö',
                'Reilu F2P → ”Ei P2W” -positiointi',
              ],
            },
            {
              title: 'Markkinointi → Kasvu',
              text: 'Kanava tai kampanja ja kasvu, jota sillä haetaan.',
              nodes: [
                'Discord-yhteisö → Orgaaninen WoM-kasvu',
                'Vaikuttajakampanjat → Edullinen CPI',
                'Kausitapahtumat → Menetettyjen pelaajien palautus',
              ],
            },
          ],
        },
        { type: 'heading', text: 'Keskeiset opit' },
        {
          type: 'list',
          items: [
            '**Käyttäjälähtöinen.** Jokainen mekaniikka, ominaisuus ja markkinointikanava on jäljitettävissä tunnistettuun käyttäjätarpeeseen.',
            '**Dataohjattu.** Kvantitatiiviset mittarit ohjaavat priorisointia, ja näyttö tulee persoonatiedoista ja vertailuarvoista.',
            '**Strateginen linjaus.** Suunnittelu, kehitys ja markkinointi toimivat ==yhtenäisenä järjestelmänä — ei erillisinä toimintoina.==',
          ],
        },
      ],
    },
  ],
};

export default study;
