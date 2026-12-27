import type { DeckContent } from './types';

const deck: DeckContent = {
  heading: 'Terveydenhuollon tuotepriorisointi: johdon esitys',
  seo: {
    title: 'Terveydenhuollon tuotepriorisointi: johdon esitys',
    description:
      'Kolmetoista diaa siitä, mitä terveydenhuollon SaaS-alustalle rakennetaan ensin ja miten QA:n ja teknologiajohtajan kiista julkaisusta ratkaistiin. Lue täällä tai vie tiedostoksi.',
  },
  name: 'Priorisointi ja konfliktinratkaisu',
  slides: [
    {
      key: 'title',
      kind: 'title',
      label: 'Tapaustutkimus tuoteomistajuudesta',
      title: '==Priorisointi== ja konfliktin\u00ADratkaisu',
      lead: 'Mitä terveydenhuollon SaaS-alustalle rakennetaan ensin, ja miten QA:n ja teknologiajohtajan kiista julkaisusta ratkaistiin.',
      author: 'Esittäjä: Ali Al-Zuhairi',
    },
    {
      key: 'agenda',
      kind: 'agenda',
      title: 'Sisältö',
      items: [
        {
          title: 'Kehitysjonon priorisointi',
          text: 'Mitä terveydenhuollon SaaS-alustalle rakennetaan ensin',
          slide: 'criteria',
        },
        {
          title: 'QA ja teknologiajohtaja eri mieltä',
          text: 'Yhteisymmärrys julkaisuvalmiudesta',
          slide: 'conflict',
        },
        {
          title: 'Seuraavan konfliktin välttäminen',
          text: 'Ongelmat esiin ennen julkaisupäätöstä',
          slide: 'prevention',
        },
        {
          title: 'Pohdinta',
          text: 'Mitä tämä toimintatapa osoittaa',
          slide: 'principles',
        },
      ],
    },
    {
      key: 'criteria',
      kind: 'criteria',
      part: 0,
      title: 'Potilasturvallisuus menee kehitysvauhdin ja liiketoiminnan paineen edelle.',
      lead: 'Alusta tukee sairaanhoitajia ja lääkäreitä digitaalisilla hoitopoluilla. Jokainen pyyntö punnittiin neljää prioriteettia vasten.',
      items: [
        { label: 'Potilas\u00ADturvallisuus', level: 'Kriittinen', weight: 3 },
        { label: 'Tiedon luotettavuus', level: 'Korkea', weight: 2 },
        { label: 'Käytettävyys', level: 'Korkea', weight: 2 },
        { label: 'Skaalautuvuus', level: 'Keskitaso', weight: 1 },
      ],
    },
    {
      key: 'ranking',
      kind: 'ranking',
      part: 0,
      title: 'Korjaa ensin epäonnistuva synkronointi. Kasvu voi odottaa.',
      affectsLabel: 'Vaikuttaa',
      items: [
        {
          title: 'Sisäinen virhe: API-synkronointi epäonnistuu 2\u00A0%:ssa tapaamisista',
          affects: 'Potilaiden hoito ja tapaamisten luotettavuus',
          why: 'Kadonnut tieto ja epäonnistunut synkronointi johtavat väliin jääneisiin tapaamisiin. Riski turvallisuudelle ja palvelutasosopimuksille on suuri. Korjaa heti juurisyineen, ennen uusia ominaisuuksia, valvonta ja palautus valmiina.',
          level: 'Korkein',
          tags: ['Virhe', 'Sprintti 1', 'Kriittinen'],
        },
        {
          title: 'Hoitajien palaute: hälytykset liian huomaamattomia',
          affects: 'Käyttökokemus ja työnkulun tehokkuus',
          why: 'Vaikuttaa kliiniseen tietoisuuteen. Pienet korjaukset, kuten ulkoasun tai prioriteetin muutos, parantavat turvallisuutta ja tyytyväisyyttä. Suunnittele pieni iteraatio tähän sprinttiin.',
          level: 'Korkea',
          tags: ['Käyttäjätarina', 'Sprintti 1'],
        },
        {
          title: 'Sairaaloiden uudet pyynnöt: HL7/FHIR-vienti',
          affects: 'Yhteentoimivuus ja tuleva kasvu',
          why: 'Strateginen myynnille ja integraatioille, mutta laajempi: tunnistautuminen, tietojen vastaavuudet ja testaus. Ota mukaan vain omalla kapasiteetilla. Muuten pilko selvitystehtäviksi.',
          level: 'Keskitaso',
          tags: ['Tehtävä', 'Sprintti 2'],
        },
        {
          title: 'Markkinoinnin toive: push-ilmoitusten analytiikka',
          affects: 'Liiketoimintatieto',
          why: 'Hyödyllinen kasvulle ja mittaamiselle, mutta ei turvallisuuden kannalta kriittinen. Lykkää, tai ota matalan prioriteetin työnä, jos kapasiteettia on.',
          level: 'Matala',
          tags: ['Käyttäjätarina', 'Sprintti 2'],
        },
      ],
      note: 'Luku 2\u00A0% on havainnollistava.',
    },
    {
      key: 'rejected',
      kind: 'rejected',
      part: 0,
      title: 'Yksi pyyntö hylättiin.',
      request: 'Automaattiset kiireelliset viestit potilaille lomake\u00ADvastausten perusteella',
      status: 'Hylätty',
      tags: ['Asiakkaan pyyntö', 'Käyttäjätarina'],
      verdict:
        'Pyyntö on turvallisuuskriittinen, ja sillä on oikeudellisia ja sääntelyyn liittyviä seurauksia. Riski on suuri, eikä automaattisille kiireellisille terveysviesteille ole riittäviä suojakeinoja.',
    },
    {
      key: 'reasons',
      kind: 'reasons',
      part: 0,
      title: 'Seitsemän syytä sanoa ei',
      items: [
        {
          title: 'Potilasturvallisuus',
          text: 'Ilman kliinistä arviota lomakevastauksesta lähtevä viesti voi antaa väärän tai ennenaikaisen hoito-ohjeen ja vahingoittaa potilasta.',
        },
        {
          title: 'Hoitovastuu',
          text: 'Alusta voi joutua vastuuseen viestistä, joka osoittautuu vääräksi tai johtaa huonoon lopputulokseen.',
        },
        {
          title: 'Sääntely',
          text: 'Kiireelliset terveysviestit edellyttävät yleensä HIPAA-vaatimusten täyttämistä, FDA:n hyväksyntää, jos ne katsotaan lääkinnällisen laitteen päätöksentueksi, ja hoitokäytäntöjen noudattamista.',
        },
        {
          title: 'Kliininen validointi',
          text: 'Lomakevastauksista voi puuttua tieto, jota kiireellinen päätös vaatii. Pätevän ammattilaisen on tulkittava ne.',
        },
        {
          title: 'Väärät ja puuttuvat hälytykset',
          text: 'Automatiikka voi ohittaa tärkeän vivahteen tai aiheuttaa turhaa hätää. Luottamus alustaan kärsisi.',
        },
        {
          title: 'Laajuuden paisuminen',
          text: 'Hoitopolkutyökalu alkaisi tehdä kliinisiä päätöksiä itse: sen rooli ja riskit olisivat toiset.',
        },
        {
          title: 'Liian vähän suojakeinoja',
          text: 'Ilman lääketieteellistä valvontaa, hyväksyntävaiheita ja varmistuksia riski on suurempi kuin hyöty.',
        },
      ],
      condition: {
        title: 'Ennen kuin sitä voi harkita',
        text: 'Sääntelyn arviointi, oikeudellinen arvio, kliininen validointi ja järjestelyt lääketieteelliseen valvontaan.',
      },
    },
    {
      key: 'conflict',
      kind: 'sides',
      part: 1,
      title: 'Julkaistaanko nyt vai odotetaanko?',
      sides: [
        {
          name: 'QA-tiimi',
          position: 'Lykätään julkaisua. Verifiointidokumentaatio on puutteellinen.',
          pressures: ['Vaatimustenmukaisuuden riski', 'Puutteet dokumentaatiossa'],
        },
        {
          name: 'Teknologiajohtaja (CTO)',
          position: 'Julkaistaan aikataulussa, jotta vauhti säilyy ja sitoumukset pitävät.',
          pressures: ['Aikataulupaine', 'Sidosryhmien odotukset'],
        },
      ],
      question: 'Miten tämä konflikti pitäisi ratkaista?',
    },
    {
      key: 'common-ground',
      kind: 'statement',
      part: 1,
      title: 'Vaatimusten\u00ADmukaisuudesta ja tuote\u00ADturvallisuudesta ei neuvotella.',
      text: 'Se oli yhteinen lähtökohta. Molemmat osapuolet tunnistivat myös, että ennakoitavat toimitukset ja kehityksen vauhti ovat tärkeitä.',
    },
    {
      key: 'steps',
      kind: 'steps',
      part: 1,
      title: 'Jäsennelty keskustelu neljässä vaiheessa',
      items: [
        {
          title: 'Tunnista molempien huolet',
          text: 'QA on sitoutunut laatuun. Teknologiajohtajalla on aikataulupaine. Molemmat haluavat tuottaa arvoa turvallisesti.',
        },
        {
          title: 'Lajittele virheet vakavuuden mukaan',
          points: [
            { term: 'Kriittinen', text: 'potilasturvallisuus tai tiedon eheys' },
            { term: 'Korkea', text: 'keskeinen toiminto on rikki' },
            { term: 'Keskitaso', text: 'merkittävä, mutta ei estä' },
            { term: 'Matala', text: 'kosmeettinen tai harvinainen' },
          ],
        },
        {
          title: 'Sopikaa julkaisun ehdoista',
          points: [
            { term: 'On korjattava', text: 'kaikki kriittiset virheet' },
            { term: 'Pitäisi korjata', text: 'keskeisten työnkulkujen vakavat virheet' },
            { term: 'Voi lykätä', text: 'keskitason ja matalat virheet, kirjattuina seuraavaan sprinttiin' },
          ],
        },
        {
          title: 'Varautukaa jäljelle jäävään riskiin',
          points: [
            { term: 'Valvonta', text: 'tunnetuille ongelmille' },
            { term: 'Palautus', text: 'jos ongelmia ilmenee' },
            { term: 'Viestintä', text: 'sidosryhmille' },
          ],
        },
      ],
    },
    {
      key: 'actions',
      kind: 'actions',
      part: 1,
      title: 'Sovittu: työ jatkuu, kun QA selvittää, mitä julkaisu vaatii.',
      lanes: [
        {
          owner: 'QA',
          text: 'Määrittää kriittisen vähimmäisdokumentaation, jota julkaisun vaatimustenmukaisuus edellyttää.',
        },
        {
          owner: 'Kehitys',
          text: 'Jatkuu rinnakkain, jotta alueet, joihin ei liity riskiä, eivät pysähdy.',
        },
      ],
      gate: {
        title: 'Lopullinen valmiustarkistus',
        text: 'Ennen julkaisua QA hyväksyy keskeiset verifioitavat kohdat.',
      },
      outcome:
        'Toimituskuri säilyy, ja laatu- ja sääntelyvaatimuksia noudatetaan. Tämä on yhteistyötä, ei kompromissi.',
    },
    {
      key: 'prevention',
      kind: 'meetings',
      part: 2,
      title: 'Kaksi tapaamista ennen julkaisupäätöstä.',
      items: [
        {
          title: 'Pienryhmän palaveri',
          who: 'QA, kehitys ja tuote',
          text: 'Ongelmat löytyvät ajoissa.',
          points: ['Tunnista riskit ja esteet', 'Tuo esiin puutteet dokumentaatiossa', 'Sopikaa teknisestä valmiudesta'],
        },
        {
          title: 'Linjaus johdon kanssa',
          who: 'Tiimi ja johto',
          text: 'Kaikki näkevät saman tiedon ennen päätöstä.',
          points: ['Yhteinen tilannekuva kaikille sidosryhmille', 'Tietoon perustuvat päätökset', 'Selkeät vastuut'],
        },
      ],
      decision: 'Virallinen julkaisupäätös',
      outcome:
        'Pieni ajankäyttö etukäteen estää pidemmät viiveet ja jännitteet myöhemmin. Se vähentää myös viime hetken painetta ja tunnepitoista väittelyä.',
    },
    {
      key: 'principles',
      kind: 'principles',
      part: 3,
      title: 'Priorisoi ==vaikutuksen, riskin ja arvon== mukaan.',
      lead: 'Pidä tiimi samalla linjalla jäsennellyillä perusteluilla ja avoimella viestinnällä.',
      items: [
        {
          title: 'Vaikutus ensin',
          text: 'Potilasturvallisuus ja tiedon luotettavuus tulevat ennen kaikkea muuta.',
        },
        {
          title: 'Riskit tiedossa',
          text: 'Sovita yhteen vauhti ja vaatimustenmukaisuus. RICE, MoSCoW, WSJF ja muut viitekehykset pitävät tunteet erossa priorisoinnista.',
        },
        {
          title: 'Yhteistyössä',
          text: 'Rakenna yhteisymmärrystä, älä nojaa auktoriteettiin. Selkeä ja rehellinen keskustelu luo luottamusta ja sovittaa odotukset yhteen.',
        },
      ],
    },
    {
      key: 'closing',
      kind: 'closing',
      part: 3,
      title: 'Kiitos',
      text: 'Tuoteomistaja sovittaa yhteen sidosryhmien tarpeet, tekniset rajoitteet ja liiketoiminnan arvon. Huomio pysyy käyttäjissä ja tiimin yhteistyössä.',
      invitation: 'Kysymyksiä ja keskustelua',
    },
  ],
};

export default deck;
