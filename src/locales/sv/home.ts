import type { HomeLocaleCopy } from '../../data/homeCopy';

export default {
  name: 'Ali Al-Zuhairi',
  statement: 'är ==produktägare och designledare== i Helsingfors och omvandlar komplexa företags- och AI-system till ==produkter människor litar på.==',
  door: {
    place: 'Helsingfors',
    headline: 'Produkter\nfolk\n==litar på.==',
    body: 'Produktägare och designledare. Jag gör komplexa företags- och AI-system till lugna, begripliga produkter.',
    action: 'Se arbetena',
    follow: 'Följ ljuset.',
    scroll: 'Skrolla för att gå',
  },
  work: {
    eyebrow: 'Utvalda arbeten',
    title: 'Byggt för verklig komplexitet.',
    line: 'Där ett fel svar kostar pengar, hälsa, förtroende eller ett jobb.',
    entries: {
      'market-intelligence': 'Analys där varje påstående har sin källa.',
      'healthcare-prioritization': 'Krav, teknisk skuld och intäkter, vägda.',
      delegate: 'AI-agenter som du kan bromsa och granska.',
      jobseeking: 'Jobbsök som visar varför ett jobb passar.',
    },
  },
  path: { title: 'Från Damaskus till Helsingfors.' },
  stops: { label: 'Vägen genom sidan', door: 'Dörren', work: 'Arbetena', path: 'Vägen hit', room: 'Rummet', shore: 'Andra stranden' },

  works: {
    groups: { all: 'Alla', flagship: 'Produkter', strategy: 'Strategi och AI', games: 'Spel' },
    find: 'Sök',
    findHint: 'ett namn eller ett ämne',
    viewAll: 'Visa alla {{count}} fallstudier',
    readCase: 'Läs fallstudien',
    inBrowser: 'I webbläsaren',
    platforms: { web: 'Webb', desktop: 'Dator', mobile: 'Mobil' },
    prototypes: { web: 'Portal för dator', ios: 'App för iOS 26', android: 'App för Android 16' },
    keyLines: {
      'market-intelligence': 'Varje AI-sammanfattning ==länkar till finansiella rapporter== och utskrifter från resultatsamtal',
      jobseeking: 'Tydliga matchningsfaktorer för ==kompetens, pendling, arbetspass och lön==',
    },
  },
  complexity: 'Företagsprogramvara misslyckas sällan på grund av för få funktioner. Den blir svår att använda när ==komplexiteten tar över.==',
  careerHeading: 'Karriär',
  career: [
    {
      role: 'Produktägare och senior designer',
      company: 'Webropol · Helsinki',
      period: '2023 – nu',
      points: [
        'Samordnar internationella teams backloggar och leder arbetet med plattformens användarupplevelse',
        'Driver AI-stödda enkäter och analyser samt styrning av designsystemet för flera produkter',
        'Kopplar samman tidig användarstudie, ledning och agil utveckling',
      ],
    },
    {
      role: 'Senior produktdesigner',
      company: 'Reslink Solutions · Espoo',
      period: '2016–2023 · 7 år',
      points: ['Designade B2B-tjänster för fältarbete på mobil och webb för internationella kunder.'],
    },
    {
      role: 'UI-/UX-designer',
      company: 'Reslink Solutions · Helsinki',
      period: '2014–2016 · 2 år',
      points: ['Etablerade mobila UX-mönster, återkommande användningstester och grundläggande komponentbibliotek.'],
    },
  ],
  about: [
    'Jag gör omfattande arbetsflöden, regelkrav och AI-funktioner till begripliga system.',
    'Jag arbetar med produktledning, designsystem och frontendarkitektur och omsätter strategiska planer i testbar programvara som är redo för produktion.',
  ],
  capabilitiesHeading: 'Kärnkompetenser',
  capabilities: [
    {
      title: 'Produktstrategi och produktägarskap',
      desc: 'Resultatstyrda planer, avvägningar mellan RICE och regelefterlevnad samt samordning av intressenter.',
    },
    {
      title: 'AI-baserad UX-arkitektur',
      desc: 'Källhänvisningar, nivåer av agentautonomi, gränssnitt för copiloter och utvärdering.',
    },
    {
      title: 'Designsystem med flera teman',
      desc: 'Semantiska CSS-tokens, WCAG 2.2 AA och likvärdigt stöd för olika skriftsystem och RTL.',
    },
    {
      title: 'Kodbaserade prototyper med hög detaljnivå',
      desc: 'Produktionsnära prototyper i Next.js, React, TypeScript och Tailwind.',
    },
  ],
  stackHeading: 'Verktyg och teknik',
  stackGroups: [
    { label: 'Produkt och research', items: ['Jira', 'Confluence', 'Linear', 'Maze', 'Dovetail', 'Amplitude'] },
    { label: 'Design och system', items: ['Figma', 'Tokens Studio', 'FigJam', 'Storybook', 'WCAG 2.2 / axe'] },
    { label: 'Utveckling och AI', items: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind v4', 'Claude / OpenAI / Gemini'] },
  ],
  spokenHeading: 'Arbetsspråk',
  spokenLanguages: [
    { code: 'en', name: 'English', level: 'Ledning och dagligt arbete' },
    { code: 'fi', name: 'Suomi', level: 'Grundläggande nivå' },
    { code: 'ar', name: 'العربية', level: 'Modersmål' },
  ],
  editorialTitle: 'Artiklar och poddavsnitt om mänskligt omdöme i AI-eran.',
  allArticlesCta: 'Se alla artiklar',
  playAudioCta: 'Spela avsnittet',
  pauseAudioCta: 'Pausa uppspelningen',
  openAudioStudioCta: 'Öppna ljudstudion',
  contactTitle: 'Bygger du en ambitiös AI-produkt eller skalar du upp ett designsystem?',
  contactLinkedin: 'Kontakta mig på LinkedIn',
} satisfies HomeLocaleCopy;
