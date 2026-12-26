import type { HomeLocaleCopy } from '../../data/homeCopy';

export default {
  name: 'Ali Al-Zuhairi',
  statement: 'er ==produktejer og designleder== i Helsinki og omsætter komplekse virksomheds- og AI-systemer til ==produkter, som folk har tillid til.==',
  works: {
    groups: { all: 'Alle', flagship: 'Produkter', strategy: 'Strategi og AI', games: 'Spil' },
    find: 'Søg',
    findHint: 'et navn eller et emne',
    viewAll: 'Se alle {{count}} cases',
    readCase: 'Læs casen',
    inBrowser: 'I browseren',
    platforms: { web: 'Web', desktop: 'Desktop', mobile: 'Mobil' },
    prototypes: { web: 'Desktopportal', ios: 'App til iOS 26', android: 'App til Android 16' },
    keyLines: {
      'market-intelligence': 'Hver AI-opsummering ==linker til regnskabsrapporter== og udskrifter af regnskabssamtaler',
      jobseeking: 'Tydelige matchfaktorer for ==kompetencer, pendling, vagter og løn==',
    },
  },
  complexity: 'Virksomhedssoftware fejler sjældent på grund af for få funktioner. Det bliver svært at bruge, når ==kompleksiteten tager over.==',
  careerHeading: 'Karriereforløb',
  career: [
    {
      role: 'Produktejer og seniordesigner',
      company: 'Webropol · Helsinki',
      period: '2023 – nu',
      points: [
        'Koordinerer internationale teams backlogs og leder arbejdet med platformens brugeroplevelse',
        'Driver AI-understøttede undersøgelser og analyser samt fælles styring af designsystemet',
        'Forbinder tidlig brugerundersøgelse, ledelse og agil udvikling',
      ],
    },
    {
      role: 'Seniorprodukt\u00ADdesigner',
      company: 'Reslink Solutions · Espoo',
      period: '2016–2023 · 7 år',
      points: ['Designede B2B SaaS til feltarbejde på mobil og web for internationale kunder.'],
    },
    {
      role: 'UI/UX-designer',
      company: 'Reslink Solutions · Helsinki',
      period: '2014–2016 · 2 år',
      points: ['Etablerede mobile UX-mønstre, løbende brugertest og grundlæggende komponentbiblioteker.'],
    },
  ],
  journey: '==Fra Damaskus til Helsinki== har jeg arbejdet med menneskecentreret AI og virksomhedsplatforme i krydsfeltet mellem produktstrategi, systemarkitektur og praktisk design.',
  about: [
    'Jeg omsætter omfattende arbejdsgange, myndighedskrav og probabilistiske AI-funktioner til overskuelige systemer.',
    'Jeg arbejder med produktledelse, designsystemer og frontendarkitektur og omsætter strategiske planer til testbar, produktionsklar software.',
  ],
  capabilitiesHeading: 'Kernekompetencer',
  capabilities: [
    {
      title: 'Produktstrategi og produktejerskab',
      desc: 'Resultatbaserede planer, afvejning mellem RICE og efterlevelse af krav samt koordinering med interessenter.',
    },
    {
      title: 'AI-baseret UX-arkitektur',
      desc: 'Kildehenvisninger, grader af agenters autonomi, brugerflader til copiloter og evalueringer.',
    },
    {
      title: 'Designsystemer med flere temaer',
      desc: 'Semantiske CSS-tokens, WCAG 2.2 AA og ligeværdig understøttelse af forskellige skriftsystemer og RTL.',
    },
    {
      title: 'Kodebaserede prototyper med høj detaljeringsgrad',
      desc: 'Produktionsnære prototyper i Next.js, React, TypeScript og Tailwind.',
    },
  ],
  stackHeading: 'Værktøjer og teknologi',
  stackGroups: [
    { label: 'Produkt og research', items: ['Jira', 'Confluence', 'Linear', 'Maze', 'Dovetail', 'Amplitude'] },
    { label: 'Design og systemer', items: ['Figma', 'Tokens Studio', 'FigJam', 'Storybook', 'WCAG 2.2 / axe'] },
    { label: 'Udvikling og AI', items: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind v4', 'Claude / OpenAI / Gemini'] },
  ],
  spokenHeading: 'Arbejdssprog',
  spokenLanguages: [
    { code: 'en', name: 'English', level: 'Ledelse og dagligt arbejde' },
    { code: 'fi', name: 'Suomi', level: 'Grundlæggende niveau' },
    { code: 'ar', name: 'العربية', level: 'Modersmål' },
  ],
  editorialTitle: 'Artikler og podcastafsnit om menneskelig dømmekraft i AI-æraen.',
  allArticlesCta: 'Se alle artikler',
  playAudioCta: 'Afspil episoden',
  pauseAudioCta: 'Sæt afspilning på pause',
  openAudioStudioCta: 'Åbn lydstudiet',
  contactTitle: 'Bygger du et ambitiøst AI-produkt eller skalerer du et designsystem?',
  contactLinkedin: 'Kontakt mig på LinkedIn',
  contactBody: 'Jeg kombinerer produktejerskab, designsystemarkitektur og udvikling på tværs af platforme for at skabe overskuelige, målbare oplevelser på iOS, Android og web.',
  contactDesignSystem: 'Se Alux-designsystemet',
} satisfies HomeLocaleCopy;
