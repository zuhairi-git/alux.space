import type { Locale } from '@/i18n';
import type { TextVariant } from '@/components/ui/Text';

/**
 * Sample copy for the typography specimen, in every language the site ships.
 *
 * The en, fi and ar lines are the specimen's original samples. The fa, sv, de,
 * es and da lines translate the same sentences so the languages can be compared
 * role by role; they were written for the specimen and have not been reviewed
 * by a native reader. The stress tests use the site's real copy instead
 * (copy.ts).
 */

export type Sample = Record<Locale, string>;

export interface RoleSample {
  variant: TextVariant;
  use: string;
  sample: Sample;
}

export const EDITORIAL: RoleSample[] = [
  {
    variant: 'title',
    use: 'The title of a page. A case study sets it larger still, up to 264px.',
    sample: {
      en: 'Trust',
      fi: 'Luottamus',
      ar: 'الثقة',
      fa: 'اعتماد',
      sv: 'Förtroende',
      de: 'Vertrauen',
      es: 'Confianza',
      da: 'Tillid',
    },
  },
  {
    variant: 'statement',
    use: 'A sentence as large as a title, with its key phrase marked.',
    sample: {
      en: 'What we measured, and ==what we left out==',
      fi: 'Mitä mittasimme ja ==mitä jätimme pois==',
      ar: 'ما قسناه ==وما استبعدناه==',
      fa: 'آنچه اندازه گرفتیم و ==آنچه کنار گذاشتیم==',
      sv: 'Vad vi mätte och ==vad vi lämnade utanför==',
      de: 'Was wir gemessen haben und ==was nicht==',
      es: 'Qué medimos y ==qué dejamos fuera==',
      da: 'Hvad vi målte, og ==hvad vi udelod==',
    },
  },
  {
    variant: 'display',
    use: 'The title of any other page.',
    sample: {
      en: 'Design that earns trust',
      fi: 'Muotoilu, joka ansaitsee luottamuksen',
      ar: 'تصميم يكسب الثقة',
      fa: 'طراحی‌ای که اعتماد می‌سازد',
      sv: 'Design som förtjänar förtroende',
      de: 'Gestaltung, die Vertrauen verdient',
      es: 'Diseño que se gana la confianza',
      da: 'Design, der fortjener tillid',
    },
  },
  {
    variant: 'h1',
    use: 'A chapter.',
    sample: {
      en: 'Selected work, 2019 to 2026',
      fi: 'Valikoidut työt 2019–2026',
      ar: 'أعمال مختارة من 2019 إلى 2026',
      fa: 'منتخب کارها، 2019 تا 2026',
      sv: 'Utvalda arbeten 2019–2026',
      de: 'Ausgewählte Arbeiten 2019–2026',
      es: 'Trabajos seleccionados, 2019–2026',
      da: 'Udvalgte arbejder 2019–2026',
    },
  },
  {
    variant: 'h2',
    use: 'A section, and the title of a row.',
    sample: {
      en: 'How the research changed the brief',
      fi: 'Miten käyttäjätutkimus muutti toimeksiantoa',
      ar: 'كيف غيّر البحث ملامح المشروع',
      fa: 'پژوهش چگونه خلاصهٔ پروژه را تغییر داد',
      sv: 'Hur användarstudien förändrade uppdraget',
      de: 'Wie die Nutzerforschung das Briefing veränderte',
      es: 'Cómo la investigación cambió el encargo',
      da: 'Hvordan brugerundersøgelsen ændrede opgaven',
    },
  },
  {
    variant: 'h3',
    use: 'A part of a section.',
    sample: {
      en: 'What we measured, and what we left out',
      fi: 'Mitä mittasimme ja mitä jätimme pois',
      ar: 'ما قسناه وما استبعدناه',
      fa: 'آنچه اندازه گرفتیم و آنچه کنار گذاشتیم',
      sv: 'Vad vi mätte och vad vi lämnade utanför',
      de: 'Was wir gemessen haben und was nicht',
      es: 'Qué medimos y qué dejamos fuera',
      da: 'Hvad vi målte, og hvad vi udelod',
    },
  },
  {
    variant: 'h4',
    use: 'A small heading: a column, a step, a question.',
    sample: {
      en: 'Accessibility review',
      fi: 'Saavutettavuusarviointi',
      ar: 'مراجعة إمكانية الوصول',
      fa: 'بازبینی دسترس‌پذیری',
      sv: 'Tillgänglighetsgranskning',
      de: 'Barrierefreiheitsprüfung',
      es: 'Revisión de accesibilidad',
      da: 'Tilgængelighedsgennemgang',
    },
  },
  {
    variant: 'lead',
    use: 'The paragraph under a title.',
    sample: {
      en: 'A survey platform used by thousands of teams, redesigned so that the first useful insight arrives in minutes rather than hours.',
      fi: 'Tuhansien tiimien käyttämä kyselyalusta, joka suunniteltiin uudelleen niin, että ensimmäinen hyödyllinen havainto syntyy minuuteissa.',
      ar: 'منصة استبيانات تستخدمها آلاف الفرق، أُعيد تصميمها ليصل المستخدم إلى أول نتيجة مفيدة خلال دقائق لا ساعات.',
      fa: 'یک پلتفرم نظرسنجی که هزاران تیم از آن استفاده می‌کنند، بازطراحی شد تا نخستین بینش مفید به‌جای ساعت‌ها، در چند دقیقه برسد.',
      sv: 'En enkätplattform som används av tusentals team, omgjord så att den första användbara insikten kommer på minuter i stället för timmar.',
      de: 'Eine Umfrageplattform, die Tausende Teams nutzen, so neu gestaltet, dass die erste brauchbare Erkenntnis nach Minuten statt nach Stunden vorliegt.',
      es: 'Una plataforma de encuestas que usan miles de equipos, rediseñada para que la primera conclusión útil llegue en minutos y no en horas.',
      da: 'En spørgeskemaplatform, som tusindvis af teams bruger, redesignet, så den første brugbare indsigt kommer på minutter i stedet for timer.',
    },
  },
  {
    variant: 'reading',
    use: 'Articles and case studies.',
    sample: {
      en: 'Most of the friction was not in the interface at all. It sat in the handover between people, where context was lost and decisions were made twice.',
      fi: 'Suurin osa kitkasta ei ollut käyttöliittymässä. Se syntyi työn siirtyessä ihmiseltä toiselle, jolloin asiayhteys katosi ja päätökset tehtiin kahdesti.',
      ar: 'لم يكن معظم التعقيد في الواجهة نفسها، بل في انتقال العمل بين الأشخاص، حيث يضيع السياق وتُتخذ القرارات مرتين.',
      fa: 'بخش بزرگی از اصطکاک اصلاً در رابط نبود. در دست‌به‌دست شدن کار میان آدم‌ها بود، جایی که زمینه گم می‌شد و تصمیم‌ها دو بار گرفته می‌شد.',
      sv: 'Det mesta av friktionen fanns inte i gränssnittet alls. Den uppstod i överlämningen mellan människor, där sammanhanget gick förlorat och beslut fattades två gånger.',
      de: 'Die meiste Reibung lag gar nicht in der Oberfläche. Sie entstand bei der Übergabe zwischen Menschen, wo Zusammenhänge verloren gingen und Entscheidungen zweimal getroffen wurden.',
      es: 'La mayor parte de la fricción no estaba en la interfaz. Surgía en el traspaso entre personas, donde se perdía el contexto y las decisiones se tomaban dos veces.',
      da: 'Det meste af friktionen lå slet ikke i brugerfladen. Den opstod i overleveringen mellem mennesker, hvor sammenhængen gik tabt, og beslutninger blev truffet to gange.',
    },
  },
  {
    variant: 'body',
    use: 'Short text on a page.',
    sample: {
      en: 'Each case study opens with the problem, the constraints and the outcome, so a reader can decide in a few seconds whether to keep going.',
      fi: 'Jokainen tapaustutkimus alkaa ongelmasta, rajoitteista ja lopputuloksesta, jotta lukija voi päättää nopeasti, jatkaako lukemista.',
      ar: 'تبدأ كل دراسة حالة بالمشكلة والقيود والنتيجة، ليقرر القارئ خلال ثوانٍ إن كان سيكمل القراءة.',
      fa: 'هر مطالعهٔ موردی با مسئله، محدودیت‌ها و نتیجه آغاز می‌شود تا خواننده در چند ثانیه تصمیم بگیرد ادامه دهد یا نه.',
      sv: 'Varje fallstudie börjar med problemet, begränsningarna och resultatet, så att läsaren på några sekunder kan avgöra om hen vill läsa vidare.',
      de: 'Jede Fallstudie beginnt mit dem Problem, den Rahmenbedingungen und dem Ergebnis, damit Lesende in wenigen Sekunden entscheiden können, ob sie weiterlesen.',
      es: 'Cada caso de estudio empieza por el problema, las limitaciones y el resultado, para que quien lee decida en pocos segundos si quiere seguir.',
      da: 'Hvert casestudie begynder med problemet, rammerne og resultatet, så læseren på få sekunder kan afgøre, om det er værd at læse videre.',
    },
  },
  {
    variant: 'body-sm',
    use: 'Quiet facts beside a title.',
    sample: {
      en: 'Interactive prototype with real data flows.',
      fi: 'Vuorovaikutteinen prototyyppi, jossa on aidot tietovirrat.',
      ar: 'نموذج تفاعلي بتدفقات بيانات حقيقية.',
      fa: 'نمونهٔ تعاملی با جریان‌های دادهٔ واقعی.',
      sv: 'Interaktiv prototyp med riktiga dataflöden.',
      de: 'Interaktiver Prototyp mit echten Datenflüssen.',
      es: 'Prototipo interactivo con flujos de datos reales.',
      da: 'Interaktiv prototype med rigtige datastrømme.',
    },
  },
  {
    variant: 'caption',
    use: 'The text under a picture, a date, a reading time.',
    sample: {
      en: 'Published 28 June 2023 · 8 min read',
      fi: 'Julkaistu 28.6.2023 · lukuaika 8 min',
      ar: 'نُشر في 28 يونيو 2023 · 8 دقائق قراءة',
      fa: 'منتشرشده در 28 ژوئن 2023 · 8 دقیقه مطالعه',
      sv: 'Publicerad 28 juni 2023 · 8 min läsning',
      de: 'Veröffentlicht am 28. Juni 2023 · 8 Min. Lesezeit',
      es: 'Publicado el 28 de junio de 2023 · 8 min de lectura',
      da: 'Udgivet 28. juni 2023 · 8 min. læsning',
    },
  },
  {
    variant: 'micro',
    use: 'The smallest text: a source, a footnote.',
    sample: {
      en: 'Illustrative figure',
      fi: 'Suuntaa-antava luku',
      ar: 'رقم توضيحي',
      fa: 'عدد نمونه‌وار',
      sv: 'Illustrativ siffra',
      de: 'Beispielwert',
      es: 'Cifra ilustrativa',
      da: 'Illustrativt tal',
    },
  },
  {
    variant: 'kicker',
    use: 'A few plain words that place what follows.',
    sample: {
      en: 'Case study',
      fi: 'Tapaustutkimus',
      ar: 'دراسة حالة',
      fa: 'مطالعهٔ موردی',
      sv: 'Fallstudie',
      de: 'Fallstudie',
      es: 'Caso de estudio',
      da: 'Casestudie',
    },
  },
  {
    variant: 'metric',
    use: 'A number that is the news.',
    sample: { en: '67 → 81', fi: '67 → 81', ar: '67 ← 81', fa: '67 ← 81', sv: '67 → 81', de: '67 → 81', es: '67 → 81', da: '67 → 81' },
  },
];

