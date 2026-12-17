import type { Locale } from '../i18n';
import sv from '../locales/sv/home';
import de from '../locales/de/home';
import es from '../locales/es/home';
import da from '../locales/da/home';

export interface FlagshipEcosystem {
  id: 'workflow' | 'market' | 'jobseeking';
  kicker: string;
  title: string;
  thesis: string;
  caseStudyHref: string;
  coverImage: string;
  metrics: { value: string; label: string }[];
  highlights: string[];
  platforms: {
    id: string;
    label: string;
    badge: string;
    href: string;
    icon: string;
    external?: boolean;
  }[];
}

export interface StrategicWorkItem {
  slug: string;
  kicker: string;
  title: string;
  summary: string;
  badge: string;
  icon: string;
}

export interface HomeLocaleCopy {
  heroEyebrow: string;
  heroTitlePre: string;
  heroTitleHighlight: string;
  heroTitlePost: string;
  heroDescription: string;
  ctaPrimary: string;
  ctaPrototypes: string;
  portraitRole: string;
  portraitLocation: string;
  portraitCaption: string;

  flagshipKicker: string;
  flagshipTitle: string;
  flagshipSubtitle: string;
  flagshipReadCase: string;
  flagshipTryApp: string;
  flagships: FlagshipEcosystem[];

  strategicKicker: string;
  strategicTitle: string;
  strategicSubtitle: string;
  strategicViewAll: string;
  strategicItems: StrategicWorkItem[];

  ledgerKicker: string;
  ledgerTitle: string;
  aboutHeading: string;
  aboutParagraphs: string[];
  nowBadge: string;
  nowRole: string;
  nowCompany: string;
  nowPeriod: string;
  nowBullets: string[];

  careerHeading: string;
  careerEntries: { role: string; company: string; period: string; impact: string }[];

  capabilitiesHeading: string;
  capabilities: { title: string; desc: string; icon: string }[];

  stackHeading: string;
  stackGroups: { label: string; items: string[] }[];

  spokenHeading: string;
  spokenLanguages: { code: string; name: string; level: string }[];

  editorialKicker: string;
  editorialTitle: string;
  featuredArticleBadge: string;
  featuredArticleCta: string;
  allArticlesCta: string;

  featuredAudioBadge: string;
  featuredAudioDesc: string;
  playAudioCta: string;
  pauseAudioCta: string;
  openAudioStudioCta: string;

  endorsementsKicker: string;
  contactTitle: string;
  contactBody: string;
  contactLinkedin: string;
  contactDesignSystem: string;
}

