import type { CaseStudy } from '../../schema';

const study: CaseStudy = {
  title: 'Intelligence ==by Design==',
  subtitle: 'Tekoälyintegraation vaikutus ja luottamus tuotantokäytössä olevassa analytiikka-alustassa.',
  roles: ['Yritysten tekoäly', 'UX-tutkimus'],
  facts: [
    { icon: 'insights', label: 'Ympäristö', value: 'Yritysanalytiikan SaaS-palvelu' },
    { icon: 'groups', label: 'Rooli', value: 'Tuoteomistaja ja pääsuunnittelija' },
    { icon: 'schedule', label: 'Raportointiaika', value: '−40\u00A0% · havainnollistava' },
    { icon: 'trending_up', label: 'SUS-käytettävyys', value: '67 → 81 (+14 pistettä) · havainnollistava' },
  ],
  actions: {
    prototype: 'Kokeile vertailua',
  },
  chapters: [
    {
      key: 'problem',
      title: 'Strateginen haaste: ei päälleliimattua tekoälyä',
      icon: 'lightbulb',
      blocks: [
        {
          type: 'prose',
          lead: true,
          paragraphs: [
            'Monet tekoälyominaisuudet jäävät irrallisiksi kokeiluiksi: koristeellisiksi chat-painikkeiksi, ==joita kokeillaan kerran ja jotka sitten unohdetaan.==',
            'Webropolilla tavoitteena oli upottaa älykkyys suoraan kyselysuunnittelun, avoimen palautteen luokittelun ja johdon raportoinnin kriittisimpiin vaiheisiin.',
          ],
        },
      ],
    },
    {
      key: 'manual-workflow',
      title: 'Aiempi manuaalinen työnkulku',
      icon: 'history',
      blocks: [
        {
          type: 'prose',
          paragraphs: ['Aiemmin raportti syntyi kolmessa käsin tehtävässä vaiheessa, ja jokaisella vaiheella oli oma pullonkaulansa.'],
        },
        {
          type: 'steps',
          items: [
            { title: 'Kysymysten laatiminen käsin', text: 'Suuri vinouman riski ja toistuva vastausasteikkojen määrittely' },
            { title: 'CSV-vienti ja yli 600 avoimen vastauksen luokittelu', text: 'Käsin tehtävä koodaus taulukkolaskennassa hidasti työtä' },
            { title: 'Yhteenvedon kirjoittaminen dioille', text: 'Kaavioiden kopiointia ja liittämistä ilman yhtenäistä tarinaa' },
          ],
        },
      ],
    },
    {
      key: 'embedded-workflow',
      title: 'Työnkulku, johon tekoäly on upotettu',
      icon: 'auto_awesome',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Kolme vaihetta säilyy, mutta tekoäly on nyt osa jokaista niistä. Sen ehdotukset voi tarkistaa tai muuttaa saman tien: johdattelevat muotoilut merkitään kirjoittamisen lomassa, teemoista pääsee takaisin alkuperäisiin vastauksiin ja tiivistelmää voi muokata.',
          ],
        },
        {
          type: 'features',
          columns: 3,
          items: [
            {
              icon: 'edit',
              title: 'Kyselyn rakentaminen tavoitteen pohjalta',
              text: 'Tekoäly huomauttaa johdattelevista muotoiluista ja ehdottaa validoituja asteikkoja kirjoittamisen lomassa',
            },
            {
              icon: 'format_quote',
              title: 'Teemojen ryhmittely lähteineen',
              text: 'Tunnesävyjen ja aiheiden ryhmät, jotka on linkitetty suoriin lainauksiin',
            },
            {
              icon: 'edit_document',
              title: 'Muokattava luonnos johdon tiivistelmästä',
              text: 'Lähteistetty yhteenveto yhdellä napsautuksella, johtopäätökset ihmisen muokattavissa',
            },
          ],
        },
      ],
    },
    {
      key: 'before-after',
      title: 'Työnkulku ennen ja jälkeen',
      icon: 'compare',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Vertailu laskee vain kolmen vaiheen aktiivisen työajan. Se on eri luku kuin tulosten −40\u00A0%, joka koskee raportin laatimisen koko kestoa.',
          ],
        },
        {
          type: 'demo',
          id: 'intelligence-before-after',
          title: 'Yksi raportti vaihe vaiheelta',
          intro: 'Valitse, kumpi työnkulku näytetään, ja säädä sitten, montako raporttia teet kuukaudessa.',
        },
      ],
    },
    {
      key: 'outcomes',
      title: 'Tulokset',
      icon: 'trending_up',
      blocks: [
        {
          type: 'prose',
          paragraphs: ['Kolme lukua tiivistää muutoksen: ==ajan, käsin tehtävät siirrot ja koetun käytettävyyden.== Aika tarkoittaa tässä raportin laatimisen koko kestoa, ei edellä vertailtuja aktiivisia työminuutteja.'],
        },
        {
          type: 'metrics',
          items: [
            {
              value: '−40\u00A0%',
              label: 'Raportin laatimisen kokonaisajan lyheneminen kahdeksalla käytettävyysvertailuun osallistuneella',
              source: 'illustrative',
            },
            {
              value: '3 → 0',
              label: 'Avointen vastausten analyysista poistuneet CSV-viennit ja uudelleenkoodaukset, jotka tehtiin käsin',
              source: 'illustrative',
            },
            {
              value: '67 → 81',
              label: 'System Usability Scale (SUS) -pisteiden nousu, jonka taustalla ovat tekstin lomassa näkyvät suorat lainaukset',
              source: 'illustrative',
            },
          ],
        },
      ],
    },
  ],
};

export default study;