export const INTERFACE: RoleSample[] = [
  {
    variant: 'ui-title',
    use: 'The name of a tool.',
    sample: {
      en: 'Workflow portal',
      fi: 'Työnkulkuportaali',
      ar: 'بوابة سير العمل',
      fa: 'پورتال گردش کار',
      sv: 'Arbetsflödesportal',
      de: 'Workflow-Portal',
      es: 'Portal de flujos de trabajo',
      da: 'Arbejdsgangsportal',
    },
  },
  {
    variant: 'ui-heading',
    use: 'A group of controls.',
    sample: {
      en: 'Pending approvals',
      fi: 'Odottavat hyväksynnät',
      ar: 'الموافقات المعلّقة',
      fa: 'تأییدهای در انتظار',
      sv: 'Väntande godkännanden',
      de: 'Ausstehende Freigaben',
      es: 'Aprobaciones pendientes',
      da: 'Afventende godkendelser',
    },
  },
  {
    variant: 'ui-body',
    use: 'Text in tools, tables and menus.',
    sample: {
      en: 'Three requests are waiting for your review.',
      fi: 'Kolme pyyntöä odottaa tarkistustasi.',
      ar: 'ثلاثة طلبات بانتظار مراجعتك.',
      fa: 'سه درخواست منتظر بازبینی شما هستند.',
      sv: 'Tre förfrågningar väntar på din granskning.',
      de: 'Drei Anfragen warten auf Ihre Prüfung.',
      es: 'Tres solicitudes esperan tu revisión.',
      da: 'Tre anmodninger venter på din gennemgang.',
    },
  },
  {
    variant: 'ui-label',
    use: 'The label of a field or a control.',
    sample: {
      en: 'Assign reviewer',
      fi: 'Määritä tarkistaja',
      ar: 'تعيين مراجع',
      fa: 'تعیین بازبین',
      sv: 'Tilldela granskare',
      de: 'Prüfer zuweisen',
      es: 'Asignar revisor',
      da: 'Tildel anmelder',
    },
  },
  {
    variant: 'ui-meta',
    use: 'A hint under a field, a time, a count.',
    sample: {
      en: 'Updated 4 minutes ago',
      fi: 'Päivitetty 4 minuuttia sitten',
      ar: 'حُدّث قبل 4 دقائق',
      fa: 'به‌روزرسانی 4 دقیقه پیش',
      sv: 'Uppdaterad för 4 minuter sedan',
      de: 'Vor 4 Minuten aktualisiert',
      es: 'Actualizado hace 4 minutos',
      da: 'Opdateret for 4 minutter siden',
    },
  },
  {
    variant: 'ui-data',
    use: 'Ids, paths and columns of numbers, in the mono face.',
    sample: {
      en: 'REQ-20418 · 1,204.50',
      fi: 'REQ-20418 · 1 204,50',
      ar: 'REQ-20418 · 1,204.50',
      fa: 'REQ-20418 · 1,204.50',
      sv: 'REQ-20418 · 1 204,50',
      de: 'REQ-20418 · 1.204,50',
      es: 'REQ-20418 · 1204,50',
      da: 'REQ-20418 · 1.204,50',
    },
  },
  {
    variant: 'ui-metric',
    use: 'The result of a calculation.',
    sample: { en: '94.2%', fi: '94,2 %', ar: '94.2%', fa: '94.2%', sv: '94,2 %', de: '94,2 %', es: '94,2 %', da: '94,2 %' },
  },
];