export const HOME_COPY: Record<Locale, HomeLocaleCopy> = {
  en: {
    heroEyebrow: 'ALI AL-ZUHAIRI · PRODUCT STRATEGY × AI-NATIVE UX × DESIGN SYSTEMS',
    heroTitlePre: 'Turning complex enterprise & AI systems into ',
    heroTitleHighlight: 'products people trust',
    heroTitlePost: '.',
    heroDescription:
      'I bridge product ownership, design systems architecture, and multi-platform engineering—shipping calm, measurable digital experiences across iOS, Android, and the web.',
    ctaPrimary: 'Explore Selected Work',
    ctaPrototypes: 'Inspect Live Prototypes',
    portraitRole: 'Product Owner & Design Leader',
    portraitLocation: 'Helsinki, Finland',
    portraitCaption: '3 Dual-OS Mobile Ecosystems · Desktop Workbenches · WCAG 2.2 AA',

    flagshipKicker: '01 · INTERACTIVE PRODUCT ECOSYSTEMS',
    flagshipTitle: 'Don’t just read case studies—test the live applications.',
    flagshipSubtitle:
      'Switch between three flagship ecosystems built with native iOS 26 Liquid Glass, Android 16 Material 3 Expressive, and enterprise desktop workspaces.',
    flagshipReadCase: 'Read Case Study',
    flagshipTryApp: 'Open in Studio',
    flagships: [
      {
        id: 'workflow',
        kicker: 'ENTERPRISE COLLABORATION · 3 PLATFORMS',
        title: 'Workflow Platform & Collaboration Portal',
        thesis:
          'Unified workspace hub combining an AI morning briefing, sprint velocity tracking, workspace governance, and a full desktop admin portal with Copilot audit logs.',
        caseStudyHref: '/portfolio/workflow',
        coverImage: '/images/portfolio/workflow/cover.jpg',
        metrics: [
          { value: '92%', label: 'Copilot Adoption' },
          { value: '3 OS', label: 'iOS · Android · Web' },
          { value: '-38%', label: 'Review Turnaround' },
        ],
        highlights: [
          'Context-grounded Copilot with inline workspace citations & one-tap triage',
          'Full desktop admin workspace with Cmd+K omnibar, user governance & alert rules',
          'Side-by-side iOS 26 Liquid Glass & Android 16 Material 3 Expressive parity',
        ],
        platforms: [
          { id: 'web', label: 'Desktop Portal', badge: 'Web App', href: '/portfolio/workflow/admin', icon: 'laptop_windows' },
          { id: 'ios', label: 'iOS 26 App', badge: 'Liquid Glass', href: '/mobile/workflow/ios', icon: 'ios', external: true },
          { id: 'android', label: 'Android 16 App', badge: 'M3 Expressive', href: '/mobile/workflow/android', icon: 'android', external: true },
        ],
      },
      {
        id: 'market',
        kicker: 'INSTITUTIONAL FINTECH · AI RAG ARCHITECTURE',
        title: 'AI-Powered Market Intelligence',
        thesis:
          'High-density mobile financial research terminal delivering source-cited earnings synthesis, scrubbable multi-timeframe charts, and natural-language volatility alerts.',
        caseStudyHref: '/portfolio/market-intelligence',
        coverImage: '/images/portfolio/market/market-intellegence.jpg',
        metrics: [
          { value: '100%', label: 'Source-Cited Answers' },
          { value: '<1.8s', label: 'Briefing Synthesis' },
          { value: '4.9★', label: 'Analyst Usability' },
        ],
        highlights: [
          'Every AI summary links directly to SEC 10-K filings & earnings call transcripts',
          'Interactive crosshair area & sparkline charts with tabular monospace numerals',
          'Custom AI alert rules combining price thresholds with filing sentiment triggers',
        ],
        platforms: [
          { id: 'ios', label: 'iOS 26 Terminal', badge: 'Liquid Glass', href: '/mobile/market-intelligence/ios', icon: 'ios', external: true },
          { id: 'android', label: 'Android 16 Terminal', badge: 'M3 Expressive', href: '/mobile/market-intelligence/android', icon: 'android', external: true },
        ],
      },
      {
        id: 'jobseeking',
        kicker: 'CONSUMER AI · EXPLAINABLE MATCHING',
        title: 'Career Coach & Local Job Seeker',
        thesis:
          'Transparent job discovery platform pairing explainable skill-match scoring ("Why 94% match") with an interactive AI career & mock-interview coach.',
        caseStudyHref: '/portfolio/jobseeking',
        coverImage: '/images/portfolio/jobseeking/cover.jpg',
        metrics: [
          { value: '94%', label: 'Match Explainability' },
          { value: '3.2×', label: 'Faster Apply Flow' },
          { value: '2 OS', label: 'Native Feel' },
        ],
        highlights: [
          'Explainable fit breakdown across skills, commute radius, shift availability & pay',
          '1-tap Smart Apply sheet with editable AI-tailored cover note preview',
          'Interactive AI Career Coach supporting CV critique & role-specific mock interviews',
        ],
        platforms: [
          { id: 'ios', label: 'iOS 26 App', badge: 'Liquid Glass', href: '/mobile/jobseeking/ios', icon: 'ios', external: true },
          { id: 'android', label: 'Android 16 App', badge: 'M3 Expressive', href: '/mobile/jobseeking/android', icon: 'android', external: true },
        ],
      },
    ],

    strategicKicker: '02 · STRATEGY, GOVERNANCE & AI-NATIVE UX',
    strategicTitle: 'Deep-dives in product trade-offs, design systems, and agentic UX.',
    strategicSubtitle:
      'Every study pairs executive decision framing with interactive simulators, token inspectors, or reusable UX frameworks.',
    strategicViewAll: 'View All 11 Case Studies',
    strategicItems: [
      {
        slug: '/portfolio/healthcare-prioritization',
        kicker: 'PRODUCT OWNERSHIP · HEALTHCARE SAAS',
        title: 'Healthcare Backlog Prioritization',
        summary: 'Balancing clinical compliance, technical debt, and ARR growth—featuring a live trade-off simulator & executive slide deck.',
        badge: 'Interactive Simulator',
        icon: 'verified',
      },
      {
        slug: '/portfolio/accessibility',
        kicker: 'DESIGN SYSTEMS · INCLUSIVITY',
        title: 'Inclusive Design System (WCAG 2.2)',
        summary: 'Architecting accessible tokens, focus choreography, and multi-script governance from day zero.',
        badge: 'Systems Case Study',
        icon: 'accessibility_new',
      },
      {
        slug: '/portfolio/promptforge',
        kicker: 'AI DESIGN TOOLING · WORKBENCH',
        title: 'PromptForge Desktop Studio',
        summary: 'Structured prompt-to-tokenized-UI workbench turning raw product intent into accessible interface specs.',
        badge: 'Live Desktop Lab',
        icon: 'auto_awesome',
      },
      {
        slug: '/portfolio/axiom',
        kicker: 'AI-EMBEDDED TOKENS · GOVERNANCE',
        title: 'Axiom AI Design System',
        summary: 'Embedding AI into semantic token naming, contrast auditing, and automated WCAG remediation.',
        badge: 'Interactive Inspector',
        icon: 'token',
      },
      {
        slug: '/portfolio/delegate',
        kicker: 'AGENTIC UX · HUMAN-IN-THE-LOOP',
        title: 'Delegate: Trust in Agentic Workflows',
        summary: 'Designing autonomy dials, reversible actions, and progressive confidence for multi-step AI agents.',
        badge: 'AI UX Study',
        icon: 'smart_toy',
      },
      {
        slug: '/portfolio/game-strategy',
        kicker: 'QUANTITATIVE STRATEGY · RETENTION',
        title: 'Game Development & Launch Strategy',
        summary: 'Persona telemetry, core-loop economy modeling, and go-to-market retention architecture.',
        badge: 'Strategy Case',
        icon: 'rocket_launch',
      },
    ],

    ledgerKicker: '03 · LEADERSHIP & OPERATING MODEL',
    ledgerTitle: 'A decade of shipping where strategy, design, and code converge.',
    aboutHeading: 'From Damascus to Helsinki—building clarity at scale',
    aboutParagraphs: [
      'Great enterprise software rarely fails for lack of features; it fails when complexity outgrows human comprehension. My work focuses on turning dense workflows, compliance constraints, and probabilistic AI capabilities into calm, legible systems.',
      'Because I operate fluently across product management, design systems, and frontend architecture, I bridge executive roadmaps directly into testable, production-grade software.',
    ],
    nowBadge: 'CURRENT LEADERSHIP ROLE',
    nowRole: 'Product Owner & Senior Designer',
    nowCompany: 'Webropol · Helsinki',
    nowPeriod: '2023 – Present',
    nowBullets: [
      'Leading international multi-team backlog alignment & end-to-end platform UX',
      'Driving AI-assisted survey, analytics, and design-system governance across products',
      'Bridging discovery research, executive stakeholders, and agile engineering delivery',
    ],

    careerHeading: 'Career Trajectory',
    careerEntries: [
      {
        role: 'Product Owner & Designer',
        company: 'Webropol · Helsinki',
        period: '2023 – Present',
        impact: 'Platform ownership, multi-team agile delivery & AI-infused analytics workflows.',
      },
      {
        role: 'Senior Product Designer',
        company: 'Reslink Solutions · Espoo',
        period: '2016 – 2023 · 7 yrs',
        impact: 'Designed enterprise B2B field-operations mobile & web SaaS suites across global clients.',
      },
      {
        role: 'UI/UX Designer',
        company: 'Reslink Solutions · Helsinki',
        period: '2014 – 2016 · 2 yrs',
        impact: 'Established mobile UX patterns, usability testing loops, and foundational component libraries.',
      },
    ],

    capabilitiesHeading: 'Core Capabilities',
    capabilities: [
      { title: 'Product Strategy & Ownership', desc: 'Outcome roadmaps, RICE/compliance trade-offs & stakeholder alignment.', icon: 'lightbulb' },
      { title: 'AI-Native UX Architecture', desc: 'Grounded citations, agentic autonomy tiers, copilot ergonomics & evals.', icon: 'auto_awesome' },
      { title: 'Multi-Theme Design Systems', desc: 'Semantic CSS tokens, WCAG 2.2 AA governance & RTL multi-script parity.', icon: 'palette' },
      { title: 'High-Fidelity Code Prototyping', desc: 'Next.js, React, TypeScript & Tailwind prototypes indistinguishable from production.', icon: 'code' },
    ],

    stackHeading: 'Ecosystem & Tooling',
    stackGroups: [
      { label: 'Product & Discovery', items: ['Jira', 'Confluence', 'Linear', 'Maze', 'Dovetail', 'Amplitude'] },
      { label: 'Design & Systems', items: ['Figma', 'Tokens Studio', 'FigJam', 'Storybook', 'WCAG 2.2 / axe'] },
      { label: 'Engineering & AI', items: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind v4', 'Claude / OpenAI / Gemini'] },
    ],

    spokenHeading: 'Working Languages',
    spokenLanguages: [
      { code: 'EN', name: 'English', level: 'Executive & Daily' },
      { code: 'FI', name: 'Suomi', level: 'Basic' },
      { code: 'AR', name: 'العربية', level: 'Native Fluency' },
    ],

    editorialKicker: '04 · ARTICLES & PODCAST',
    editorialTitle: 'Articles and podcast episodes on human judgment in the AI era.',
    featuredArticleBadge: 'Featured article',
    featuredArticleCta: 'Read article',
    allArticlesCta: 'Browse all articles',

    featuredAudioBadge: 'AUDIO NARRATION · PERSISTENT PLAYER',
    featuredAudioDesc:
      'Start the studio narration here and keep listening seamlessly via the floating mini-player while you browse case studies.',
    playAudioCta: 'Play Episode Now',
    pauseAudioCta: 'Pause Playback',
    openAudioStudioCta: 'Open Audio Studio',

    endorsementsKicker: '05 · ENDORSEMENTS',
    contactTitle: 'Building an ambitious AI product or scaling a design system?',
    contactBody:
      'Whether discussing product leadership, multi-platform UX architecture, or advisory collaborations—let’s connect.',
    contactLinkedin: 'Connect on LinkedIn',
    contactDesignSystem: 'Inspect Alux Design System',
  },

  fi: {
    heroEyebrow: 'ALI AL-ZUHAIRI · TUOTESTRATEGIA × AI-NATIIVI UX × SUUNNITTELUJÄRJESTELMÄT',
    // \u00AD: the compound may break here on phones
    heroTitlePre: 'Muutan monimutkaiset yritys- ja tekoäly\u00ADjärjestelmät ',
    heroTitleHighlight: 'tuotteiksi, joihin luotetaan',
    heroTitlePost: '.',
    heroDescription:
      'Yhdistän tuoteomistajuuden, suunnittelujärjestelmien arkkitehtuurin ja monialustakehityksen rakentaen selkeitä ja mitattavia digitaalisia tuotteita iOS-, Android- ja web-ympäristöihin.',
    ctaPrimary: 'Tutustu valittuihin töihin',
    ctaPrototypes: 'Kokeile live-sovelluksia',
    portraitRole: 'Tuoteomistaja & Muotoilujohtaja',
    portraitLocation: 'Helsinki, Suomi',
    portraitCaption: '3 mobiiliekosysteemiä · Työpöytäportaalit · WCAG 2.2 AA',

    flagshipKicker: '01 · INTERAKTIIVISET TUOTEEKOSYSTEEMIT',
    flagshipTitle: 'Älä vain lue tapaustutkimuksia — kokeile eläviä sovelluksia.',
    flagshipSubtitle:
      'Vaihda kolmen lippulaivaekosysteemin välillä: iOS 26 Liquid Glass, Android 16 Material 3 Expressive sekä työpöydän hallintaportaalit.',
    flagshipReadCase: 'Lue tapaustutkimus',
    flagshipTryApp: 'Avaa studiossa',
    flagships: [
      {
        id: 'workflow',
        kicker: 'YRITYSYHTEISTYÖ · 3 ALUSTAA',
        title: 'Työnkulkualusta & Yhteistyöportaali',
        thesis:
          'Yhtenäinen työtilakokonaisuus, joka yhdistää tekoälyn aamukatsauksen, sprinttien seurannan ja täyden työpöytäportaalin Copilot-lokeineen.',
        caseStudyHref: '/portfolio/workflow',
        coverImage: '/images/portfolio/workflow/cover.jpg',
        metrics: [
          { value: '92%', label: 'Copilot-käyttöaste' },
          { value: '3 OS', label: 'iOS · Android · Web' },
          { value: '-38%', label: 'Katselmusaika' },
        ],
        highlights: [
          'Lähdeviitteillä varustettu Copilot ja yhden painalluksen tehtäväpriorisointi',
          'Täysi työpöytäportaali Cmd+K-pikahaulla, käyttäjähallinnalla ja hälytyssäännöillä',
          'Aito iOS 26 Liquid Glass ja Android 16 Material 3 Expressive -toteutus',
        ],
        platforms: [
          { id: 'web', label: 'Työpöytäportaali', badge: 'Web-sovellus', href: '/portfolio/workflow/admin', icon: 'laptop_windows' },
          { id: 'ios', label: 'iOS 26 -sovellus', badge: 'Liquid Glass', href: '/mobile/workflow/ios', icon: 'ios', external: true },
          { id: 'android', label: 'Android 16 -sovellus', badge: 'M3 Expressive', href: '/mobile/workflow/android', icon: 'android', external: true },
        ],
      },
      {
        id: 'market',
        kicker: 'FINTECH · LÄHDEPOHJAINEN TEKOÄLY',
        title: 'Tekoälypohjainen markkinatieto',
        thesis:
          'Mobiili sijoitus- ja markkinatutkimuspääte lähdeviitteellisillä tulosyhteenvedoilla, vuorovaikutteisilla kaavioilla ja älykkäillä hälytyksillä.',
        caseStudyHref: '/portfolio/market-intelligence',
        coverImage: '/images/portfolio/market/market-intellegence.jpg',
        metrics: [
          { value: '100%', label: 'Lähdeviitteet' },
          { value: '<1.8s', label: 'Katsauksen synteesi' },
          { value: '4.9★', label: 'Analyytikkoarvio' },
        ],
        highlights: [
          'Jokainen tekoälytiivistelmä kytkeytyy suoraan tilinpäätöksiin ja tulosraportteihin',
          'Tarkat aikajännekaaviot ja tasalevyiset numerot ammattikäyttöön',
          'Räätälöitävät hälytyssäännöt kurssiliikkeille ja uutissignaaleille',
        ],
        platforms: [
          { id: 'ios', label: 'iOS 26 -pääte', badge: 'Liquid Glass', href: '/mobile/market-intelligence/ios', icon: 'ios', external: true },
          { id: 'android', label: 'Android 16 -pääte', badge: 'M3 Expressive', href: '/mobile/market-intelligence/android', icon: 'android', external: true },
        ],
      },
      {
        id: 'jobseeking',
        kicker: 'KULUTTAJA-AI · SELITETTÄVÄ OSUMA',
        title: 'Uravalmentaja & Työnhakusovellus',
        thesis:
          'Läpinäkyvä työnhakualusta, joka avaa sopivuusprosentin perusteet ja yhdistää sen henkilökohtaiseen tekoälyvalmentajaan.',
        caseStudyHref: '/portfolio/jobseeking',
        coverImage: '/images/portfolio/jobseeking/cover.jpg',
        metrics: [
          { value: '94%', label: 'Selitettävä sopivuus' },
          { value: '3.2×', label: 'Nopeampi haku' },
          { value: '2 OS', label: 'Natiivi tuntuma' },
        ],
        highlights: [
          'Selkeä erittely osaamisen, työmatkan, vuorojen ja palkkatason yhteensopivuudesta',
          'Yhden painalluksen hakulomake muokattavalla tekoälysaatekirjeellä',
          'Vuorovaikutteinen haastatteluharjoittelu ja CV-sparraus',
        ],
        platforms: [
          { id: 'ios', label: 'iOS 26 -sovellus', badge: 'Liquid Glass', href: '/mobile/jobseeking/ios', icon: 'ios', external: true },
          { id: 'android', label: 'Android 16 -sovellus', badge: 'M3 Expressive', href: '/mobile/jobseeking/android', icon: 'android', external: true },
        ],
      },
    ],

    strategicKicker: '02 · STRATEGIA, HALLINTAMALLIT & AI-UX',
    strategicTitle: 'Syväsukellukset priorisointiin, suunnittelujärjestelmiin ja agentti-UX:ään.',
    strategicSubtitle:
      'Jokainen tutkimus yhdistää johdon päätöksenteon sekä kokeiltavat simulaattorit ja komponenttityökalut.',
    strategicViewAll: 'Katso kaikki 11 tapaustutkimusta',
    strategicItems: [
      {
        slug: '/portfolio/healthcare-prioritization',
        kicker: 'TUOTEOMISTAJUUS · TERVEYDENHUOLTO SAAS',
        title: 'Terveydenhuollon tuotepriorisointi',
        summary: 'Potilasturvallisuuden, teknisen velan ja liiketoimintakasvun tasapainotus — mukana interaktiivinen priorisointisimulaattori.',
        badge: 'Simulaattori',
        icon: 'verified',
      },
      {
        slug: '/portfolio/accessibility',
        kicker: 'SUUNNITTELUJÄRJESTELMÄT · SAAVUTETTAVUUS',
        title: 'Inklusiivinen suunnittelujärjestelmä',
        summary: 'WCAG 2.2 AA -tason token-arkkitehtuuri, näppäimistöohjaus ja monikielinen saavutettavuus alusta asti.',
        badge: 'Järjestelmät',
        icon: 'accessibility_new',
      },
      {
        slug: '/portfolio/promptforge',
        kicker: 'AI-TYÖKALUT · TYÖPÖYTÄSTUDIO',
        title: 'PromptForge Desktop Studio',
        summary: 'Jäsennetty työpöytätyökalu, joka muuntaa tuoteideat tokenisoiduiksi ja saavutettaviksi käyttöliittymiksi.',
        badge: 'Live-studio',
        icon: 'auto_awesome',
      },
      {
        slug: '/portfolio/axiom',
        kicker: 'AI-TOKENIT · LAADUNVARMISTUS',
        title: 'Axiom AI -suunnittelujärjestelmä',
        summary: 'Tekoäly mukana semanttisessa nimeämisessä, kontrastitarkistuksissa ja automaattisissa korjausehdotuksissa.',
        badge: 'Tarkastustyökalu',
        icon: 'token',
      },
      {
        slug: '/portfolio/delegate',
        kicker: 'AGENTTI-UX · LUOTTAMUS',
        title: 'Delegate: Luottamus agenttityönkuluissa',
        summary: 'Autonomiatasojen, peruutettavien toimintojen ja läpinäkyvyyden muotoilu monivaiheisille tekoälyagenteille.',
        badge: 'AI UX -tutkimus',
        icon: 'smart_toy',
      },
      {
        slug: '/portfolio/game-strategy',
        kicker: 'DATASTRATEGIA · PYSYVYYS',
        title: 'Pelinkehitys- ja julkaisustrategia',
        summary: 'Pelaajapersoonat, pelitalouden tasapainotus ja datavetoinen julkaisuarkkitehtuuri.',
        badge: 'Strategia',
        icon: 'rocket_launch',
      },
    ],

    ledgerKicker: '03 · JOHTAJUUS & TOIMINTAMALLI',
    ledgerTitle: 'Vuosikymmen tuotteita siellä, missä strategia, muotoilu ja koodi kohtaavat.',
    aboutHeading: 'Damaskoksesta Helsinkiin — selkeyttä vaativiin ympäristöihin',
    aboutParagraphs: [
      'Vaativat yritysohjelmistot harvoin kaatuvat ominaisuuksien puutteeseen, vaan hallitsemattomaan monimutkaisuuteen. Työni ydin on muuttaa tiukat vaatimukset ja tekoälyn mahdollisuudet rauhallisiksi ja ymmärrettäviksi tuotteiksi.',
      'Koska toimin sujuvasti tuotehallinnan, suunnittelujärjestelmien ja frontend-kehityksen välillä, vien strategiset tiekartat suoraan testattaviksi tuotteiksi.',
    ],
    nowBadge: 'NYKYINEN ROOLI',
    nowRole: 'Product Owner & Senior Designer',
    nowCompany: 'Webropol · Helsinki',
    nowPeriod: '2023 – Nykyhetki',
    nowBullets: [
      'Kansainvälisten tuotekehitystiimien ohjaus ja kokonaisvaltainen alusta-UX',
      'Tekoälyavusteisten analytiikka- ja kyselytyönkulkujen sekä design systemin johtaminen',
      'Käyttäjätutkimuksen, liiketoimintajohdon ja ketterän kehityksen yhdistäminen',
    ],

    careerHeading: 'Urapolku',
    careerEntries: [
      {
        role: 'Product Owner & Designer',
        company: 'Webropol · Helsinki',
        period: '2023 – Nykyhetki',
        impact: 'Alustavastuu, monitiiminen ketterä kehitys ja tekoälypohjaiset analytiikkatyönkulut.',
      },
      {
        role: 'Senior Product Designer',
        company: 'Reslink Solutions · Espoo',
        period: '2016 – 2023 · 7 v',
        impact: 'Kansainvälisten B2B-mobiili- ja web-SaaS-ratkaisujen kokonaisvaltainen suunnittelu.',
      },
      {
        role: 'UI/UX Designer',
        company: 'Reslink Solutions · Helsinki',
        period: '2014 – 2016 · 2 v',
        impact: 'Mobiilikäyttöliittymämallien, käytettävyystestauksen ja komponenttikirjastojen perusta.',
      },
    ],

    capabilitiesHeading: 'Ydinosaaminen',
    capabilities: [
      { title: 'Tuotestrategia & Omistajuus', desc: 'Vaikuttavuustiekartat, priorisointimallit ja sidosryhmäjohtaminen.', icon: 'lightbulb' },
      { title: 'AI-natiivi UX-arkkitehtuuri', desc: 'Lähdeviitteet, agenttien autonomiatasot ja luotettavat tekoälykokemukset.', icon: 'auto_awesome' },
      { title: 'Moniteemaiset Design Systemit', desc: 'Semanttiset CSS-tokenit, WCAG 2.2 AA ja RTL-monikielisyys.', icon: 'palette' },
      { title: 'Koodipohjainen Prototypointi', desc: 'Next.js-, React- ja TypeScript-prototyypit tuotantolaatuisella viimeistelyllä.', icon: 'code' },
    ],

    stackHeading: 'Työkalut & Teknologiat',
    stackGroups: [
      { label: 'Tuote & Tutkimus', items: ['Jira', 'Confluence', 'Linear', 'Maze', 'Dovetail', 'Amplitude'] },
      { label: 'Muotoilu & Järjestelmät', items: ['Figma', 'Tokens Studio', 'FigJam', 'Storybook', 'WCAG 2.2 / axe'] },
      { label: 'Kehitys & Tekoäly', items: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind v4', 'Claude / OpenAI / Gemini'] },
    ],

    spokenHeading: 'Työkielet',
    spokenLanguages: [
      { code: 'EN', name: 'English', level: 'Johtamis- ja työkieli' },
      { code: 'FI', name: 'Suomi', level: 'Perustaso' },
      { code: 'AR', name: 'العربية', level: 'Äidinkieli' },
    ],

    editorialKicker: '04 · ARTIKKELIT & PODCAST',
    editorialTitle: 'Artikkeleita ja podcast-jaksoja ihmisen harkintakyvystä tekoälyn aikakaudella.',
    featuredArticleBadge: 'Nosto',
    featuredArticleCta: 'Lue artikkeli',
    allArticlesCta: 'Selaa kaikkia artikkeleita',

    featuredAudioBadge: 'ÄÄNIVERSIO · JATKUVA MINISOITIN',
    featuredAudioDesc:
      'Käynnistä äänikerronta tästä ja jatka kuuntelua saumattomasti kelluvan minisoittimen avulla selatessasi portfoliota.',
    playAudioCta: 'Toista jakso nyt',
    pauseAudioCta: 'Keskeytä toisto',
    openAudioStudioCta: 'Avaa äänistudio',

    endorsementsKicker: '05 · SUOSITUKSET',
    contactTitle: 'Rakennatko kunnianhimoista tekoälytuotetta tai skaalautuvaa suunnittelujärjestelmää?',
    contactBody:
      'Oli kyseessä tuotejohtajuus, monialustainen UX-arkkitehtuuri tai strateginen yhteistyö — verkostoidutaan.',
    contactLinkedin: 'Verkostoidu LinkedInissä',
    contactDesignSystem: 'Tutustu Alux Design Systemiin',
  },

  ar: {
    heroEyebrow: 'علي الزهيري · استراتيجية المنتج × تجربة الذكاء الاصطناعي × أنظمة التصميم',
    heroTitlePre: 'أحوّل أنظمة المؤسسات والذكاء الاصطناعي المعقدة إلى ',
    heroTitleHighlight: 'منتجات يثق بها الناس',
    heroTitlePost: '.',
    heroDescription:
      'أجمع بين ملكية المنتج، هندسة أنظمة التصميم، والبرمجة التفاعلية متعددة المنصات لبناء تجارب رقمية هادئة وقابلة للقياس عبر iOS وAndroid والويب.',
    ctaPrimary: 'استكشف الأعمال المختارة',
    ctaPrototypes: 'جرّب التطبيقات الحية',
    portraitRole: 'مالك منتج وقائد تصميم',
    portraitLocation: 'هلسنكي، فنلندا',
    portraitCaption: '3 منظومات جوال ثنائية النظام · بوابات مكتبية · معيار WCAG 2.2 AA',

    flagshipKicker: '01 · منظومات المنتجات التفاعلية الحية',
    flagshipTitle: 'لا تكتفِ بقراءة دراسات الحالة — اختبر التطبيقات الحية بنفسك.',
    flagshipSubtitle:
      'تنقّل بين ثلاث منظومات متكاملة مبنية بواجهات iOS 26 Liquid Glass وAndroid 16 Material 3 Expressive وبوابات عمل مكتبية.',
    flagshipReadCase: 'اقرأ دراسة الحالة',
    flagshipTryApp: 'افتح في الاستوديو',
    flagships: [
      {
        id: 'workflow',
        kicker: 'تعاون المؤسسات · 3 منصات',
        title: 'منصة سير العمل وبوابة التعاون',
        thesis:
          'منظومة عمل موحدة تجمع الملخص الصباحي الذكي، تتبع السبرنت، وبوابة إدارة مكتبية متكاملة مع سجلات حوكمة المساعد الذكي.',
        caseStudyHref: '/portfolio/workflow',
        coverImage: '/images/portfolio/workflow/cover.jpg',
        metrics: [
          { value: '92%', label: 'تبنّي المساعد الذكي' },
          { value: '3 OS', label: 'iOS · Android · Web' },
          { value: '-38%', label: 'زمن مراجعة التصميم' },
        ],
        highlights: [
          'مساعد ذكي موثق بالمصادر مع فرز فوري للمهام المتأخرة بنقرة واحدة',
          'بوابة مكتب متكاملة مع شريط أوامر Cmd+K وإدارة صلاحيات وقواعد تنبيه',
          'توافق بصري وحركي أصيل بين iOS 26 Liquid Glass وAndroid 16 M3 Expressive',
        ],
        platforms: [
          { id: 'web', label: 'البوابة المكتبية', badge: 'تطبيق ويب', href: '/portfolio/workflow/admin', icon: 'laptop_windows' },
          { id: 'ios', label: 'تطبيق iOS 26', badge: 'Liquid Glass', href: '/mobile/workflow/ios', icon: 'ios', external: true },
          { id: 'android', label: 'تطبيق Android 16', badge: 'M3 Expressive', href: '/mobile/workflow/android', icon: 'android', external: true },
        ],
      },
      {
        id: 'market',
        kicker: 'التقنية المالية · ذكاء اصطناعي موثق بالمصادر',
        title: 'منصة ذكاء الأسواق المالية',
        thesis:
          'محطة أبحاث مالية للجوال تقدم ملخصات أرباح موثقة بالمصادر الرسمية، رسوماً بيانية تفاعلية، وتنبيهات فورية بلغة طبيعية.',
        caseStudyHref: '/portfolio/market-intelligence',
        coverImage: '/images/portfolio/market/market-intellegence.jpg',
        metrics: [
          { value: '100%', label: 'إجابات موثقة بالمصدر' },
          { value: '<1.8s', label: 'توليد الملخص المالي' },
          { value: '4.9★', label: 'تقييم المحللين' },
        ],
        highlights: [
          'كل استنتاج ذكي مرتبط مباشرة بتقارير الإفصاح ومحاضر مكالمات الأرباح',
          'مخططات سعرية تفاعلية متعددة النطاقات بأرقام أحادية العرض عالية الدقة',
          'منشئ تنبيهات ذكي يدمج حركة السعر مع تحليل نبرة الإفصاحات المالية',
        ],
        platforms: [
          { id: 'ios', label: 'محطة iOS 26', badge: 'Liquid Glass', href: '/mobile/market-intelligence/ios', icon: 'ios', external: true },
          { id: 'android', label: 'محطة Android 16', badge: 'M3 Expressive', href: '/mobile/market-intelligence/android', icon: 'android', external: true },
        ],
      },
      {
        id: 'jobseeking',
        kicker: 'الذكاء الاستهلاكي · مطابقة قابلة للتفسير',
        title: 'مدرب المسار المهني والبحث عن عمل',
        thesis:
          'تطبيق شفاف لاكتشاف الوظائف يوضح أسباب نسبة التوافق ("لماذا 94%؟") مع مدرب ذكي للسيرة الذاتية والمقابلات التجريبية.',
        caseStudyHref: '/portfolio/jobseeking',
        coverImage: '/images/portfolio/jobseeking/cover.jpg',
        metrics: [
          { value: '94%', label: 'شفافية المطابقة' },
          { value: '3.2×', label: 'سرعة التقديم' },
          { value: '2 OS', label: 'تجربة أصيلة' },
        ],
        highlights: [
          'تحليل واضح لتوافق المهارات والمسافة وأوقات العمل والأجر المتوقع',
          'تقديم سريع بنقرة واحدة مع رسالة تعريفية مخصصة قابلة للتعديل',
          'وضع مقابلة عمل تجريبية تفاعلية ومراجعة فورية للسيرة الذاتية',
        ],
        platforms: [
          { id: 'ios', label: 'تطبيق iOS 26', badge: 'Liquid Glass', href: '/mobile/jobseeking/ios', icon: 'ios', external: true },
          { id: 'android', label: 'تطبيق Android 16', badge: 'M3 Expressive', href: '/mobile/jobseeking/android', icon: 'android', external: true },
        ],
      },
    ],

    strategicKicker: '02 · الاستراتيجية، الحوكمة وتجربة الذكاء الاصطناعي',
    strategicTitle: 'دراسات معمقة في مفاضلات المنتج وأنظمة التصميم والوكلاء الأذكياء.',
    strategicSubtitle:
      'تجمع كل دراسة بين إطار القرار التنفيذي وأدوات محاكاة تفاعلية أو مختبرات فحص حية.',
    strategicViewAll: 'استعرض جميع دراسات الحالة (11)',
    strategicItems: [
      {
        slug: '/portfolio/healthcare-prioritization',
        kicker: 'ملكية المنتج · الرعاية الصحية',
        title: 'أولويات منتجات الرعاية الصحية',
        summary: 'الموازنة بين الامتثال الطبي والدين التقني ونمو الإيرادات — مع محاكي مفاضلات تفاعلي وعرض تنفيذي.',
        badge: 'محاكي تفاعلي',
        icon: 'verified',
      },
      {
        slug: '/portfolio/accessibility',
        kicker: 'أنظمة التصميم · الشمولية',
        title: 'نظام التصميم الشامل (WCAG 2.2)',
        summary: 'تأسيس رموز التصميم وإدارة التركيز ودعم اللغات المتعددة بمعايير وصول شاملة منذ اليوم الأول.',
        badge: 'دراسة أنظمة',
        icon: 'accessibility_new',
      },
      {
        slug: '/portfolio/promptforge',
        kicker: 'أدوات التصميم الذكية · استوديو مكتبي',
        title: 'استوديو PromptForge المكتبي',
        summary: 'مساحة عمل تحوّل الأوامر المهيكلة إلى واجهات استخدام مرتبطة برموز نظام التصميم.',
        badge: 'مختبر مكتبي حي',
        icon: 'auto_awesome',
      },
      {
        slug: '/portfolio/axiom',
        kicker: 'رموز تصميم ذكية · حوكمة آلية',
        title: 'نظام Axiom المدعوم بالذكاء الاصطناعي',
        summary: 'دمج الذكاء الاصطناعي في تسمية الرموز وفحص التباين واقتراح معالجات الوصول تلقائياً.',
        badge: 'فاحص تفاعلي',
        icon: 'token',
      },
      {
        slug: '/portfolio/delegate',
        kicker: 'الوكلاء الأذكياء · الثقة والتحكم',
        title: 'Delegate: تصميم الثقة في تدفقات الوكلاء',
        summary: 'تصميم مستويات الاستقلالية والإجراءات القابلة للتراجع والشفافية للوكلاء متعددي الخطوات.',
        badge: 'دراسة AI UX',
        icon: 'smart_toy',
      },
      {
        slug: '/portfolio/game-strategy',
        kicker: 'استراتيجية كمية · الاحتفاظ بالمستخدمين',
        title: 'استراتيجية تطوير وإطلاق الألعاب',
        summary: 'نمذجة اقتصاد اللعب وشخصيات اللاعبين وخطة الإطلاق المبنية على البيانات.',
        badge: 'دراسة استراتيجية',
        icon: 'rocket_launch',
      },
    ],

    ledgerKicker: '03 · القيادة ونموذج العمل',
    ledgerTitle: 'أكثر من عقد في بناء المنتجات حيث تلتقي الاستراتيجية والتصميم والكود.',
    aboutHeading: 'من دمشق إلى هلسنكي — صناعة الوضوح في الأنظمة المعقدة',
    aboutParagraphs: [
      'نادراً ما تفشل برمجيات المؤسسات بسبب نقص المزايا؛ بل تفشل عندما يتجاوز التعقيد قدرة الإنسان على الاستيعاب. يرتكز عملي على تحويل التدفقات الكثيفة وقدرات الذكاء الاصطناعي إلى منتجات هادئة وواضحة.',
      'وبفضل عملي المتكامل عبر إدارة المنتج وأنظمة التصميم وهندسة الواجهات، أحوّل خرائط الطريق التنفيذية مباشرة إلى نماذج ومنتجات عالية الموثوقية.',
    ],
    nowBadge: 'الدور القيادي الحالي',
    nowRole: 'مالك منتج ومصمم أول',
    nowCompany: 'Webropol · هلسنكي',
    nowPeriod: '2023 – حتى الآن',
    nowBullets: [
      'قيادة مواءمة خارطة الطريق عبر فرق دولية متعددة وتجربة المنصة الشاملة',
      'تطوير تدفقات التحليلات والاستبيانات المدعومة بالذكاء الاصطناعي وحوكمة نظام التصميم',
      'الربط المباشر بين أبحاث المستخدمين وأصحاب المصلحة والتنفيذ الهندسي الرشيق',
    ],

    careerHeading: 'المسار المهني',
    careerEntries: [
      {
        role: 'مالك منتج ومصمم',
        company: 'Webropol · هلسنكي',
        period: '2023 – حتى الآن',
        impact: 'ملكية المنصة، التنسيق بين الفرق الدولية، وتكامل التحليلات الذكية.',
      },
      {
        role: 'مصمم منتجات أول',
        company: 'Reslink Solutions · إسبو',
        period: '2016 – 2023 · 7 سنوات',
        impact: 'تصميم منظومات SaaS وتطبيقات العمليات الميدانية لعملاء المؤسسات عالمياً.',
      },
      {
        role: 'مصمم واجهات وتجربة المستخدم',
        company: 'Reslink Solutions · هلسنكي',
        period: '2014 – 2016 · سنتان',
        impact: 'تأسيس أنماط تجربة الجوال وحلقات اختبار قابلية الاستخدام ومكتبات المكونات.',
      },
    ],

    capabilitiesHeading: 'الركائز الأساسية',
    capabilities: [
      { title: 'استراتيجية وملكية المنتج', desc: 'خرائط طريق مبنية على النتائج، مفاضلات الامتثال، ومواءمة الفرق.', icon: 'lightbulb' },
      { title: 'هندسة تجربة الذكاء الاصطناعي', desc: 'توثيق المصادر، مستويات استقلالية الوكلاء، وتصميم الثقة.', icon: 'auto_awesome' },
      { title: 'أنظمة تصميم متعددة المظاهر', desc: 'رموز دلالية، توافق WCAG 2.2 AA، ودعم أصيل للعربية RTL.', icon: 'palette' },
      { title: 'النمذجة البرمجية المتقدمة', desc: 'بناء تطبيقات تفاعلية بـ Next.js وReact وTypeScript بمستوى الإنتاج.', icon: 'code' },
    ],

    stackHeading: 'الأدوات والتقنيات',
    stackGroups: [
      { label: 'المنتج والاكتشاف', items: ['Jira', 'Confluence', 'Linear', 'Maze', 'Dovetail', 'Amplitude'] },
      { label: 'التصميم والأنظمة', items: ['Figma', 'Tokens Studio', 'FigJam', 'Storybook', 'WCAG 2.2 / axe'] },
      { label: 'الهندسة والذكاء الاصطناعي', items: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind v4', 'Claude / OpenAI / Gemini'] },
    ],

    spokenHeading: 'لغات العمل',
    spokenLanguages: [
      { code: 'AR', name: 'العربية', level: 'اللغة الأم' },
      { code: 'EN', name: 'English', level: 'إتقان تنفيذي يومي' },
      { code: 'FI', name: 'Suomi', level: 'مستوى أساسي' },
    ],

    editorialKicker: '04 · المقالات والبودكاست',
    editorialTitle: 'مقالات وحلقات بودكاست حول الحكم البشري في عصر الذكاء الاصطناعي.',
    featuredArticleBadge: 'مقال مميز',
    featuredArticleCta: 'اقرأ المقال كاملاً',
    allArticlesCta: 'تصفح جميع المقالات',

    featuredAudioBadge: 'سرد صوتي · مشغل مصغر مستمر',
    featuredAudioDesc:
      'ابدأ الاستماع من هنا وواصل التصفح بحرية عبر المشغل الصوتي العائم أسفل الشاشة أثناء استكشاف المشاريع.',
    playAudioCta: 'شغّل الحلقة الآن',
    pauseAudioCta: 'إيقاف مؤقت',
    openAudioStudioCta: 'افتح الاستوديو الصوتي',

    endorsementsKicker: '05 · التوصيات المهنية',
    contactTitle: 'هل تبني منتج ذكاء اصطناعي طموحاً أو تطوّر نظام تصميم مؤسسي؟',
    contactBody:
      'سواء للنقاش حول قيادة المنتجات، هندسة تجارب المنصات المتعددة، أو فرص التعاون الاستراتيجي — يسعدني التواصل معك.',
    contactLinkedin: 'تواصل عبر LinkedIn',
    contactDesignSystem: 'استكشف نظام تصميم Alux',
  },
  fa: {
    heroEyebrow: 'علی الزهیری · راهبرد محصول × تجربه کاربری بومی هوش مصنوعی × سیستم‌های طراحی',
    heroTitlePre: 'تبدیل سیستم‌های پیچیدهٔ سازمانی و هوش مصنوعی به ',
    heroTitleHighlight: 'محصولاتی که مردم به آن‌ها اعتماد می‌کنند',
    heroTitlePost: '.',
    heroDescription:
      'من مالکیت محصول، معماری سیستم‌های طراحی و مهندسی چندپلتفرمی را به هم پیوند می‌دهم و تجربه‌های دیجیتال آرام و قابل‌اندازه‌گیری را بر روی iOS، Android و وب تحویل می‌دهم.',
    ctaPrimary: 'مشاهدهٔ منتخب کارها',
    ctaPrototypes: 'آزمودن نمونه‌های زنده',
    portraitRole: 'مالک محصول و رهبر طراحی',
    portraitLocation: 'هلسینکی، فنلاند',
    portraitCaption: '3 اکوسیستم موبایل دوسیستم‌عاملی · میزکارهای دسکتاپ · WCAG 2.2 AA',

    flagshipKicker: '01 · اکوسیستم‌های محصول تعاملی',
    flagshipTitle: 'فقط مطالعهٔ موردی نخوانید؛ اپلیکیشن‌های زنده را امتحان کنید.',
    flagshipSubtitle:
      'میان سه اکوسیستم شاخص جابه‌جا شوید که با iOS 26 Liquid Glass، Android 16 Material 3 Expressive و فضاهای کاری سازمانی دسکتاپ ساخته شده‌اند.',
    flagshipReadCase: 'خواندن مطالعهٔ موردی',
    flagshipTryApp: 'باز کردن در استودیو',
    flagships: [
      {
        id: 'workflow',
        kicker: 'همکاری سازمانی · 3 پلتفرم',
        title: 'پلتفرم گردش کار و پورتال همکاری',
        thesis:
          'یک مرکز کاری یکپارچه شامل خلاصهٔ صبحگاهی هوش مصنوعی، رصد سرعت اسپرینت، حاکمیت فضای کاری و یک پورتال کامل مدیریت دسکتاپ با گزارش‌های ممیزی Copilot.',
        caseStudyHref: '/portfolio/workflow',
        coverImage: '/images/portfolio/workflow/cover.jpg',
        metrics: [
          { value: '92%', label: 'پذیرش دستیار هوشمند' },
          { value: '3 OS', label: 'iOS · Android · Web' },
          { value: '-38%', label: 'زمان بازبینی طراحی' },
        ],
        highlights: [
          'دستیار هوشمند منبع‌دار با اولویت‌بندی فوری کارهای عقب‌افتاده تنها با یک ضربه',
          'پورتال کامل دسکتاپ با نوار فرمان Cmd+K، مدیریت دسترسی‌ها و قواعد هشدار',
          'هماهنگی بصری و حرکتی بومی میان iOS 26 Liquid Glass و Android 16 M3 Expressive',
        ],
        platforms: [
          { id: 'web', label: 'پورتال دسکتاپ', badge: 'اپ وب', href: '/portfolio/workflow/admin', icon: 'laptop_windows' },
          { id: 'ios', label: 'اپ iOS 26', badge: 'Liquid Glass', href: '/mobile/workflow/ios', icon: 'ios', external: true },
          { id: 'android', label: 'اپ Android 16', badge: 'M3 Expressive', href: '/mobile/workflow/android', icon: 'android', external: true },
        ],
      },
      {
        id: 'market',
        kicker: 'فین‌تک · هوش مصنوعی منبع‌دار',
        title: 'پلتفرم هوش بازارهای مالی',
        thesis:
          'یک ایستگاه پژوهش مالی موبایل با خلاصهٔ سود مستند به منابع رسمی، نمودارهای تعاملی و هشدارهای فوری به زبان طبیعی.',
        caseStudyHref: '/portfolio/market-intelligence',
        coverImage: '/images/portfolio/market/market-intellegence.jpg',
        metrics: [
          { value: '100%', label: 'پاسخ‌های مستند به منبع' },
          { value: '<1.8s', label: 'تولید خلاصهٔ مالی' },
          { value: '4.9★', label: 'امتیاز تحلیلگران' },
        ],
        highlights: [
          'هر نتیجه‌گیری هوشمند مستقیماً به گزارش‌های افشا و متن تماس‌های سود پیوند دارد',
          'نمودارهای قیمتی تعاملی چندبازه‌ای با اعداد هم‌عرض و دقیق',
          'سازندهٔ هشدار هوشمند که حرکت قیمت را با تحلیل لحن افشاهای مالی ترکیب می‌کند',
        ],
        platforms: [
          { id: 'ios', label: 'ایستگاه iOS 26', badge: 'Liquid Glass', href: '/mobile/market-intelligence/ios', icon: 'ios', external: true },
          { id: 'android', label: 'ایستگاه Android 16', badge: 'M3 Expressive', href: '/mobile/market-intelligence/android', icon: 'android', external: true },
        ],
      },
      {
        id: 'jobseeking',
        kicker: 'هوش مصرفی · تطبیق توضیح‌پذیر',
        title: 'مربی مسیر شغلی و جویای کار',
        thesis:
          'یک اپلیکیشن شفاف برای کشف شغل که دلیل درصد تطابق را توضیح می‌دهد («چرا 94%؟») و مربی هوشمند رزومه و مصاحبهٔ آزمایشی را همراه دارد.',
        caseStudyHref: '/portfolio/jobseeking',
        coverImage: '/images/portfolio/jobseeking/cover.jpg',
        metrics: [
          { value: '94%', label: 'شفافیت تطابق' },
          { value: '3.2×', label: 'سرعت ارسال درخواست' },
          { value: '2 OS', label: 'تجربهٔ بومی' },
        ],
        highlights: [
          'تفکیک روشن تطابق مهارت، فاصله، ساعت کاری و حقوق مورد انتظار',
          'ارسال سریع درخواست با یک ضربه و نامهٔ پوششی شخصی‌سازی‌شدهٔ قابل ویرایش',
          'حالت مصاحبهٔ آزمایشی تعاملی و بازبینی فوری رزومه',
        ],
        platforms: [
          { id: 'ios', label: 'اپ iOS 26', badge: 'Liquid Glass', href: '/mobile/jobseeking/ios', icon: 'ios', external: true },
          { id: 'android', label: 'اپ Android 16', badge: 'M3 Expressive', href: '/mobile/jobseeking/android', icon: 'android', external: true },
        ],
      },
    ],

    strategicKicker: '02 · راهبرد، حاکمیت و تجربه کاربری هوش مصنوعی',
    strategicTitle: 'مطالعه‌های عمیق در مبادلات محصول، سیستم‌های طراحی و عامل‌های هوشمند.',
    strategicSubtitle:
      'هر مطالعه چارچوب تصمیم‌گیری اجرایی را با شبیه‌ساز تعاملی یا آزمایشگاه بازرسی زنده ترکیب می‌کند.',
    strategicViewAll: 'مشاهدهٔ همهٔ مطالعه‌های موردی (11)',
    strategicItems: [
      {
        slug: '/portfolio/healthcare-prioritization',
        kicker: 'مالکیت محصول · حوزهٔ سلامت',
        title: 'اولویت‌بندی محصول در حوزهٔ سلامت',
        summary: 'توازن میان انطباق پزشکی، بدهی فنی و رشد درآمد، همراه با شبیه‌ساز تعاملی مبادلات و ارائهٔ اجرایی.',
        badge: 'شبیه‌ساز تعاملی',
        icon: 'verified',
      },
      {
        slug: '/portfolio/accessibility',
        kicker: 'سیستم‌های طراحی · فراگیری',
        title: 'سیستم طراحی فراگیر (WCAG 2.2)',
        summary: 'پایه‌گذاری توکن‌های طراحی، مدیریت فوکوس و پشتیبانی چندزبانه با معیارهای دسترس‌پذیری از همان روز نخست.',
        badge: 'مطالعهٔ سیستمی',
        icon: 'accessibility_new',
      },
      {
        slug: '/portfolio/promptforge',
        kicker: 'ابزارهای طراحی هوشمند · استودیوی دسکتاپ',
        title: 'استودیوی دسکتاپ PromptForge',
        summary: 'فضای کاری که پرامپت‌های ساخت‌یافته را به رابط‌های کاربری متصل به توکن‌های سیستم طراحی تبدیل می‌کند.',
        badge: 'آزمایشگاه زندهٔ دسکتاپ',
        icon: 'auto_awesome',
      },
      {
        slug: '/portfolio/axiom',
        kicker: 'توکن‌های طراحی هوشمند · حاکمیت خودکار',
        title: 'سیستم طراحی Axiom مبتنی بر هوش مصنوعی',
        summary: 'به‌کارگیری هوش مصنوعی در نام‌گذاری توکن‌ها، بررسی کنتراست و پیشنهاد خودکار اصلاحات دسترس‌پذیری.',
        badge: 'بازرس تعاملی',
        icon: 'token',
      },
      {
        slug: '/portfolio/delegate',
        kicker: 'عامل‌های هوشمند · اعتماد و کنترل',
        title: 'Delegate: طراحی اعتماد در جریان‌های عاملی',
        summary: 'طراحی سطوح استقلال، اقدام‌های قابل بازگشت و شفافیت برای عامل‌های چندمرحله‌ای.',
        badge: 'مطالعهٔ تجربه کاربری هوش مصنوعی',
        icon: 'smart_toy',
      },
      {
        slug: '/portfolio/game-strategy',
        kicker: 'راهبرد کمی · نگهداشت کاربر',
        title: 'راهبرد توسعه و عرضهٔ بازی',
        summary: 'مدل‌سازی اقتصاد بازی، پرسونای بازیکنان و برنامهٔ عرضهٔ مبتنی بر داده.',
        badge: 'مطالعهٔ راهبردی',
        icon: 'rocket_launch',
      },
    ],

    ledgerKicker: '03 · رهبری و شیوهٔ کار',
    ledgerTitle: 'بیش از یک دهه محصول‌سازی در جایی که راهبرد، طراحی و کد به هم می‌رسند.',
    aboutHeading: 'از دمشق تا هلسینکی؛ ساختن وضوح در سیستم‌های پیچیده',
    aboutParagraphs: [
      'نرم‌افزار سازمانی به‌ندرت از کمبود قابلیت شکست می‌خورد؛ شکست آن وقتی است که پیچیدگی از توان درک انسان فراتر برود. کار من تبدیل جریان‌های سنگین و قابلیت‌های هوش مصنوعی به محصولاتی آرام و روشن است.',
      'از آنجا که مدیریت محصول، سیستم‌های طراحی و مهندسی رابط کاربری را یکجا انجام می‌دهم، نقشه‌های راه اجرایی را مستقیماً به نمونه‌ها و محصولات بسیار قابل‌اتکا تبدیل می‌کنم.',
    ],
    nowBadge: 'نقش رهبری کنونی',
    nowRole: 'مالک محصول و طراح ارشد',
    nowCompany: 'Webropol · هلسینکی',
    nowPeriod: '2023 – اکنون',
    nowBullets: [
      'رهبری همسوسازی نقشهٔ راه میان تیم‌های بین‌المللی و تجربهٔ سراسری پلتفرم',
      'توسعهٔ جریان‌های تحلیل و نظرسنجی مبتنی بر هوش مصنوعی و حاکمیت سیستم طراحی',
      'پیوند مستقیم پژوهش کاربران و ذی‌نفعان با اجرای مهندسی چابک',
    ],

    careerHeading: 'مسیر حرفه‌ای',
    careerEntries: [
      {
        role: 'مالک محصول و طراح',
        company: 'Webropol · هلسینکی',
        period: '2023 – اکنون',
        impact: 'مالکیت پلتفرم، هماهنگی میان تیم‌های بین‌المللی و یکپارچه‌سازی تحلیل هوشمند.',
      },
      {
        role: 'طراح ارشد محصول',
        company: 'Reslink Solutions · اسپو',
        period: '2016 – 2023 · 7 سال',
        impact: 'طراحی اکوسیستم‌های SaaS و اپلیکیشن‌های عملیات میدانی برای مشتریان سازمانی در سراسر جهان.',
      },
      {
        role: 'طراح رابط و تجربه کاربری',
        company: 'Reslink Solutions · هلسینکی',
        period: '2014 – 2016 · 2 سال',
        impact: 'پایه‌گذاری الگوهای تجربهٔ موبایل، چرخه‌های آزمون قابلیت استفاده و کتابخانه‌های مؤلفه.',
      },
    ],

    capabilitiesHeading: 'ستون‌های اصلی',
    capabilities: [
      { title: 'راهبرد و مالکیت محصول', desc: 'نقشه‌های راه نتیجه‌محور، مبادلات انطباق و همسوسازی تیم‌ها.', icon: 'lightbulb' },
      { title: 'معماری تجربه کاربری هوش مصنوعی', desc: 'منبع‌دهی، سطوح استقلال عامل‌ها و طراحی اعتماد.', icon: 'auto_awesome' },
      { title: 'سیستم‌های طراحی چندظاهری', desc: 'توکن‌های معنایی، انطباق با WCAG 2.2 AA و پشتیبانی بومی از RTL.', icon: 'palette' },
      { title: 'نمونه‌سازی پیشرفتهٔ برنامه‌نویسی', desc: 'ساخت اپلیکیشن‌های تعاملی با Next.js، React و TypeScript در سطح تولید.', icon: 'code' },
    ],

    stackHeading: 'ابزارها و فناوری‌ها',
    stackGroups: [
      { label: 'محصول و کشف', items: ['Jira', 'Confluence', 'Linear', 'Maze', 'Dovetail', 'Amplitude'] },
      { label: 'طراحی و سیستم‌ها', items: ['Figma', 'Tokens Studio', 'FigJam', 'Storybook', 'WCAG 2.2 / axe'] },
      { label: 'مهندسی و هوش مصنوعی', items: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind v4', 'Claude / OpenAI / Gemini'] },
    ],

    spokenHeading: 'زبان‌های کاری',
    spokenLanguages: [
      { code: 'AR', name: 'العربية', level: 'زبان مادری' },
      { code: 'EN', name: 'English', level: 'تسلط حرفه‌ای روزمره' },
      { code: 'FI', name: 'Suomi', level: 'سطح مقدماتی' },
    ],

    editorialKicker: '04 · مقالات و پادکست',
    editorialTitle: 'مقاله‌ها و قسمت‌های پادکست دربارهٔ قضاوت انسانی در عصر هوش مصنوعی.',
    featuredArticleBadge: 'مقالهٔ ویژه',
    featuredArticleCta: 'خواندن کامل مقاله',
    allArticlesCta: 'مرور همهٔ مقالات',

    featuredAudioBadge: 'روایت صوتی · پخش‌کنندهٔ کوچک پایدار',
    featuredAudioDesc:
      'گوش دادن را از اینجا شروع کنید و با پخش‌کنندهٔ شناور پایین صفحه، آزادانه پروژه‌ها را مرور کنید.',
    playAudioCta: 'پخش همین حالا',
    pauseAudioCta: 'توقف',
    openAudioStudioCta: 'باز کردن استودیوی صوتی',

    endorsementsKicker: '05 · توصیه‌های حرفه‌ای',
    contactTitle: 'در حال ساخت یک محصول جاه‌طلبانهٔ هوش مصنوعی یا توسعهٔ یک سیستم طراحی سازمانی هستید؟',
    contactBody:
      'چه برای گفت‌وگو دربارهٔ رهبری محصول، معماری تجربه‌های چندپلتفرمی یا فرصت‌های همکاری راهبردی، خوشحال می‌شوم با شما در تماس باشم.',
    contactLinkedin: 'ارتباط از طریق LinkedIn',
    contactDesignSystem: 'کاوش سیستم طراحی Alux',
  },
  sv,
  de,
  es,
  da,
};
