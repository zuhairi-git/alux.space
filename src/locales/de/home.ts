import type { HomeLocaleCopy } from '../../data/homeCopy';

export default {
  name: 'Ali Al-Zuhairi',
  statement: 'ist ==Product Owner und Design Lead== in Helsinki und gestaltet aus komplexen Unternehmens- und KI-Systemen ==Produkte, denen Menschen vertrauen.==',
  door: {
    place: 'Helsinki',
    headline: 'Produkte,\ndenen man\n==vertraut.==',
    body: 'Product Owner und Design Lead. Aus komplexen Unternehmens- und KI-Systemen mache ich ruhige, verständliche Produkte.',
    action: 'Arbeiten ansehen',
    follow: 'Folge dem Licht.',
    scroll: 'Scrollen und losgehen',
  },
  work: {
    eyebrow: 'Ausgewählte Arbeiten',
    title: 'Gebaut für echte Komplexität.',
    line: 'Wo eine falsche Antwort Geld, Gesundheit oder den Job kostet.',
    entries: {
      'market-intelligence': 'Analysen, in denen jede Aussage belegt ist.',
      'healthcare-prioritization': 'Vorgaben, Altlasten und Umsatz abgewogen.',
      delegate: 'KI-Agenten, die man bremsen und prüfen kann.',
      jobseeking: 'Jobsuche, die sagt, warum eine Stelle passt.',
    },
  },
  path: { title: 'Von Damaskus nach Helsinki.' },
  stops: { label: 'Der Weg durch diese Seite', door: 'Die Tür', work: 'Die Arbeiten', path: 'Der Weg hierher', room: 'Der Raum', shore: 'Das andere Ufer' },

  works: {
    groups: { all: 'Alle', flagship: 'Produkte', strategy: 'Strategie und KI', games: 'Spiele' },
    find: 'Suchen',
    findHint: 'Name oder Thema',
    viewAll: 'Alle {{count}} Fallstudien ansehen',
    readCase: 'Fallstudie lesen',
    inBrowser: 'Im Browser',
    platforms: { web: 'Web', desktop: 'Desktop', mobile: 'Mobil' },
    prototypes: { web: 'Desktop-Portal', ios: 'App für iOS 26', android: 'App für Android 16' },
    keyLines: {
      'market-intelligence': 'Jede KI-Zusammenfassung ==verlinkt auf Finanzberichte== und Transkripte der Ergebnisgespräche',
      jobseeking: 'Nachvollziehbare Passung nach ==Fähigkeiten, Arbeitsweg, Schichten und Gehalt==',
    },
  },
  complexity: 'Unternehmenssoftware scheitert selten an zu wenigen Funktionen. Sie wird schwierig, wenn ==die Komplexität die Nutzer überfordert.==',
  careerHeading: 'Beruflicher Werdegang',
  career: [
    {
      role: 'Product Owner und Senior Designer',
      company: 'Webropol · Helsinki',
      period: 'Seit 2023',
      points: [
        'Koordiniere die Backlogs mehrerer internationaler Teams und verantworte die Plattform-UX',
        'Treibe KI-gestützte Umfragen und Analysen sowie produktübergreifende Designsystem-Governance voran',
        'Verbinde frühe Nutzerforschung, Führungskräfte und agile Entwicklung',
      ],
    },
    {
      role: 'Senior Product Designer',
      company: 'Reslink Solutions · Espoo',
      period: '2016–2023 · 7 Jahre',
      points: ['Entwarf mobile und webbasierte B2B-SaaS für den Außendienst internationaler Kunden.'],
    },
    {
      role: 'UI-/UX-Designer',
      company: 'Reslink Solutions · Helsinki',
      period: '2014–2016 · 2 Jahre',
      points: ['Etablierte mobile UX-Muster, regelmäßige Usability-Tests und grundlegende Komponentenbibliotheken.'],
    },
  ],
  about: [
    'Ich mache umfangreiche Workflows, regulatorische Anforderungen und probabilistische KI-Funktionen verständlich.',
    'Ich arbeite mit Produktmanagement, Designsystemen und Frontend-Architektur und übersetze strategische Roadmaps in testbare, produktionsreife Software.',
  ],
  capabilitiesHeading: 'Kernkompetenzen',
  capabilities: [
    {
      title: 'Produktstrategie und Product Ownership',
      desc: 'Ergebnisorientierte Roadmaps, Abwägungen zwischen RICE und Compliance sowie Abstimmung mit Beteiligten.',
    },
    { title: 'KI-native UX-Architektur', desc: 'Quellenbelege, Autonomiestufen für Agenten, Copilot-Bedienung und Evaluationen.' },
    {
      title: 'Designsysteme mit mehreren Themes',
      desc: 'Semantische CSS-Tokens, WCAG 2.2 AA und gleichwertige Unterstützung für RTL und mehrere Schriftsysteme.',
    },
    { title: 'Detailgetreue Prototypen in Code', desc: 'Produktionsnahe Prototypen in Next.js, React, TypeScript und Tailwind.' },
  ],
  stackHeading: 'Werkzeuge und Technik',
  stackGroups: [
    { label: 'Produkt und Research', items: ['Jira', 'Confluence', 'Linear', 'Maze', 'Dovetail', 'Amplitude'] },
    { label: 'Design und Systeme', items: ['Figma', 'Tokens Studio', 'FigJam', 'Storybook', 'WCAG 2.2 / axe'] },
    { label: 'Entwicklung und KI', items: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind v4', 'Claude / OpenAI / Gemini'] },
  ],
  spokenHeading: 'Arbeitssprachen',
  spokenLanguages: [
    { code: 'en', name: 'English', level: 'Führung und Arbeitsalltag' },
    { code: 'fi', name: 'Suomi', level: 'Grundkenntnisse' },
    { code: 'ar', name: 'العربية', level: 'Muttersprache' },
  ],
  editorialTitle: 'Artikel und Podcast-Folgen über menschliches Urteils\u00ADvermögen im KI-Zeitalter.',
  allArticlesCta: 'Alle Artikel ansehen',
  playAudioCta: 'Folge abspielen',
  pauseAudioCta: 'Wiedergabe pausieren',
  openAudioStudioCta: 'Audiostudio öffnen',
  contactTitle: 'Baust du ein anspruchs\u00ADvolles KI-Produkt oder skalierst du ein Designsystem?',
  contactLinkedin: 'Auf LinkedIn vernetzen',
} satisfies HomeLocaleCopy;