export { PROSE } from './prose-samples';

/**
 * The letters and marks each language needs beyond basic Latin, plus the
 * punctuation every language here uses. A face that lacks one hands that
 * letter to the next family in the stack, in the middle of a word.
 *
 * Arrows (→) are left out on purpose: Google's latin subset stops short of
 * them, so every web face on the site lacks them and they always come from a
 * system font.
 */
const PUNCTUATION = '“”‘’–—…·×';
export const COVERAGE: Record<Locale, string> = {
  en: PUNCTUATION,
  fi: `ÄÖÅäöåŠŽšž${PUNCTUATION}`,
  sv: `ÅÄÖåäöÉé${PUNCTUATION}`,
  de: `ÄÖÜäöüß„${PUNCTUATION}`,
  es: `ÁÉÍÓÚÑÜáéíóúñü¿¡«»${PUNCTUATION}`,
  da: `ÆØÅæøåÉé${PUNCTUATION}`,
  ar: 'ابتثجحخدذرزسشصضطظعغفقكلمنهويءآأإؤئةى،؛؟ًٌٍَُِّْ',
  fa: 'ابپتثجچحخدذرزژسشصضطظعغفقکگلمنوهیءآأإؤئة،؛؟ًٌٍَُِّْ',
};

/** Glyph samples for the families panel. */
export const FAMILY_SAMPLES = {
  latin: 'Rag Qy 0123456789 ÄÖÅ äöå ß Ñ Æø',
  arabic: 'أبجد هوز حطي كلمن 0123456789',
  mono: 'Il1 O0 {} => 0123456789',
};

/**
 * The line-clearance test: the glyphs that reach highest above the baseline
 * set on one line, the glyphs that reach lowest on the line before it.
 * Where the two meet, a wrapped heading's accents touch the line above.
 */
export const CLEARANCE = {
  latin: { above: 'ÅÄÖÜÑÉ', below: 'gjpqyQJ,' },
  arabic: { above: 'آأإلأطظكّ', below: 'إيجعقرزومٍ' },
};

/** Letter pairs that close up into other letters when tracking is tight. */
export const TIGHT_PAIRS = ['rn', 'rm', 'ri', 'cl', 'vv'];
