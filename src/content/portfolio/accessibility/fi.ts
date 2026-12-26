import type { CaseStudy } from '../../schema';

const study: CaseStudy = {
  title: '==Inklusiivinen== suunnittelu\u00ADjärjestelmä',
  subtitle: 'Suunnittelufilosofia, jossa saavutettavuus tulee ensin',
  roles: ['Skaalautuva suunnittelujärjestelmä', 'WCAG 2.2 AA', 'ARIA 1.2'],
  facts: [
    { icon: 'category', label: 'Projektityyppi', value: 'Skaalautuva suunnittelujärjestelmä' },
    { icon: 'schedule', label: 'Aikataulu', value: '6 kuukautta (jatkuva)' },
    { icon: 'rule', label: 'Standardit', value: 'Suunnittelun lähtökohtina WCAG 2.2 AA ja ARIA 1.2' },
    { icon: 'badge', label: 'Roolini', value: 'Suunnittelujärjestelmän johtaja & saavutettavuusasiantuntija' },
  ],
  actions: {
    prototype: 'Kokeile auditointia',
    designSystem: 'Tarkastele suunnittelu\u00ADjärjestelmää',
  },
  chapters: [
    {
      key: 'overview',
      title: 'Yleiskatsaus',
      icon: 'visibility',
      blocks: [
        {
          type: 'prose',
          lead: true,
          paragraphs: [
            'Rakennamme inklusiivisten digitaalisten tuotteiden tulevaisuutta tutkimuksesta toteutukseen. Tämä järjestelmä on miljoonien käyttäjien sovellusten perustana, ja sen tavoitteena on, ==ettei ketään jätetä jälkeen.==',
          ],
        },
        {
          type: 'compare',
          before: {
            label: 'Ongelma',
            text: 'Useimmat suunnittelujärjestelmät käsittelevät saavutettavuutta jälkikäteen. Halusimme rakentaa sellaisen, jossa inkluusio on perusta.',
          },
          after: {
            label: 'Ratkaisumme',
            text: 'Suunnittelujärjestelmä, jossa saavutettavuus tulee ensin ja joka tekee inklusiivisten tuotteiden luomisesta vaivatonta mille tahansa tiimille.',
          },
        },
        {
          type: 'quote',
          text: 'Jos rakennamme saavutettavuuden suunnittelu\u00ADjärjestelmämme ytimeen, tiimit luovat luonnostaan inklusiivisempia tuotteita.',
          cite: 'Hypoteesimme',
        },
        { type: 'heading', text: 'Tavoitteet' },
        {
          type: 'list',
          items: [
            'Rakentaa saavutettavuus perustaan',
            'Luoda intuitiivisia, inklusiivisia käyttöliittymiä',
            'Suunnitella WCAG 2.2:n AA-tason mukaan ja tavoitella AAA-tason kontrastia',
            'Mahdollistaa kehittäjille saumaton käyttöönotto',
            'Tukea monikielisiä kokemuksia',
          ],
        },
      ],
    },
    {
      key: 'process',
      title: 'Suunnittelu\u00ADprosessini',
      icon: 'route',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Suunnittelumallini on **tuplatimantti** (Double Diamond). Ensimmäisessä timantissa etsitään ongelma, toisessa luodaan ratkaisu, ja kumpikin avautuu ennen kuin se kapenee.',
          ],
        },
        {
          type: 'steps',
          items: [
            {
              title: 'Löydä',
              meta: 'Ongelman etsiminen · Laajeneva vaihe',
              text: 'Tutki käyttäjien tarpeita, saavutettavuuden haasteita ja suunnittelujärjestelmien nykyisiä rajoitteita.',
            },
            {
              title: 'Määritä',
              meta: 'Ongelman etsiminen · Supistuva vaihe',
              text: 'Tiivistä havainnot selkeiksi saavutettavuusvaatimuksiksi ja suunnitteluperiaatteiksi.',
            },
            {
              title: 'Kehitä',
              meta: 'Ratkaisun luominen · Laajeneva vaihe',
              text: 'Luo saavutettavia komponentteja, testaa niitä käyttäjien kanssa ja paranna niitä palautteen perusteella.',
            },
            {
              title: 'Toimita',
              meta: 'Ratkaisun luominen · Supistuva vaihe',
              text: 'Julkaise suunnittelujärjestelmä kattavan dokumentaation ja koulutuksen kanssa.',
            },
          ],
        },
      ],
    },
    {
      key: 'research',
      title: 'Tutkimustulokset',
      icon: 'science',
      blocks: [
        {
          type: 'prose',
          paragraphs: ['Kaksi persoonaa edustaa ihmisiä, jotka työskentelevät järjestelmän kanssa: frontend-kehittäjä ja tuotesuunnittelija.'],
        },
        { type: 'heading', text: 'Käyttäjäpersoonat' },
        {
          type: 'personas',
          labels: { traits: 'Piirteet', needs: 'Tarpeet', goals: 'Tavoitteet', painPoints: 'Kipupisteet' },
          items: [
            {
              name: 'Sarah M.',
              role: 'Frontend-kehittäjä',
              photo: '/images/portfolio/profile-img/sara-m.jpg',
              traits: ['Saavutettavuuteen keskittyvä', 'Yksityiskohtiin keskittyvä'],
              needs: ['Selkeät toteutusoppaat', 'Automatisoidut testaustyökalut'],
              goals: ['Rakentaa inklusiivisia käyttöliittymiä', 'Täyttää vaatimustenmukaisuusstandardit'],
              painPoints: ['Monimutkaiset saavutettavuussäännöt', 'Selkeiden ohjeiden puute'],
            },
            {
              name: 'Alex Chen',
              role: 'Tuotesuunnittelija',
              photo: '/images/portfolio/profile-img/alex-chen.jpg',
              traits: ['Käyttäjäkeskeinen', 'Laatuorientoitunut'],
              needs: ['Saavutettavat suunnittelumallit', 'Yhtenäisyys alustojen välillä'],
              goals: ['Luoda kaikille sopivia suunnitelmia', 'Sujuvoittaa suunnitteluprosessia'],
              painPoints: ['Saavutettavuustiedon puutteet', 'Aikarajoitteet'],
            },
          ],
        },
        { type: 'heading', text: 'Osallistujien palaute' },
        {
          type: 'metrics',
          items: [
            { value: '92%', label: 'Saavutettavuuden arvo', source: 'illustrative' },
            { value: '88%', label: 'Käytettävyyspisteet', source: 'illustrative' },
            { value: '95%', label: 'Inkluusion hyväksyntä', source: 'illustrative' },
          ],
        },
        { type: 'heading', text: 'Keskeiset suositukset' },
        {
          type: 'features',
          columns: 3,
          items: [
            {
              icon: 'label',
              title: 'Parannettu saavutettavuus',
              text: 'Kattava ARIA-merkintä ja semanttinen rakenne',
            },
            {
              icon: 'tab',
              title: 'Näppäimistönavigaatio',
              text: 'Täysi näppäimistötuki näkyvillä fokusindikaattoreilla',
            },
            {
              icon: 'contrast',
              title: 'Värikontrasti',
              text: 'AAA-tason kontrastisuhteet kaikissa teemoissa',
            },
          ],
        },
      ],
    },
    {
      key: 'principles',
      title: 'Periaatteet ja vaatimukset',
      icon: 'checklist',
      blocks: [
        {
          type: 'prose',
          paragraphs: ['Järjestelmää ohjaa kolme ydinperiaatetta, ja neljä vaatimusta vie ne käytäntöön.'],
        },
        { type: 'heading', text: 'Ydinperiaatteet' },
        {
          type: 'list',
          items: [
            '**Yhdenvertainen pääsy:** Jokainen komponentti toimii kaikille',
            '**Saumaton integraatio:** Saavutettavuus on rakennettu järjestelmään, ei liimattu päälle',
            '**Kehittäjäystävällinen:** Helppo toteuttaa, vaikea rikkoa',
          ],
        },
        { type: 'heading', text: 'Järjestelmävaatimukset' },
        {
          type: 'features',
          items: [
            {
              icon: 'public',
              title: 'Universaalit suunnitteluperiaatteet',
              text: 'Jokainen komponentti toimii kaikille käyttäjille toimintakyvystä riippumatta',
            },
            {
              icon: 'code',
              title: 'Kehittäjäkokemus',
              text: 'Yksinkertainen integraatio ja kattava dokumentaatio',
            },
            {
              icon: 'bug_report',
              title: 'Testaus ja validointi',
              text: 'Automaattinen saavutettavuustestaus ja validointityökalut',
            },
            {
              icon: 'translate',
              title: 'Monikielituki',
              text: 'RTL-tuki ja kansainvälistämismahdollisuudet',
            },
          ],
        },
      ],
    },
    {
      key: 'audit',
      title: 'Testaus ja auditointi',
      icon: 'fact_check',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Käyttäjätestaus noudattaa yhtä skenaariota, ilman hiirtä. Automaattinen testaus tarkastelee samoja komponentteja toiselta puolelta, koodista ja tyyleistä käsin.',
          ],
        },
        {
          type: 'note',
          label: 'Testiskenaario',
          text: 'Navigoi ja käytä komponentteja pelkällä näppäimistöllä ja näytönlukijalla',
        },
        { type: 'heading', text: 'Keskittymisalueet' },
        {
          type: 'chips',
          items: [
            { icon: 'ads_click', label: 'Käytettävyys' },
            { icon: 'accessibility', label: 'Saavutettavuus' },
            { icon: 'speed', label: 'Suorituskyky' },
            { icon: 'rule', label: 'Johdonmukaisuus' },
          ],
        },
        {
          type: 'demo',
          id: 'accessibility-audit',
          title: 'Kokeile saavutettavuusauditointia',
          intro:
            'Tässä varauskortissa on kuusi yleistä virhettä. Auditointi mittaa kortin sellaisena kuin selaimesi sen näyttää, käyttämässäsi teemassa. Kun kytket korjauksen päälle, kortti muuttuu ja mitataan uudelleen.',
        },
      ],
    },
    {
      key: 'system',
      title: 'Suunnittelu\u00ADjärjestelmä',
      icon: 'design_services',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Mukautuva värijärjestelmämme on rakennettu pitämään kontrastisuhteensa kaikissa teemoissa. Välistys ja komponentit nojaavat samaan perustaan.',
          ],
        },
        { type: 'heading', text: 'Värit, jotka toimivat kaikille' },
        {
          type: 'note',
          label: 'Kontrastitavoite',
          text: 'WCAG AAA (kontrastisuhde 7:1) kaikille väriyhdistelmille jokaisessa teemassa',
        },
        { type: 'heading', text: 'Järjestelmän ydinominaisuudet' },
        {
          type: 'layers',
          items: [
            {
              title: 'Komponentit saavutettavuus edellä',
              text: 'Oikeat fokustilat, näppäimistönavigaatio ja semanttinen merkintä',
              nodes: ['Painikkeet', 'Välilehdet', 'Haitarit'],
            },
            {
              title: 'Mukautuva värijärjestelmä',
              text: 'Kolme huolellisesti suunniteltua teemaa, joiden tavoitteena ovat WCAG AAA -kontrastisuhteet',
              nodes: ['Vaalea teema', 'Tumma teema', 'Värikäs teema'],
            },
            {
              title: 'Harmoninen välistys',
              text: '4 px:n ruudukko ja kosketusalueet, jotka on mitoitettu saavutettavuus edellä',
              nodes: ['4 px:n ruudukko', 'Kosketusalueet'],
            },
          ],
        },
      ],
    },
    {
      key: 'implementation',
      title: 'Toteutus',
      icon: 'code',
      blocks: [
        {
          type: 'prose',
          paragraphs: ['Kolme teknistä standardia ==koskee jokaista komponenttia.=='],
        },
        {
          type: 'list',
          items: [
            'Semanttinen HTML-rakenne',
            'Kattava ARIA-merkintä',
            'Täydellinen näppäimistö\u00ADvuorovaikutus',
          ],
        },
        { type: 'heading', text: 'Headless UI -integraatio' },
        {
          type: 'prose',
          paragraphs: ['Rakennettu Headless UI:n päälle, luotettavien saavutettavuusmallien varaan.'],
        },
        {
          type: 'code',
          language: 'TSX',
          code: "import { Menu } from '@headlessui/react'\nimport { ChevronDownIcon } from '@heroicons/react/20/solid'",
        },
        { type: 'heading', text: 'Automaattinen testaus' },
        {
          type: 'prose',
          paragraphs: ['CI/CD-integraatio axe-coren kanssa jatkuvaa saavutettavuusseurantaa varten.'],
        },
        { type: 'code', language: 'Shell', code: 'npm run test:a11y' },
      ],
    },
  ],
};

export default study;
