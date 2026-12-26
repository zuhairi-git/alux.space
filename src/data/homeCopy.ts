import type { Locale } from '../i18n';
import sv from '../locales/sv/home';
import de from '../locales/de/home';
import es from '../locales/es/home';
import da from '../locales/da/home';

/**
 * The words of Home and of the index of works, per language. Read on the
 * server only. `==phrase==` takes the accent colour (see src/utils/marked.tsx).
 */
export interface HomeLocaleCopy {
  name: string;
  /** What Ali does, after the name. Only the specimen page (/design/typography) shows it. */
  statement: string;

  /** In front of the door. */
  door: {
    /** Where Ali lives. It follows the name. */
    place: string;
    /** Two lines, divided by a line break. The promise is marked. */
    headline: string;
    body: string;
    action: string;
    /** Small, under the door. */
    follow: string;
    scroll: string;
  };
  /** The index on the sky: one short line for each work, by its slug. */
  work: { eyebrow: string; title: string; line: string; entries: Record<HomeWork, string> };
  path: { title: string };
  /** What the path marker calls the stops of the page, and itself. */
  stops: { label: string; door: string; work: string; path: string; room: string; shore: string };

  works: WorksCopy;

  /** The large sentence in the room. */
  complexity: string;
  careerHeading: string;
  /** Newest first: the first entry is the current role. */
  career: { role: string; company: string; period: string; points: string[] }[];
  about: string[];

  capabilitiesHeading: string;
  capabilities: { title: string; desc: string }[];
  stackHeading: string;
  stackGroups: { label: string; items: string[] }[];
  spokenHeading: string;
  spokenLanguages: { code: string; name: string; level: string }[];

  editorialTitle: string;
  allArticlesCta: string;
  playAudioCta: string;
  pauseAudioCta: string;
  openAudioStudioCta: string;

  /** The closing question, answered by the LinkedIn link. */
  contactTitle: string;
  contactLinkedin: string;
}

/** The works that Home shows, in this order. */
export const HOME_WORKS = ['market-intelligence', 'healthcare-prioritization', 'delegate', 'jobseeking'] as const;
export type HomeWork = (typeof HOME_WORKS)[number];

/** The index of works on the portfolio page. Home borrows two of its links. */
export interface WorksCopy {
  /** The filters. */
  groups: { all: string; flagship: string; strategy: string; games: string };
  find: string;
  findHint: string;
  viewAll: string;
  readCase: string;
  inBrowser: string;
  /** Platforms that have a word in each language; iOS, Android and Windows do not. */
  platforms: { web: string; desktop: string; mobile: string };
  /** Link to a running prototype, by its platform. */
  prototypes: { web: string; ios: string; android: string };
  /** One large sentence beside the screens, for the projects that have room for it. */
  keyLines: { 'market-intelligence': string; jobseeking: string };
}

