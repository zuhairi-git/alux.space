import type { CaseStudy } from '../../schema';

const study: CaseStudy = {
  title: '==Työnhakusovellus==',
  subtitle: 'Työnhakusovellus tehokkaaseen työpaikan etsintään',
  roles: ['Tuotesuunnittelija', 'Frontend-kehittäjä', 'Tekoälyintegraatio', 'Prototypointi'],
  facts: [
    { icon: 'category', label: 'Projektityyppi', value: 'Mobiilialusta, tekoälypohjainen uravalmentaja' },
    { icon: 'schedule', label: 'Aikataulu', value: '8 viikkoa' },
    { icon: 'build', label: 'Työkalut', value: 'Next.js, Figma, FigJam' },
    { icon: 'groups', label: 'Roolit', value: 'Tuotesuunnittelija, Frontend-kehittäjä, Tekoälyintegraatio, Prototypointi' },
  ],
  actions: {
    prototype: 'Katso interaktiiviset prototyypit',
    designSystem: 'Tarkastele suunnittelu\u00ADjärjestelmää',
  },
  chapters: [
    {
      key: 'objectives',
      title: 'Tavoitteet',
      icon: 'target',
      blocks: [
        {
          type: 'prose',
          lead: true,
          paragraphs: [
            'Monialustainen mobiilisovellus, joka on suunniteltu tehostamaan paikallisten ja osa-aikaisten töiden sekä viikonlopputöiden hakua. Sovelluksessa on älykäs AI Copilot ja omat teemat iOS:lle ja Androidille, jotta ==luotettavat keikkatyöt löytyvät nopeammin ja älykkäämmin.==',
            'Toimivan prototyypin nimi on **Stride**, ja sen AI Copilotin nimi on Coach.',
          ],
        },
        {
          type: 'list',
          items: [
            'Tarjoa AI Copilot haastatteluihin valmistautumiseen ja ansioluettelon räätälöintiin',
            'Toteuta saumaton paikallisten osa-aika- ja viikonlopputöiden haku',
            'Mahdollista mukaansatempaava vuorovaikutus dynaamisilla koontinäkymillä ja ilmoituksilla',
            'Varmista viimeistelty ja natiivin tuntuinen kokemus niin iOS- kuin Android-laitteilla',
            'Ylläpidä saavutettavuutta älykkäillä pikatoiminnoilla',
          ],
        },
      ],
    },
    {
      key: 'process',
      title: 'Suunnitteluprosessi',
      icon: 'route',
      blocks: [
        { type: 'prose', paragraphs: ['Suunnitteluprosessi noudattaa **Double Diamond** -mallia ja sen neljää vaihetta.'] },
        {
          type: 'steps',
          items: [
            { title: 'Löydä', text: 'Tutkimukset ja haastattelut käyttäjien kipupisteiden ymmärtämiseksi' },
            { title: 'Määrittele', text: 'Analysoi oivalluksia selkeiden suunnitteluongelmien määrittämiseksi' },
            { title: 'Kehitä', text: 'Ideoi ratkaisuja ja testaa prototyyppejä' },
            { title: 'Toimita', text: 'Viimeistele ratkaisu iteratiivisen testauksen ja palautteen avulla' },
          ],
        },
      ],
    },
    {
      key: 'discover',
      title: 'Löytämisvaihe',
      icon: 'travel_explore',
      blocks: [
        {
          type: 'quote',
          text: 'Miten käyttäjät voivat nopeasti löytää luotettavia paikallisia työpaikkoja, joko tilapäisiä tai pysyviä?',
          cite: 'Haaste',
        },
        {
          type: 'prose',
          paragraphs: [
            '**Löydökset.** Nousevat elinkustannukset ajavat ihmisiä etsimään lisätuloja – viikonlopputyöt ovat joustavin vaihtoehto. Luotettava työnhakusovellus auttaa käyttäjiä esittelemään saatavuutensa ja taitonsa tehokkaasti.',
            '**Alustava tutkimus.** Työnhakualustojen käytettävyys ja luotettavuus vaihtelevat. Yksi ratkaisu on ottaa käyttöön työsopimus, joka tehdään, kun tekijä ja työ ovat löytäneet toisensa. Se lisää luotettavuutta ja käyttäjien luottamusta.',
          ],
        },
        {
          type: 'note',
          label: 'Hypoteesi',
          text: 'Paikallisiin töihin keskittyvä, helppokäyttöinen työnhakusovellus ja personoidut profiilit voivat palvella työnhakijoita paremmin kuin globaalit alustat.',
        },
        { type: 'heading', text: 'Primaaritutkimus' },
        {
          type: 'features',
          columns: 3,
          items: [
            {
              icon: 'target',
              title: 'Tavoitteet',
              points: [
                'Selvitä, miten hyvin sovelluksia tunnetaan ja kuinka paljon niitä käytetään',
                'Tunnista käyttäjien kipupisteet',
                'Kerää käyttökokemuksen parannusehdotuksia',
              ],
            },
            {
              icon: 'science',
              title: 'Menetelmät',
              points: [
                'Haastattelut (puolistrukturoidut)',
                'Kyselyt (erityyppisiä kysymyksiä)',
                'Sovelluksen käytön seuranta',
                'Temaattinen ja kvantitatiivinen data-analyysi',
              ],
            },
            {
              icon: 'shield',
              title: 'Eettiset periaatteet',
              points: ['Tietoinen suostumus', 'Anonymiteetti', 'Vapaaehtoinen osallistuminen'],
            },
          ],
        },
      ],
    },
    {
      key: 'define',
      title: 'Määrittelyvaihe',
      icon: 'groups',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Kolme persoonaa rajaa suunnitteluongelman: yksi tekee töitä silloin tällöin, toinen viikonloppuisin ja kolmas elättää itsensä keikoilla.',
          ],
        },
        { type: 'heading', text: 'Käyttäjäpersoonat' },
        {
          type: 'personas',
          labels: { traits: 'Piirteet', needs: 'Tarpeet', painPoints: 'Kipupisteet' },
          items: [
            {
              name: 'Allen, 20',
              role: 'Opiskelija · Satunnainen käyttäjä',
              photo: '/images/portfolio/profile-img/allen-student.jpg',
              traits: ['Satunnainen', 'Joustava'],
              needs: ['Nopeasti rahaa', 'Luotettavat työvuorot'],
              painPoints: ['Paine sitoutua', 'Epäselvät aikataulut'],
            },
            {
              name: 'James, 23',
              role: 'Yliopisto-opiskelija · Viikonlopputyöntekijä',
              photo: '/images/portfolio/profile-img/james-uni.jpg',
              traits: ['Johdonmukainen', 'Säännöllinen'],
              needs: ['2–3 vuoroa viikossa', 'Tutut työpaikat'],
              painPoints: ['Kilpailevat vuorot', 'Opiskelun ja työn tasapaino'],
            },
            {
              name: 'Eeva, 40',
              role: 'Säännöllinen käyttäjä · Kokenut keikkailija',
              photo: '/images/portfolio/profile-img/eva-pro.jpg',
              traits: ['Luotettava', 'Suunnitelmallinen'],
              needs: ['Säännölliset tulot', 'Joustavat työtehtävät'],
              painPoints: ['Palkan viivästyminen', 'Hankala vuorojen varaaminen'],
            },
          ],
        },
        { type: 'heading', text: 'MVP' },
        {
          type: 'prose',
          paragraphs: [
            'MVP tukee nopeaa ideointia ja kehitystä tuotteen varhaisessa vaiheessa – ihanteellinen itsenäisille suunnittelijoille ja startupeille.',
          ],
        },
      ],
    },
    {
      key: 'ai-capabilities',
      title: 'Tekoäly\u00ADominaisuudet',
      icon: 'auto_awesome',
      blocks: [
        { type: 'prose', paragraphs: ['Tekoäly auttaa sovelluksessa kolmessa kohdassa: ansioluettelossa, työpaikan valinnassa ja haastattelussa.'] },
        {
          type: 'features',
          columns: 3,
          items: [
            {
              icon: 'edit_document',
              title: 'Ansioluettelon räätälöinti',
              text: 'Optimoi ansioluettelosi välittömästi tiettyä työpaikkailmoitusta varten.',
            },
            {
              icon: 'work',
              title: 'Älykäs yhteensovitus',
              text: 'Työpaikkaehdotukset sopivuusprosentin mukaisessa järjestyksessä, omien taitojesi ja saatavuutesi perusteella.',
            },
            {
              icon: 'psychology',
              title: 'Haastatteluvalmennus',
              text: 'Keskustele tekoälyvalmentajan kanssa ja valmistaudu tuleviin haastatteluihin.',
            },
          ],
        },
        { type: 'heading', text: 'Näin sopivuusprosentti lasketaan' },
        {
          type: 'prose',
          paragraphs: [
            'Jokaisella Striden työpaikalla on sopivuusprosentti, joka lasketaan käyttäjän ansioluettelosta ja saatavuudesta. Kun lisäät taidon tai vapautat yhden illan, muuttuvat kaikkien niiden töiden prosentit, joihin se vaikuttaa.',
            'Kun avaat työpaikan, prosentti perustellaan: jokaisella neljästä tekijästä on oma lukunsa ja lause, joka kertoo syyn.',
          ],
        },
        {
          type: 'shares',
          label: 'Mistä sopivuusprosentti koostuu',
          source: 'illustrative',
          items: [
            { label: 'Taidot', value: 40, text: 'Kuinka moni työnantajan toivomista taidoista löytyy ansioluettelosta.' },
            { label: 'Vuorojen sopivuus', value: 30, text: 'Kuinka moni vuoroista osuu aikoihin, jolloin käyttäjä voi tehdä töitä.' },
            { label: 'Etäisyys', value: 15, text: 'Kuinka lähellä työ on. Asetettu prototyypissä valmiiksi jokaiselle esimerkkityölle.' },
            { label: 'Palkka', value: 15, text: 'Miten palkka vertautuu käyttäjän tavoitteeseen. Asetettu prototyypissä valmiiksi jokaiselle esimerkkityölle.' },
          ],
        },
        {
          type: 'note',
          label: 'Mikä lasketaan, mikä on valmista',
          text: 'Prototyyppi laskee sopivuusprosentin tällä kiinteällä säännöllä. Coachin vastaukset, hiottu esittelyteksti ja räätälöity saatekirje ovat valmiiksi laadittuja tekstejä: kielimallia ei kutsuta.',
        },
      ],
    },
    {
      key: 'prototypes',
      title: 'Interaktiiviset prototyypit',
      icon: 'smartphone',
      blocks: [
        {
          type: 'stage',
          intro:
            'Tutustu alustan interaktiivisiin prototyyppeihin — jokainen suunniteltu noudattamaan kohdealustan natiiveja suunnitteluohjeita.',
          labels: {
            'jobseeking-ios': 'iOS-prototyyppi',
            'jobseeking-android': 'Android-prototyyppi',
          },
          badges: {
            'jobseeking-ios': 'iOS 26 Liquid Glass',
            'jobseeking-android': 'Android 16 M3 Expressive',
          },
          notes: {
            'jobseeking-ios': [
              'Sopivuusprosentin perustelut: taidot, vuorojen sopivuus, etäisyys ja palkka',
              'Pikahakemus ja muokattava saatekirje, joka syntyy ansioluettelon pohjalta ja jonka Coach räätälöi',
              'Keskusteleva uravalmentaja ansioluettelon arviointiin ja haastatteluihin valmistautumiseen',
            ],
            'jobseeking-android': [
              'Material 3 Expressive -suodatinpainikkeet ja sävytetyt työpaikkakortit',
              'Ansioluettelon mukana elävä profiilin vahvuus ja viikon saatavuustaulukko',
              'Samat työpaikat, prosentit ja hakemukset kuin iOS:ssä, joten alustoja voi verrata keskenään',
            ],
          },
        },
      ],
    },
    {
      key: 'delivery',
      title: 'Kehitysvaihe ja toimitusvaihe',
      icon: 'rocket_launch',
      blocks: [
        {
          type: 'note',
          label: 'Päätavoite (epic)',
          text: 'Mahdollistaa ==nopeat tulomahdollisuudet== paikallisten keikkatöiden kautta',
        },
        {
          type: 'note',
          label: 'Käyttäjätestaus',
          text: 'Käyttäjätestaus oli käynnissä, kun tämä tapaustutkimus kirjoitettiin, joten testituloksia ei esitetä.',
        },
        { type: 'heading', text: 'Toimitusvaihe' },
        {
          type: 'list',
          items: [
            '**Korkean tarkkuuden prototyyppi:** Visuaalinen läpikäynti lopullisesta käyttöliittymästä, testattu käyttäjien tavoitteita vasten.',
            '**Suunnittelukatselmukset:** Strukturoidut palautesessiot käyttöliittymän laadun ja käytettävyyden arvioimiseksi. Kaikki palaute dokumentoidaan.',
            '**Laadunvarmistus:** Kattaa käytettävyyden, laiteyhteensopivuuden ja visuaalisen johdonmukaisuuden',
            '**Suunnitteludokumentaatio:** Viimeistellyt resurssit, suunnittelupäätökset ja luovutusmateriaalit – valmiina kehitysyhteistyöhön.',
          ],
        },
      ],
    },
  ],
};

export default study;
