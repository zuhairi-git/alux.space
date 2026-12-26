import type { CaseStudy } from '../../schema';

const study: CaseStudy = {
  title: 'Tekoälypohjainen ==markkinatieto==',
  subtitle: 'Mobiililähtöisen yrityssovelluksen suunnittelu',
  roles: ['Mobiilin UX/UI-suunnittelu', 'Tuotepäällikkö ja suunnittelija'],
  facts: [
    { icon: 'devices', label: 'Projektityyppi', value: 'Mobiilin UX/UI-suunnittelu' },
    { icon: 'task_alt', label: 'Tilanne', value: 'Interaktiiviset prototyypit toimivat, natiivisovellukset ovat suunnitteilla' },
    { icon: 'memory', label: 'Tärkeimmät ominaisuudet', value: 'Keskusteleva tekoäly, reaaliaikaiset hälytykset, virtaavat vastaukset' },
    { icon: 'person', label: 'Roolini', value: 'Tuotepäällikkö ja suunnittelija' },
  ],
  actions: {
    prototype: 'Katso interaktiiviset prototyypit',
    designSystem: 'Tarkastele suunnittelu\u00ADjärjestelmää',
  },
  chapters: [
    {
      key: 'overview',
      title: 'Yleiskatsaus',
      blocks: [
        {
          type: 'prose',
          lead: true,
          paragraphs: [
            'Suunnittelemme markkinatutkimuksen tulevaisuutta: mobiilisovellusta, joka tarjoaa yrityskäyttäjille keskustelevan tekoälyhaun, ==lähteisiin perustuvia yhteenvetoja== ja personoitua tietoa.',
            'Ratkaisua voi kokeilla jo nyt kahdella interaktiivisella prototyypillä, joista toinen on tehty iOS:lle ja toinen Androidille. Niissä sovelluksen nimi on **Meridian**. Natiivisovellukset ovat vielä suunnitteilla.',
          ],
        },
        {
          type: 'compare',
          before: {
            label: 'Haaste',
            text: 'Yrityskäyttäjät tarvitsevat liikkeellä ollessaan nopeita, luotettavia ja käyttökelpoisia oivalluksia tiheästä taloudellisesta sisällöstä, kuten tulosjulkistuksista, viranomaisilmoituksista ja tutkimuksista, mutta perinteisillä sovelluksilla on vaikeuksia tarjota merkityksellisiä yhteenvetoja pienillä näytöillä.',
          },
          after: {
            label: 'Ratkaisumme',
            text: 'Mobiililähtöinen sovellus, joka yhdistää tekoälyavustajan tehon yritystiedon tarkkuuteen. Se tarjoaa lähteisiin perustuvia yhteenvetoja ja luonnollisen keskusteluhaun, joka rakentaa luottamusta ajan myötä.',
          },
        },
        { type: 'heading', text: 'Keskeiset tavoitteet' },
        {
          type: 'list',
          items: [
            'Suunnitella intuitiivinen keskusteleva tekoälyhaku',
            'Varmistaa ehdoton luottamus lähteisiin perustuvilla tuloksilla',
            'Tarjota personoituja, reaaliaikaisia tietosyötteitä',
            'Optimoida tiheän taloudellisen tiedon esittäminen mobiilissa',
            'Toteuttaa yritystason tietoturva ja vaatimustenmukaisuus',
          ],
        },
      ],
    },
    {
      key: 'rationale',
      title: 'Suunnittelun strategiset perusteet',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Tehtävänä oli muuttaa työpöydän tiheä taloustieto vaivattomaksi ja luottamusta herättäväksi mobiilikokemukseksi. Siitä seuraa kolme valintaa.',
          ],
        },
        {
          type: 'decisions',
          labels: { context: 'Ongelma', options: 'Vaihtoehdot', decision: 'Valinta', consequence: 'Tavoiteltu vaikutus' },
          items: [
            {
              title: 'Keskusteleva tekoäly vai perinteiset suodattimet',
              context: 'Monimutkaisissa valikoissa liikkuminen ja hakutulosten seulominen on hidasta pienellä näytöllä.',
              options: ['Perinteiset suodattimet', 'Keskusteleva tekoäly'],
              decision: 'Käyttäjät voivat yksinkertaisesti esittää kysymyksiä luonnollisella kielellä.',
              consequence: 'Lyhyempi aika kysymyksestä oivallukseen.',
            },
            {
              title: 'Tiukasti lähteisiin perustuvat vastaukset',
              context: 'Yrityskäyttäjät tarvitsevat luotettavaa tietoa, ja tekoäly voi hallusinoida.',
              options: ['Pelkkä tekoälyn tuottama teksti', 'Lähteisiin perustuvat vastaukset'],
              decision:
                'Luottamusmekanismit menevät pelkän tekoälyn tuottaman tekstin edelle. Jokainen vastaus sisältää viitteet ja lähteen esikatselun.',
              consequence: 'Käyttäjät voivat heti tarkistaa juuri oikean tulosjulkistuksen tai viranomaisilmoituksen.',
            },
            {
              title: 'Ennakoivat ”älykkäät tapahtumahälytykset”',
              context: 'Markkinoihin vaikuttavia tapahtumia sattuu myös silloin, kun käyttäjä on liikkeellä.',
              options: ['Pull-malli: käyttäjä etsii tiedon itse', 'Push-malli: tieto tulee käyttäjän luo'],
              decision:
                'Siirtyminen pull-mallista push-malliin käyttöjärjestelmän omia ominaisuuksia hyödyntäen. Tiivistetyt, käyttökelpoiset oivallukset tulevat lukitusnäytölle.',
              consequence: 'Tieto on perillä heti, kun markkinoihin vaikuttava tapahtuma sattuu.',
            },
          ],
        },
      ],
    },
    {
      key: 'prototypes',
      title: 'Interaktiiviset prototyypit',
      blocks: [
        {
          type: 'stage',
          intro:
            'Tutustu tekoälypohjaisen käyttöliittymän interaktiivisiin prototyyppeihin — kumpikin on suunniteltu noudattamaan kohdealustansa natiiveja suunnitteluohjeita. Näytöllä sovelluksen nimi on Meridian, ja sen käyttöliittymä on englanninkielinen.',
          labels: {
            'market-intelligence-ios': 'iOS-prototyyppi',
            'market-intelligence-android': 'Android-prototyyppi',
          },
          badges: {
            'market-intelligence-ios': 'iOS 26 Liquid Glass',
            'market-intelligence-android': 'Android 16 M3 Expressive',
          },
          notes: {
            'market-intelligence-ios': [
              'Alue- ja sparkline-kaaviot useilta aikaväleiltä, piste kerrallaan luettavissa; hinnat tasalevyisin numeroin',
              'Lähteisiin perustuva Copilot liittää vastaukseen viitteet 10-Q-raporttiin ja tulospuhelun litterointiin',
              'iOS 26 Liquid Glass: kelluva, kapselin muotoinen välilehtipalkki ja osakekohtaiset alapaneelit',
            ],
            'market-intelligence-android': [
              'Material 3 Expressive: suurikontrastiset sävypinnat, joilta talousluvut löytää nopeasti',
              'Pillerin muotoinen valinta alanavigoinnissa ja joustavasti liikkuvat alapaneelit',
              'Hintahälytyksen luonti: valitse osake, suunta ja raja-arvo',
            ],
          },
        },
        {
          type: 'matrix',
          caption: 'Keskeiset käyttäjäpolut',
          columns: ['Käyttäjäpolku', 'Näkymä', 'Mitä voit kokeilla'],
          rows: [
            {
              header: 'Tekoälyhaku ja keskustelukysely',
              cells: [
                'Copilot',
                'Kysy omin sanoin tai valitse ehdotettu kysymys. Jokainen vastaus näyttää lähteensä ja varmuusasteensa.',
              ],
            },
            {
              header: 'Tekoäly-yhteenvetokortti ja litteroinnit',
              cells: [
                'Home',
                'Aamukatsaus tiivistää päivän. Sen jatkokysymys avaa Copilotin, jonka lähteisiin kuuluu myös tulospuhelujen litterointeja.',
              ],
            },
            {
              header: 'Personoitu tietosyöte',
              cells: ['Home', 'Oma salkkusi, seurantalistasi ja päivän suurimmat liikkujat.'],
            },
            {
              header: 'Yhtiön syväluotaava kojelauta',
              cells: [
                'Mikä tahansa osake',
                'Kurssi viideltä aikaväliltä, tunnusluvut, analyytikoiden konsensus ja lyhyt tekoälyn huomio.',
              ],
            },
            {
              header: 'Hälytykset ja ilmoitusjärjestelmä',
              cells: ['Alerts', 'Markkinahälytykset kiireellisyysmerkintöineen ja itse asetetut hintahälytykset.'],
            },
          ],
          note: 'Prototyypit käyttävät esimerkkidataa. Copilot valitsee vastauksensa valmiista joukosta, joten mitään ei tuoteta reaaliajassa eikä haeta markkinoilta.',
        },
      ],
    },
    {
      key: 'functionality',
      title: 'Sovelluksen ydintoiminnot',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Työkaluvalikoima, joka on suunniteltu tuomaan käyttökelpoinen tieto sormenpäidesi ulottuville, milloin ja missä tahansa. Näin tuotteen on tarkoitus toimia. Toteutussuunnitelma kertoo, mitä siitä voi kokeilla jo nyt.',
          ],
        },
        {
          type: 'features',
          items: [
            {
              icon: 'forum',
              title: 'Keskusteleva tekoälyhaku',
              text: 'Esitä monimutkaisia markkinakysymyksiä luonnollisella kielellä ja saat yksityiskohtaisia, lähteisiin perustuvia vastauksia.',
            },
            {
              icon: 'insights',
              title: 'Reaaliaikainen sentimenttianalyysi',
              text: 'Seuraa markkinoiden sentimenttiä. Tekoäly analysoi uutisia, tulosjulkistuksia ja talousraportteja sitä mukaa kuin niitä ilmestyy.',
            },
            {
              icon: 'notifications_active',
              title: 'Älykkäät tapahtumahälytykset',
              text: 'Aseta omia ehtoja salkkuusi liittyville tapahtumille ja vastaanota push-ilmoitus heti, kun tapahtuma sattuu.',
            },
            {
              icon: 'headphones',
              title: 'Automaattiset katsaukset',
              text: 'Aloita päiväsi yhteenvedoilla, jotka kattavat seurantalistoillesi räätälöidyt vaikuttavimmat tapahtumat. Ne saa lyhyinä teksteinä tai tekoälyn luomana äänenä, jota voi kuunnella työmatkalla kädet vapaina.',
            },
          ],
        },
        {
          type: 'shares',
          label: 'Esimerkki sentimenttilukemasta',
          source: 'illustrative',
          items: [
            { label: 'Positiivinen', value: 72 },
            { label: 'Neutraali', value: 18 },
            { label: 'Negatiivinen', value: 10 },
          ],
        },
      ],
    },
    {
      key: 'platforms',
      title: 'UX ja alustamallit',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Sama tuote noudattaa kahden alustan käytäntöjä. iOS-versio on suunniteltu iOS 26:n Human Interface Guidelines -ohjeiden mukaan ja Android-versio Android 16:n Material You -ohjeiden mukaan.',
          ],
        },
        {
          type: 'matrix',
          caption: 'Kaksi alustaa rinnakkain',
          columns: ['Malli', 'iOS 26:n parhaat käytännöt', 'Android 16:n ominaisuudet'],
          rows: [
            { header: 'Asettelu', cells: ['Suuret otsikot', 'Reunasta reunaan ulottuvat ja taittuvien laitteiden asettelut'] },
            {
              header: 'Navigointi',
              cells: ['Natiivi välilehtipalkki ja kontekstitietoiset työkalurivit', 'Pillerinavigointi ja ennakoiva takaisin-navigointi'],
            },
            { header: 'Alapaneelit', cells: ['Natiivit alapaneelit', 'Modaaliset alapaneelit'] },
            {
              header: 'Värit ja pinnat',
              cells: ['Lasiset efektit ja järjestelmävärit', 'Materialin dynaaminen väri ja pyöristetyt pinnat'],
            },
            { header: 'Teksti ja kuvakkeet', cells: ['Dynamic Type -tuki', 'Material Symbols'] },
            { header: 'Tuntuma', cells: ['Edistynyt haptiikka', 'Joustavasti liikkuvat alapaneelit'] },
            { header: 'Hälytykset', cells: ['Live Activities', 'Ilmoituskanavat'] },
          ],
          note: 'Haptiikka, dynaaminen väri, taittuvien laitteiden asettelut, ennakoiva takaisin-navigointi, Material Symbols, Live Activities ja ilmoituskanavat kuuluvat suunnitteilla oleviin natiivisovelluksiin. Prototyypit toimivat selaimessa, eivätkä ne näytä näitä.',
        },
      ],
    },
    {
      key: 'trust',
      title: 'Suunnittelu\u00ADjärjestelmä ja luottamus',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Sovellukset on tarkoitus rakentaa alustojen omilla kehyksillä, iOS SwiftUI:lla ja Android Jetpack Composella. Näin tyyliä voi muokata nopeasti ja laajasti, vaikka ydinkomponenttien arkkitehtuuri ja design tokenit ovat yhteiset. Nykyiset prototyypit on tehty verkkoon Reactilla ja Tailwind CSS:llä.',
          ],
        },
        {
          type: 'layers',
          items: [
            {
              title: 'Tekoälyn vuorovaikutusmallit',
              text: 'Mitä käyttäjä näkee vastauksessa',
              nodes: [
                'Virtaavat vastaukset',
                'Viitteet tekstissä',
                'Varmuusindikaattorit',
                'Selkeät rajat tekoälyn ja alkuperäisen lähdetekstin välillä',
              ],
            },
            {
              title: 'Luottamusmekanismit',
              text: 'Tekoälyn hallusinaatioiden lieventämiseksi',
              nodes: ['Pakollinen viitekerros', 'Lähteen esikatselupaneelit', 'Aikaleimat', 'Avattava päättely'],
            },
            {
              title: 'Yhteinen ydin',
              text: 'Sama molemmilla alustoilla',
              nodes: ['Ydinkomponenttien arkkitehtuuri', 'Design tokenit'],
            },
            {
              title: 'Natiivit kehykset',
              text: 'Nopeasti ja laajasti muokattava tyyli',
              nodes: ['iOS: SwiftUI', 'Android: Jetpack Compose'],
            },
          ],
        },
        { type: 'heading', text: 'Viivestrategia' },
        {
          type: 'prose',
          paragraphs: [
            'Tekoälyn odotusaikoihin vastataan virtaavalla renderöinnillä, vaiheittain täyttyvällä skeleton-näkymällä ja selkeillä tilaindikaattoreilla. Kun virtaava renderöinti yhdistyy alustan omiin komponentteihin, vastausten syntymisen on tarkoitus tuntua nopealta ja laadukkaalta sekä iOS:ssä että Androidissa.',
            'Kun Copilot vastaa prototyypeissä, näytölle tulee kolme asiaa:',
          ],
        },
        {
          type: 'steps',
          items: [
            {
              title: 'Tilarivi',
              text: 'Se pysyy vastauksen yläpuolella niin kauan kuin vastausta kirjoitetaan ja kertoo, kuinka montaa asiakirjaa luetaan.',
            },
            {
              title: 'Virtaava teksti',
              text: 'Vastaus ilmestyy näkyviin sitä mukaa kuin se kirjoittuu, ja sen voi keskeyttää milloin tahansa.',
            },
            {
              title: 'Lähteet',
              text: 'Valmiin vastauksen alla näkyvät varmuusaste, luettujen asiakirjojen määrä ja jokaisesta lähteestä lyhyt katkelma.',
            },
          ],
        },
      ],
    },
    {
      key: 'plan',
      title: 'Toteutus\u00ADsuunnitelma',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Tällä hetkellä toimii kaksi interaktiivista prototyyppiä, toinen iOS 26:lle ja toinen Android 16:lle. Natiivisovellukset, reaaliaikainen markkinadata ja vastaukset kirjoittava tekoäly ovat suunnitteilla.',
          ],
        },
        {
          type: 'matrix',
          caption: 'Mikä toimii, mikä on suunnitteilla',
          columns: ['Osa-alue', 'Prototyypeissä', 'Suunnitteilla'],
          rows: [
            {
              header: 'Haku',
              cells: [
                'Copilot vastaa valmiiksi kirjoitetuilla vastauksilla',
                'Keskusteleva tekoälyhaku tulosjulkistuksista, viranomaisilmoituksista ja tutkimuksista',
              ],
            },
            {
              header: 'Lähteet',
              cells: [
                'Lähteet vastauksen alla: lyhyt katkelma ja varmuusaste',
                'Viitteet tekstissä, lähteen esikatselupaneelit ja avattava päättely',
              ],
            },
            {
              header: 'Hälytykset',
              cells: [
                'Markkinahälytykset kiireellisyysmerkintöineen ja hintahälytykset raja-arvolla',
                'Älykkäät tapahtumahälytykset lukitusnäytölle',
              ],
            },
            {
              header: 'Katsaukset',
              cells: ['Kirjoitettu aamukatsaus', 'Personoidut päivittäiset katsaukset tekstinä tai tekoälyn luomana äänenä'],
            },
            {
              header: 'Sentimentti',
              cells: ['Esimerkkilukuja', 'Uutisten, tulosjulkistusten ja talousraporttien reaaliaikainen analyysi'],
            },
            {
              header: 'Alustat',
              cells: [
                'Selaimessa toimivat versiot: iOS 26 ja Android 16',
                'Natiivisovellukset SwiftUI:lla ja Jetpack Composella',
              ],
            },
            {
              header: 'Tietoturva',
              cells: ['Ei kuulu prototyyppeihin', 'Yritystason tietoturva ja vaatimustenmukaisuus'],
            },
          ],
        },
        { type: 'heading', text: 'Menestyksen mittarit' },
        {
          type: 'prose',
          paragraphs: ['Luvut ovat ==julkaisusuunnitelman tavoitteita, eivät tuloksia.== Yhtäkään niistä ei ole mitattu.'],
        },
        {
          type: 'metrics',
          items: [
            { value: '78\u00A0%', label: 'Tavoite: ensimmäisen kyselyn tekevät käyttäjät', source: 'estimated' },
            { value: '92\u00A0%', label: 'Tavoite: viitteiden klikkausprosentti', source: 'estimated' },
            { value: '65\u00A0%', label: 'Tavoite: päivittäiset kyselyt ja hälytysten käyttö', source: 'estimated' },
            { value: '85\u00A0%', label: 'Tavoite: viikoittaiset aktiiviset käyttäjät', source: 'estimated' },
          ],
        },
      ],
    },
  ],
};

export default study;
