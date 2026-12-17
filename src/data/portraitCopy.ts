import type { Locale } from '../i18n';

/**
 * Copy for the interactive hero portrait (PortraitCard): the quick-facts
 * panel and the hover/tap details on the proof line. Role, company, period
 * and languages come from HOME_COPY; the proof labels are HOME_COPY's
 * `portraitCaption` split on " · ", and `proofDetails` explains each one,
 * in the same order.
 */
export interface PortraitCopy {
  /** Visible hint on the name, and the quick-facts panel's title. */
  factsTitle: string;
  close: string;
  /** "{{time}}" is the current time in Helsinki. */
  localTime: string;
  languages: string;
  experience: string;
  proofDetails: [string, string, string];
}

export const PORTRAIT_COPY: Record<Locale, PortraitCopy> = {
  en: {
    factsTitle: 'Quick facts',
    close: 'Close quick facts',
    localTime: "It's {{time}} in Helsinki",
    languages: 'Speaks',
    experience: 'Career trajectory',
    proofDetails: [
      'Workflow, Market Intelligence and Career Coach, each built as native-feeling iOS and Android apps you can try right in the browser.',
      'Dense, keyboard-first admin and analytics workbenches for enterprise teams.',
      'Built and tested to WCAG 2.2 AA: contrast, keyboard paths, screen readers and reduced motion.',
    ],
  },
  fi: {
    factsTitle: 'Pikafaktat',
    close: 'Sulje pikafaktat',
    localTime: 'Helsingissä kello on {{time}}',
    languages: 'Kielet',
    experience: 'Urapolku',
    proofDetails: [
      'Workflow, Market Intelligence ja Career Coach, kukin natiivin tuntuisena iOS- ja Android-sovelluksena, jota voi kokeilla suoraan selaimessa.',
      'Tiiviit, näppäimistölle suunnitellut hallinta- ja analytiikkatyöpöydät yritystiimeille.',
      'Rakennettu ja testattu WCAG 2.2 AA -tasolle: kontrasti, näppäimistöpolut, ruudunlukijat ja vähennetty liike.',
    ],
  },
  ar: {
    factsTitle: 'حقائق سريعة',
    close: 'إغلاق الحقائق السريعة',
    localTime: 'الساعة الآن {{time}} في هلسنكي',
    languages: 'اللغات',
    experience: 'المسيرة المهنية',
    proofDetails: [
      'Workflow وMarket Intelligence وCareer Coach، كل منها تطبيق iOS وAndroid بإحساس أصلي يمكنك تجربته مباشرة في المتصفح.',
      'منصات عمل مكتبية كثيفة للإدارة والتحليلات، مصممة أولاً للوحة المفاتيح لفرق المؤسسات.',
      'مبني ومختبر وفق WCAG 2.2 AA: التباين، والتنقل بلوحة المفاتيح، وقارئات الشاشة، وتقليل الحركة.',
    ],
  },
  fa: {
    factsTitle: 'حقایق کوتاه',
    close: 'بستن حقایق کوتاه',
    localTime: 'ساعت در هلسینکی {{time}} است',
    languages: 'زبان‌ها',
    experience: 'مسیر حرفه‌ای',
    proofDetails: [
      'Workflow، Market Intelligence و Career Coach، هر کدام به‌صورت اپ iOS و Android با حس بومی ساخته شده‌اند و می‌توانید همین‌جا در مرورگر امتحانشان کنید.',
      'میزکارهای فشردهٔ مدیریت و تحلیل با اولویت صفحه‌کلید برای تیم‌های سازمانی.',
      'ساخته و آزمون‌شده بر پایهٔ WCAG 2.2 AA: کنتراست، مسیرهای صفحه‌کلید، صفحه‌خوان‌ها و کاهش حرکت.',
    ],
  },
  sv: {
    factsTitle: 'Snabbfakta',
    close: 'Stäng snabbfakta',
    localTime: 'Klockan är {{time}} i Helsingfors',
    languages: 'Språk',
    experience: 'Karriärväg',
    proofDetails: [
      'Workflow, Market Intelligence och Career Coach, var och en byggd som iOS- och Android-appar med native-känsla som du kan prova direkt i webbläsaren.',
      'Täta arbetsytor för administration och analys, byggda för tangentbordet, för företagsteam.',
      'Byggt och testat enligt WCAG 2.2 AA: kontrast, tangentbordsnavigering, skärmläsare och reducerad rörelse.',
    ],
  },
  de: {
    factsTitle: 'Kurzprofil',
    close: 'Kurzprofil schließen',
    localTime: 'In Helsinki ist es gerade {{time}}',
    languages: 'Sprachen',
    experience: 'Werdegang',
    proofDetails: [
      'Workflow, Market Intelligence und Career Coach, jeweils als nativ wirkende iOS- und Android-Apps gebaut und direkt im Browser ausprobierbar.',
      'Dichte, tastaturorientierte Admin- und Analyse-Arbeitsflächen für Enterprise-Teams.',
      'Gebaut und getestet nach WCAG 2.2 AA: Kontrast, Tastaturbedienung, Screenreader und reduzierte Bewegung.',
    ],
  },
  es: {
    factsTitle: 'Datos rápidos',
    close: 'Cerrar datos rápidos',
    localTime: 'En Helsinki son las {{time}}',
    languages: 'Idiomas',
    experience: 'Trayectoria',
    proofDetails: [
      'Workflow, Market Intelligence y Career Coach, cada uno creado como apps de iOS y Android con sensación nativa que puedes probar en el navegador.',
      'Entornos de escritorio densos para administración y analítica, pensados para teclado, para equipos empresariales.',
      'Construido y probado según WCAG 2.2 AA: contraste, navegación con teclado, lectores de pantalla y movimiento reducido.',
    ],
  },
  da: {
    factsTitle: 'Hurtige fakta',
    close: 'Luk hurtige fakta',
    localTime: 'Klokken er {{time}} i Helsinki',
    languages: 'Sprog',
    experience: 'Karrierevej',
    proofDetails: [
      'Workflow, Market Intelligence og Career Coach, hver bygget som iOS- og Android-apps med native fornemmelse, som du kan prøve direkte i browseren.',
      'Tætte arbejdsflader til administration og analyse, bygget til tastaturet, for virksomhedsteams.',
      'Bygget og testet efter WCAG 2.2 AA: kontrast, tastaturnavigation, skærmlæsere og reduceret bevægelse.',
    ],
  },
};
