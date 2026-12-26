import type { CaseStudy } from '../../schema';

const study: CaseStudy = {
  title: '==Työnkulkualusta==',
  subtitle: 'Tekoälyllä toimiva yhteistyöalusta tiimeille',
  roles: ['Tuotesuunnittelija', 'AI/UX-strategi', 'Käyttäjätutkimus', 'Prototypointi', 'Analytiikka'],
  facts: [
    { icon: 'category', label: 'Projektityyppi', value: 'Laskeutumissivu, verkko- ja mobiilialusta, tekoälypohjainen yhteistyöportaali' },
    { icon: 'schedule', label: 'Aikataulu', value: '18 viikkoa' },
    { icon: 'build', label: 'Työkalut', value: 'Next.js, Figma, FigJam, Maze' },
    { icon: 'groups', label: 'Roolit', value: 'Tuotesuunnittelija, AI/UX-strategi, Käyttäjätutkimus, Prototypointi, Analytiikka' },
  ],
  actions: {
    prototype: 'Katso interaktiiviset prototyypit',
    designSystem: 'Tarkastele suunnittelu\u00ADjärjestelmää',
  },
  chapters: [
    {
      key: 'objectives',
      title: 'Tavoitteet',
      blocks: [
        {
          type: 'prose',
          lead: true,
          paragraphs: [
            'Tekoälyllä toimiva alusta, joka ==tehostaa tiimien yhteistyötä== älykkäiden työtilojen, tekoälyavustajan ja reaaliaikaisen toiminnan seurannan avulla — rakennettu saumattomiin kokemuksiin iOS:lle, Androidille ja portaalille.',
          ],
        },
        {
          type: 'list',
          items: [
            'Integroi tekoälyavustaja älykkääseen työtila-avustukseen',
            'Mahdollista tiimien reaaliaikainen yhteistyö työtiloissa',
            'Tarjoa käytännöllisiä tekoälypohjaisia näkemyksiä ja analytiikkaa',
            'Tue alustojen välistä johdonmukaisuutta (iOS, Android, Web-portaali)',
            'Varmista saavutettava, mobiilipainotteinen responsiivinen suunnittelu',
          ],
        },
      ],
    },
    {
      key: 'personas',
      title: 'Käyttäjäpersoonat',
      blocks: [
        {
          type: 'personas',
          labels: { traits: 'Piirteet', needs: 'Tarpeet', goals: 'Tavoitteet', painPoints: 'Kipupisteet' },
          items: [
            {
              name: 'Sara K.',
              role: 'Vanhempi tuotesuunnittelija',
              photo: '/images/portfolio/profile-img/sara-k.jpg',
              traits: ['Teknologiaosaava', 'Suunnittelukeskeinen'],
              needs: ['Tekoälyavusteiset katselmukset', 'Suunnittelujärjestelmätyökalut'],
              goals: ['Tehosta suunnittelun luovutusta', 'Hyödynnä tekoälyä saavutettavuustarkistuksissa'],
              painPoints: ['Hajautettu palaute', 'Manuaaliset katselmusprosessit'],
            },
            {
              name: 'James L.',
              role: 'Tiimipäällikkö',
              photo: '/images/portfolio/profile-img/james-l.jpg',
              traits: ['Tuloksiin keskittyvä', 'Datalähtöinen'],
              needs: ['Sprinttimittarit', 'Työtilan koordinointi'],
              goals: ['Paranna tiimin nopeutta', 'Vähennä kokousaikaa'],
              painPoints: ['Kontekstin vaihtaminen', 'Viivästyneet hyväksynnät'],
            },
          ],
        },
      ],
    },
    {
      key: 'research',
      title: 'Tutkimustulokset',
      blocks: [
        { type: 'heading', text: 'Alustan mittarit' },
        {
          type: 'metrics',
          items: [
            { value: '92%', label: 'Tekoälyavustajan käyttöaste', source: 'illustrative' },
            { value: '88%', label: 'Työtilan sitoutuminen', source: 'illustrative' },
            { value: '95%', label: 'Alustayhtenäisyys', source: 'illustrative' },
            { value: '89%', label: 'Tehtävien suoritusaste', source: 'illustrative' },
          ],
        },
        { type: 'heading', text: 'Tärkeimmät suositukset' },
        {
          type: 'features',
          items: [
            {
              icon: 'auto_awesome',
              title: 'Tekoälypohjaiset näkemykset',
              text: 'Hyödynnä tekoälyavustajaa sprintti- ja suunnittelukatsausten näkemysten esiin tuomiseen',
            },
            {
              icon: 'notifications_active',
              title: 'Älykkäät ilmoitukset',
              text: 'Tekoälyn priorisoimat hälytykset työtilan toiminnan ja määräaikojen perusteella',
            },
            {
              icon: 'devices',
              title: 'Alustasynkronointi',
              text: 'Saumaton työtilan jatkuvuus iOS:n, Androidin ja portaalin välillä',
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
            'Tutustu alustan interaktiivisiin prototyyppeihin — jokainen suunniteltu noudattamaan kohdealustan natiiveja suunnitteluohjeita.',
          labels: {
            'workflow-portal': 'Yhteistyöportaali',
            'workflow-ios': 'iOS-prototyyppi',
            'workflow-android': 'Android-prototyyppi',
          },
          badges: {
            'workflow-portal': 'Desktop Workspace',
            'workflow-ios': 'iOS 26 Liquid Glass',
            'workflow-android': 'Android 16 M3 Expressive',
          },
          // The platform notes have not been translated.
          notes: {
            'workflow-portal': [
              '3-zone Linear-inspired workspace with collapsible rail & docked Copilot',
              'Interactive KPI telemetry, sortable workspace/user tables & alert rule builder',
              'Cmd/Ctrl + K omnibar and URL-synced section state',
            ],
            'workflow-ios': [
              'Floating Liquid Glass capsule tab bar with specular lens highlight',
              'AI Morning Briefing with one-tap overdue review triage',
              'Multi-turn workspace Copilot with inline document citations',
            ],
            'workflow-android': [
              'Material 3 Expressive tonal container hierarchy without muddy blur',
              'M3 Navigation Bar with 64×32 stadium active pill & tactile springs',
              'Consistent cross-platform workspace & notification triage state',
            ],
          },
        },
      ],
    },
    {
      key: 'requirements',
      title: 'Tuotevaatimukset',
      blocks: [
        {
          type: 'features',
          items: [
            {
              icon: 'auto_awesome',
              title: 'Tekoälyavustaja',
              text: 'Kontekstitietoinen tekoälyavustaja työtilakysymyksiin ja sprinttien tilaan',
            },
            {
              icon: 'workspaces',
              title: 'Älykkäät työtilat',
              text: 'Organisoidut yhteistyötilat reaaliaikaisen toiminnan seurannalla',
            },
            {
              icon: 'notifications_active',
              title: 'Älykkäät hälytykset',
              text: 'Tekoälyn priorisoimat ilmoitukset kiireellisyyden ja kontekstin perusteella',
            },
            {
              icon: 'analytics',
              title: 'Käyttöanalytiikka',
              text: 'Kattava alustan analytiikka sitoutumistiedoilla',
            },
          ],
        },
        { type: 'heading', text: 'Käyttäjätestaus' },
        {
          type: 'note',
          label: 'Testiskenaario',
          text: 'Tee suunnittelukatselmus tekoälyavustajan tuella',
        },
        { type: 'heading', text: 'Keskittymisalueet' },
        {
          type: 'chips',
          items: [
            { icon: 'auto_awesome', label: 'Tekoälyintegraatio' },
            { icon: 'devices', label: 'Monialustaisuus' },
            { icon: 'accessibility', label: 'Saavutettavuus' },
            { icon: 'groups', label: 'Reaaliaikainen yhteistyö' },
          ],
        },
      ],
    },
    {
      key: 'delivery',
      title: 'Toimitusvaihe',
      blocks: [
        {
          type: 'features',
          items: [
            {
              icon: 'devices',
              title: 'Tekoälypohjaiset prototyypit',
              text: 'Interaktiiviset tekoälypohjaiset prototyypit iOS:lle, Androidille ja yhteistyöportaalille',
            },
            {
              icon: 'reviews',
              title: 'Suunnittelukatsaukset',
              text: 'Tekoälyavusteiset suunnittelukatsaukset ja rakenteelliset palautesessiot',
            },
            {
              icon: 'verified',
              title: 'Laadunvarmistus',
              text: 'Monialustainen testaus mobiilissa ja portaalissa ==johdonmukaisen tekoäly\u00ADavustaja\u00ADkokemuksen== varmistamiseksi',
            },
            {
              icon: 'folder',
              title: 'Dokumentaatio',
              text: 'Kattava alustadokumentaatio tekoälyavustajan käyttäytymisspesifikaatioineen',
            },
          ],
        },
      ],
    },
  ],
};

export default study;