export const HOME_COPY: Record<Locale, HomeLocaleCopy> = {
  en: {
    name: 'Ali Al-Zuhairi',
    statement: 'is a ==product owner and design leader== in Helsinki, turning complex enterprise & AI systems into ==products people trust.==',
    door: {
      place: 'Helsinki',
      headline: 'Products\npeople\n==trust.==',
      body: 'Product owner and design leader. I turn complex enterprise and AI systems into calm, legible products.',
      action: 'See the work',
      follow: 'Follow the light.',
      scroll: 'Scroll to walk',
    },
    work: {
      eyebrow: 'Selected work',
      title: 'Built for real complexity.',
      line: 'Where a wrong answer costs money, health, trust or a job.',
      entries: {
        'market-intelligence': 'Research where every claim has its source.',
        'healthcare-prioritization': 'Rules, tech debt and revenue on one scale.',
        delegate: 'AI agents you can slow down, stop and check.',
        jobseeking: 'Local job search that says why a job fits.',
      },
    },
    path: { title: 'From Damascus to Helsinki.' },
    stops: { label: 'The path through this page', door: 'The door', work: 'The work', path: 'The way here', room: 'The room', shore: 'The far shore' },

    works: {
      groups: { all: 'All', flagship: 'Products', strategy: 'Strategy and AI', games: 'Games' },
      find: 'Find',
      findHint: 'a name or a subject',
      viewAll: 'All {{count}} case studies',
      readCase: 'Read case study',
      inBrowser: 'In the browser',
      platforms: { web: 'Web', desktop: 'Desktop', mobile: 'Mobile' },
      prototypes: { web: 'Desktop Portal', ios: 'iOS 26 App', android: 'Android 16 App' },
      keyLines: {
        'market-intelligence': 'Every AI summary ==links directly to filings & earnings call transcripts==',
        jobseeking: 'Explainable fit breakdown ==across skills, commute radius, shift availability & pay==',
      },
    },
    complexity: 'Great enterprise software rarely fails for lack of features; it fails when ==complexity outgrows human comprehension.==',
    careerHeading: 'Career',
    career: [
      {
        role: 'Product Owner & Senior Designer',
        company: 'Webropol · Helsinki',
        period: '2023 – Present',
        points: [
          'Leading international multi-team backlog alignment & end-to-end platform UX',
          'Driving AI-assisted survey, analytics, and design-system governance across products',
          'Bridging discovery research, executive stakeholders, and agile engineering delivery',
        ],
      },
      {
        role: 'Senior Product Designer',
        company: 'Reslink Solutions · Espoo',
        period: '2016 – 2023 · 7 yrs',
        points: ['Designed enterprise B2B field-operations mobile & web SaaS suites across global clients.'],
      },
      {
        role: 'UI/UX Designer',
        company: 'Reslink Solutions · Helsinki',
        period: '2014 – 2016 · 2 yrs',
        points: ['Established mobile UX patterns, usability testing loops, and foundational component libraries.'],
      },
    ],
    about: [
      'My work focuses on turning dense workflows, compliance constraints, and probabilistic AI capabilities into calm, legible systems.',
      'Because I operate fluently across product management, design systems, and frontend architecture, I bridge executive roadmaps directly into testable, production-grade software.',
    ],
    capabilitiesHeading: 'Core capabilities',
    capabilities: [
      { title: 'Product Strategy & Ownership', desc: 'Outcome roadmaps, RICE/compliance trade-offs & stakeholder alignment.' },
      { title: 'AI-Native UX Architecture', desc: 'Grounded citations, agentic autonomy tiers, copilot ergonomics & evals.' },
      { title: 'Multi-Theme Design Systems', desc: 'Semantic CSS tokens, WCAG 2.2 AA governance & RTL multi-script parity.' },
      {
        title: 'High-Fidelity Code Prototyping',
        desc: 'Next.js, React, TypeScript & Tailwind prototypes indistinguishable from production.',
      },
    ],
    stackHeading: 'Tools',
    stackGroups: [
      { label: 'Product & Discovery', items: ['Jira', 'Confluence', 'Linear', 'Maze', 'Dovetail', 'Amplitude'] },
      { label: 'Design & Systems', items: ['Figma', 'Tokens Studio', 'FigJam', 'Storybook', 'WCAG 2.2 / axe'] },
      { label: 'Engineering & AI', items: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind v4', 'Claude / OpenAI / Gemini'] },
    ],
    spokenHeading: 'Working languages',
    spokenLanguages: [
      { code: 'en', name: 'English', level: 'Executive & Daily' },
      { code: 'fi', name: 'Suomi', level: 'Basic' },
      { code: 'ar', name: 'العربية', level: 'Native Fluency' },
    ],
    editorialTitle: 'Articles and podcast episodes on human judgment in the AI era.',
    allArticlesCta: 'Browse all articles',
    playAudioCta: 'Play the episode',
    pauseAudioCta: 'Pause',
    openAudioStudioCta: 'Open the audio studio',
    contactTitle: 'Building an ambitious AI product or scaling a design system?',
    contactLinkedin: 'Connect on LinkedIn',
  },

  fi: {
    name: 'Ali Al-Zuhairi',
    statement: 'on Helsingissä toimiva ==tuoteomistaja ja muotoilujohtaja==, joka muuttaa monimutkaiset yritys- ja tekoäly\u00ADjärjestelmät ==tuotteiksi, joihin luotetaan.==',
    door: {
      place: 'Helsinki',
      headline: 'Tuotteita,\njoihin\n==luotetaan.==',
      body: 'Tuoteomistaja ja muotoilujohtaja. Teen monimutkaisista yritys- ja tekoälyjärjestelmistä rauhallisia, selkeitä tuotteita.',
      action: 'Katso työt',
      follow: 'Seuraa valoa.',
      scroll: 'Vieritä ja kävele',
    },
    work: {
      eyebrow: 'Valittuja töitä',
      title: 'Tehty aitoon monimutkaisuuteen.',
      line: 'Kun väärä vastaus maksaa rahaa, terveyttä tai työpaikan.',
      entries: {
        'market-intelligence': 'Analyysi, jossa joka väitteellä on lähde.',
        'healthcare-prioritization': 'Säädökset, tekninen velka ja tuotot vaa’alla.',
        delegate: 'Agentteja, joita voi hidastaa ja pysäyttää.',
        jobseeking: 'Työnhakua, joka kertoo, miksi työ sopii.',
      },
    },
    path: { title: 'Damaskoksesta Helsinkiin.' },
    stops: { label: 'Reitti tämän sivun läpi', door: 'Ovi', work: 'Työt', path: 'Matka tänne', room: 'Huone', shore: 'Vastaranta' },

    works: {
      groups: { all: 'Kaikki', flagship: 'Tuotteet', strategy: 'Strategia ja tekoäly', games: 'Pelit' },
      find: 'Etsi',
      findHint: 'nimi tai aihe',
      viewAll: 'Katso kaikki {{count}} tapaustutkimusta',
      readCase: 'Lue tapaustutkimus',
      inBrowser: 'Selaimessa',
      platforms: { web: 'Web', desktop: 'Työpöytä', mobile: 'Mobiili' },
      prototypes: { web: 'Työpöytäportaali', ios: 'iOS 26 -sovellus', android: 'Android 16 -sovellus' },
      keyLines: {
        'market-intelligence': 'Jokainen tekoälytiivistelmä kytkeytyy ==suoraan tilinpäätöksiin ja tulosraportteihin==',
        jobseeking: 'Selkeä erittely ==osaamisen, työmatkan, vuorojen ja palkkatason== yhteensopivuudesta',
      },
    },
    complexity: 'Vaativat yritysohjelmistot harvoin kaatuvat ominaisuuksien puutteeseen, vaan ==hallitsemattomaan monimutkaisuuteen.==',
    careerHeading: 'Urapolku',
    career: [
      {
        role: 'Product Owner & Senior Designer',
        company: 'Webropol · Helsinki',
        period: '2023 – Nykyhetki',
        points: [
          'Kansainvälisten tuotekehitystiimien ohjaus ja kokonaisvaltainen alusta-UX',
          'Tekoälyavusteisten analytiikka- ja kyselytyönkulkujen sekä design systemin johtaminen',
          'Käyttäjätutkimuksen, liiketoimintajohdon ja ketterän kehityksen yhdistäminen',
        ],
      },
      {
        role: 'Senior Product Designer',
        company: 'Reslink Solutions · Espoo',
        period: '2016 – 2023 · 7 v',
        points: ['Kansainvälisten B2B-mobiili- ja web-SaaS-ratkaisujen kokonaisvaltainen suunnittelu.'],
      },
      {
        role: 'UI/UX Designer',
        company: 'Reslink Solutions · Helsinki',
        period: '2014 – 2016 · 2 v',
        points: ['Mobiilikäyttöliittymämallien, käytettävyystestauksen ja komponenttikirjastojen perusta.'],
      },
    ],
    about: [
      'Työni ydin on muuttaa tiukat vaatimukset ja tekoälyn mahdollisuudet rauhallisiksi ja ymmärrettäviksi tuotteiksi.',
      'Koska toimin sujuvasti tuotehallinnan, suunnittelujärjestelmien ja frontend-kehityksen välillä, vien strategiset tiekartat suoraan testattaviksi tuotteiksi.',
    ],
    capabilitiesHeading: 'Ydinosaaminen',
    capabilities: [
      { title: 'Tuotestrategia & Omistajuus', desc: 'Vaikuttavuustiekartat, priorisointimallit ja sidosryhmäjohtaminen.' },
      { title: 'AI-natiivi UX-arkkitehtuuri', desc: 'Lähdeviitteet, agenttien autonomiatasot ja luotettavat tekoälykokemukset.' },
      { title: 'Moniteemaiset Design Systemit', desc: 'Semanttiset CSS-tokenit, WCAG 2.2 AA ja RTL-monikielisyys.' },
      { title: 'Koodipohjainen Prototypointi', desc: 'Next.js-, React- ja TypeScript-prototyypit tuotantolaatuisella viimeistelyllä.' },
    ],
    stackHeading: 'Työkalut & Teknologiat',
    stackGroups: [
      { label: 'Tuote & Tutkimus', items: ['Jira', 'Confluence', 'Linear', 'Maze', 'Dovetail', 'Amplitude'] },
      { label: 'Muotoilu & Järjestelmät', items: ['Figma', 'Tokens Studio', 'FigJam', 'Storybook', 'WCAG 2.2 / axe'] },
      { label: 'Kehitys & Tekoäly', items: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind v4', 'Claude / OpenAI / Gemini'] },
    ],
    spokenHeading: 'Työkielet',
    spokenLanguages: [
      { code: 'en', name: 'English', level: 'Johtamis- ja työkieli' },
      { code: 'fi', name: 'Suomi', level: 'Perustaso' },
      { code: 'ar', name: 'العربية', level: 'Äidinkieli' },
    ],
    editorialTitle: 'Artikkeleita ja podcast-jaksoja ihmisen harkintakyvystä tekoälyn aikakaudella.',
    allArticlesCta: 'Selaa kaikkia artikkeleita',
    playAudioCta: 'Toista jakso nyt',
    pauseAudioCta: 'Keskeytä toisto',
    openAudioStudioCta: 'Avaa äänistudio',
    contactTitle: 'Rakennatko kunnian\u00ADhimoista tekoälytuotetta tai skaalautuvaa suunnittelu\u00ADjärjestelmää?',
    contactLinkedin: 'Verkostoidu LinkedInissä',
  },

  ar: {
    name: 'علي الزهيري',
    statement: '==مالك منتج وقائد تصميم== في هلسنكي، يحوّل أنظمة المؤسسات والذكاء الاصطناعي المعقدة إلى ==منتجات يثق بها الناس.==',
    door: {
      place: 'هلسنكي',
      headline: 'منتجات\nتستحق\n==الثقة.==',
      body: 'مالك منتج وقائد تصميم. أحوّل أنظمة المؤسسات والذكاء الاصطناعي المعقدة إلى منتجات هادئة وواضحة.',
      action: 'شاهد الأعمال',
      follow: 'اتبع الضوء.',
      scroll: 'مرّر لتمشي',
    },
    work: {
      eyebrow: 'أعمال مختارة',
      title: 'صُمّمت لتعقيد حقيقي.',
      line: 'حيث تكلّف الإجابة الخاطئة مالاً أو صحةً أو ثقةً أو وظيفة.',
      entries: {
        'market-intelligence': 'أبحاث مالية يرتبط فيها كل استنتاج بمصدره.',
        'healthcare-prioritization': 'الامتثال والدين التقني والإيرادات، في ميزان واحد.',
        delegate: 'وكلاء أذكياء يمكنك إبطاؤهم وإيقافهم ومراجعتهم.',
        jobseeking: 'بحث محلي عن عمل يشرح لماذا تناسبك الوظيفة.',
      },
    },
    path: { title: 'من دمشق إلى هلسنكي.' },
    stops: { label: 'المسار عبر هذه الصفحة', door: 'الباب', work: 'الأعمال', path: 'الطريق إلى هنا', room: 'الغرفة', shore: 'الضفة الأخرى' },

    works: {
      groups: { all: 'الكل', flagship: 'المنتجات', strategy: 'الاستراتيجية والذكاء الاصطناعي', games: 'الألعاب' },
      find: 'ابحث',
      findHint: 'عن اسم أو موضوع',
      viewAll: 'استعرض جميع دراسات الحالة ({{count}})',
      readCase: 'اقرأ دراسة الحالة',
      inBrowser: 'في المتصفح',
      platforms: { web: 'الويب', desktop: 'سطح المكتب', mobile: 'الجوال' },
      prototypes: { web: 'البوابة المكتبية', ios: 'تطبيق iOS 26', android: 'تطبيق Android 16' },
      keyLines: {
        'market-intelligence': 'كل استنتاج ذكي مرتبط ==مباشرة بتقارير الإفصاح ومحاضر مكالمات الأرباح==',
        jobseeking: 'تحليل واضح لتوافق ==المهارات والمسافة وأوقات العمل والأجر المتوقع==',
      },
    },
    complexity: 'نادراً ما تفشل برمجيات المؤسسات بسبب نقص المزايا؛ بل تفشل عندما ==يتجاوز التعقيد قدرة الإنسان على الاستيعاب.==',
    careerHeading: 'المسار المهني',
    career: [
      {
        role: 'مالك منتج ومصمم أول',
        company: 'Webropol · هلسنكي',
        period: '2023 – حتى الآن',
        points: [
          'قيادة مواءمة خارطة الطريق عبر فرق دولية متعددة وتجربة المنصة الشاملة',
          'تطوير تدفقات التحليلات والاستبيانات المدعومة بالذكاء الاصطناعي وحوكمة نظام التصميم',
          'الربط المباشر بين أبحاث المستخدمين وأصحاب المصلحة والتنفيذ الهندسي الرشيق',
        ],
      },
      {
        role: 'مصمم منتجات أول',
        company: 'Reslink Solutions · إسبو',
        period: '2016 – 2023 · 7 سنوات',
        points: ['تصميم منظومات SaaS وتطبيقات العمليات الميدانية لعملاء المؤسسات عالمياً.'],
      },
      {
        role: 'مصمم واجهات وتجربة المستخدم',
        company: 'Reslink Solutions · هلسنكي',
        period: '2014 – 2016 · سنتان',
        points: ['تأسيس أنماط تجربة الجوال وحلقات اختبار قابلية الاستخدام ومكتبات المكونات.'],
      },
    ],
    about: [
      'يرتكز عملي على تحويل التدفقات الكثيفة وقدرات الذكاء الاصطناعي إلى منتجات هادئة وواضحة.',
      'وبفضل عملي المتكامل عبر إدارة المنتج وأنظمة التصميم وهندسة الواجهات، أحوّل خرائط الطريق التنفيذية مباشرة إلى نماذج ومنتجات عالية الموثوقية.',
    ],
    capabilitiesHeading: 'الركائز الأساسية',
    capabilities: [
      { title: 'استراتيجية وملكية المنتج', desc: 'خرائط طريق مبنية على النتائج، مفاضلات الامتثال، ومواءمة الفرق.' },
      { title: 'هندسة تجربة الذكاء الاصطناعي', desc: 'توثيق المصادر، مستويات استقلالية الوكلاء، وتصميم الثقة.' },
      { title: 'أنظمة تصميم متعددة المظاهر', desc: 'رموز دلالية، توافق WCAG 2.2 AA، ودعم أصيل للعربية RTL.' },
      { title: 'النمذجة البرمجية المتقدمة', desc: 'بناء تطبيقات تفاعلية بـ Next.js وReact وTypeScript بمستوى الإنتاج.' },
    ],
    stackHeading: 'الأدوات والتقنيات',
    stackGroups: [
      { label: 'المنتج والاكتشاف', items: ['Jira', 'Confluence', 'Linear', 'Maze', 'Dovetail', 'Amplitude'] },
      { label: 'التصميم والأنظمة', items: ['Figma', 'Tokens Studio', 'FigJam', 'Storybook', 'WCAG 2.2 / axe'] },
      {
        label: 'الهندسة والذكاء الاصطناعي',
        items: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind v4', 'Claude / OpenAI / Gemini'],
      },
    ],
    spokenHeading: 'لغات العمل',
    spokenLanguages: [
      { code: 'ar', name: 'العربية', level: 'اللغة الأم' },
      { code: 'en', name: 'English', level: 'إتقان تنفيذي يومي' },
      { code: 'fi', name: 'Suomi', level: 'مستوى أساسي' },
    ],
    editorialTitle: 'مقالات وحلقات بودكاست حول الحكم البشري في عصر الذكاء الاصطناعي.',
    allArticlesCta: 'تصفح جميع المقالات',
    playAudioCta: 'شغّل الحلقة الآن',
    pauseAudioCta: 'إيقاف مؤقت',
    openAudioStudioCta: 'افتح الاستوديو الصوتي',
    contactTitle: 'هل تبني منتج ذكاء اصطناعي طموحاً أو تطوّر نظام تصميم مؤسسي؟',
    contactLinkedin: 'تواصل عبر LinkedIn',
  },

  fa: {
    name: 'علی الزهیری',
    statement: '==مالک محصول و رهبر طراحی== در هلسینکی است و سیستم‌های پیچیدهٔ سازمانی و هوش مصنوعی را به ==محصولاتی که مردم به آن‌ها اعتماد می‌کنند== تبدیل می‌کند.',
    door: {
      place: 'هلسینکی',
      headline: 'محصولاتی\nشایستهٔ\n==اعتماد.==',
      body: 'مالک محصول و رهبر طراحی. سیستم‌های پیچیدهٔ سازمانی و هوش مصنوعی را به محصولاتی آرام و روشن تبدیل می‌کنم.',
      action: 'دیدن کارها',
      follow: 'نور را دنبال کن.',
      scroll: 'اسکرول کن تا راه بیفتی',
    },
    work: {
      eyebrow: 'کارهای برگزیده',
      title: 'ساخته‌شده برای پیچیدگی واقعی.',
      line: 'جایی که پاسخ اشتباه به بهای پول، سلامت یا شغل تمام می‌شود.',
      entries: {
        'market-intelligence': 'پژوهشی که هر ادعای آن منبع دارد.',
        'healthcare-prioritization': 'انطباق، بدهی فنی و درآمد، کنار هم.',
        delegate: 'عامل‌هایی که می‌توانی متوقف و بازبینی کنی.',
        jobseeking: 'جست‌وجوی کاری که می‌گوید چرا یک شغل مناسب است.',
      },
    },
    path: { title: 'از دمشق تا هلسینکی.' },
    stops: { label: 'مسیر این صفحه', door: 'در', work: 'کارها', path: 'راه تا اینجا', room: 'اتاق', shore: 'ساحل روبه‌رو' },

    works: {
      groups: { all: 'همه', flagship: 'محصولات', strategy: 'راهبرد و هوش مصنوعی', games: 'بازی‌ها' },
      find: 'جست‌وجو',
      findHint: 'نام یا موضوع',
      viewAll: 'مشاهدهٔ همهٔ مطالعه‌های موردی ({{count}})',
      readCase: 'خواندن مطالعهٔ موردی',
      inBrowser: 'در مرورگر',
      platforms: { web: 'وب', desktop: 'دسکتاپ', mobile: 'موبایل' },
      prototypes: { web: 'پورتال دسکتاپ', ios: 'اپ iOS 26', android: 'اپ Android 16' },
      keyLines: {
        'market-intelligence': 'هر نتیجه‌گیری هوشمند ==مستقیماً به گزارش‌های افشا و متن تماس‌های سود== پیوند دارد',
        jobseeking: 'تفکیک روشن تطابق ==مهارت، فاصله، ساعت کاری و حقوق مورد انتظار==',
      },
    },
    complexity: 'نرم‌افزار سازمانی به‌ندرت از کمبود قابلیت شکست می‌خورد؛ شکست آن وقتی است که ==پیچیدگی از توان درک انسان فراتر برود.==',
    careerHeading: 'مسیر حرفه‌ای',
    career: [
      {
        role: 'مالک محصول و طراح ارشد',
        company: 'Webropol · هلسینکی',
        period: '2023 – اکنون',
        points: [
          'رهبری همسوسازی نقشهٔ راه میان تیم‌های بین‌المللی و تجربهٔ سراسری پلتفرم',
          'توسعهٔ جریان‌های تحلیل و نظرسنجی مبتنی بر هوش مصنوعی و حاکمیت سیستم طراحی',
          'پیوند مستقیم پژوهش کاربران و ذی‌نفعان با اجرای مهندسی چابک',
        ],
      },
      {
        role: 'طراح ارشد محصول',
        company: 'Reslink Solutions · اسپو',
        period: '2016 – 2023 · 7 سال',
        points: ['طراحی اکوسیستم‌های SaaS و اپلیکیشن‌های عملیات میدانی برای مشتریان سازمانی در سراسر جهان.'],
      },
      {
        role: 'طراح رابط و تجربه کاربری',
        company: 'Reslink Solutions · هلسینکی',
        period: '2014 – 2016 · 2 سال',
        points: ['پایه‌گذاری الگوهای تجربهٔ موبایل، چرخه‌های آزمون قابلیت استفاده و کتابخانه‌های مؤلفه.'],
      },
    ],
    about: [
      'کار من تبدیل جریان‌های سنگین و قابلیت‌های هوش مصنوعی به محصولاتی آرام و روشن است.',
      'از آنجا که مدیریت محصول، سیستم‌های طراحی و مهندسی رابط کاربری را یکجا انجام می‌دهم، نقشه‌های راه اجرایی را مستقیماً به نمونه‌ها و محصولات بسیار قابل‌اتکا تبدیل می‌کنم.',
    ],
    capabilitiesHeading: 'ستون‌های اصلی',
    capabilities: [
      { title: 'راهبرد و مالکیت محصول', desc: 'نقشه‌های راه نتیجه‌محور، مبادلات انطباق و همسوسازی تیم‌ها.' },
      { title: 'معماری تجربه کاربری هوش مصنوعی', desc: 'منبع‌دهی، سطوح استقلال عامل‌ها و طراحی اعتماد.' },
      { title: 'سیستم‌های طراحی چندظاهری', desc: 'توکن‌های معنایی، انطباق با WCAG 2.2 AA و پشتیبانی بومی از RTL.' },
      { title: 'نمونه‌سازی پیشرفتهٔ برنامه‌نویسی', desc: 'ساخت اپلیکیشن‌های تعاملی با Next.js، React و TypeScript در سطح تولید.' },
    ],
    stackHeading: 'ابزارها و فناوری‌ها',
    stackGroups: [
      { label: 'محصول و کشف', items: ['Jira', 'Confluence', 'Linear', 'Maze', 'Dovetail', 'Amplitude'] },
      { label: 'طراحی و سیستم‌ها', items: ['Figma', 'Tokens Studio', 'FigJam', 'Storybook', 'WCAG 2.2 / axe'] },
      { label: 'مهندسی و هوش مصنوعی', items: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind v4', 'Claude / OpenAI / Gemini'] },
    ],
    spokenHeading: 'زبان‌های کاری',
    spokenLanguages: [
      { code: 'ar', name: 'العربية', level: 'زبان مادری' },
      { code: 'en', name: 'English', level: 'تسلط حرفه‌ای روزمره' },
      { code: 'fi', name: 'Suomi', level: 'سطح مقدماتی' },
    ],
    editorialTitle: 'مقاله‌ها و قسمت‌های پادکست دربارهٔ قضاوت انسانی در عصر هوش مصنوعی.',
    allArticlesCta: 'مرور همهٔ مقالات',
    playAudioCta: 'پخش همین حالا',
    pauseAudioCta: 'توقف',
    openAudioStudioCta: 'باز کردن استودیوی صوتی',
    contactTitle: 'در حال ساخت یک محصول جاه‌طلبانهٔ هوش مصنوعی یا توسعهٔ یک سیستم طراحی سازمانی هستید؟',
    contactLinkedin: 'ارتباط از طریق LinkedIn',
  },

  sv,
  de,
  es,
  da,
};
