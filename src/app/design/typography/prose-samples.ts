import type { Locale } from '@/i18n';

/**
 * Long-form sample for the specimen's <Prose> blocks, in every language the
 * site ships, split where the link and the code run sit. The en, fi and ar
 * texts are the specimen's original samples; sv, de, es and da translate them
 * for comparison and have not been reviewed by a native reader.
 */

export interface ProseSample {
  opening: string;
  heading: string;
  beforeLink: string;
  link: string;
  afterLink: string;
  items: [string, string, string];
  quote: string;
  subheading: string;
  beforeCode: string;
  afterCode: string;
}

export const PROSE: Record<Locale, ProseSample> = {
  en: {
    opening:
      'The first version of the dashboard answered every question anyone had ever asked of it. That was the problem: a new analyst met forty charts and no indication of which three mattered this week.',
    heading: 'Start from the decision',
    beforeLink:
      'We interviewed fourteen people who used the reports to decide something, and asked what they did in the hour after reading one. ',
    link: 'Almost all of them',
    afterLink: ' copied two or three numbers into a message to someone else.',
    items: ['What changed since the last report', 'Whether the change is large enough to act on', 'Who needs to know'],
    quote: 'I do not need the whole picture. I need to know what to say on Monday.',
    subheading: 'What we removed',
    beforeCode: 'Thirty-one charts moved behind a single ',
    afterCode: ' view. Nobody asked for them back.',
  },
  fi: {
    opening:
      'Raportointinäkymän ensimmäinen versio vastasi jokaiseen kysymykseen, joka siltä oli koskaan kysytty. Juuri se oli ongelma: uusi analyytikko kohtasi neljäkymmentä kaaviota eikä tiennyt, mitkä kolme olivat tällä viikolla tärkeitä.',
    heading: 'Lähtökohtana päätöksenteko',
    beforeLink:
      'Haastattelimme neljäätoista henkilöä, jotka käyttivät raportteja päätöksenteon tukena, ja kysyimme, mitä he tekivät raportin lukemista seuranneen tunnin aikana. ',
    link: 'Lähes kaikki',
    afterLink: ' kopioivat kaksi tai kolme lukua viestiin jollekulle toiselle.',
    items: [
      'Mikä on muuttunut edellisen raportin jälkeen',
      'Onko muutos riittävän suuri toimenpiteisiin',
      'Kenen pitää tietää asiasta',
    ],
    quote: 'En tarvitse kokonaiskuvaa. Minun täytyy tietää, mitä sanon maanantaina.',
    subheading: 'Mitä poistimme',
    beforeCode: 'Kolmekymmentäyksi kaaviota siirrettiin yhden ',
    afterCode: '-näkymän taakse. Kukaan ei pyytänyt niitä takaisin.',
  },
  ar: {
    opening:
      'أجابت النسخة الأولى من لوحة المعلومات عن كل سؤال طُرح عليها يوماً. وهنا كانت المشكلة: يجد المحلل الجديد أمامه أربعين رسماً بيانياً دون أي إشارة إلى الثلاثة الأهم هذا الأسبوع.',
    heading: 'البداية من القرار',
    beforeLink:
      'قابلنا أربعة عشر شخصاً يعتمدون على التقارير في اتخاذ قراراتهم، وسألناهم عمّا فعلوه في الساعة التي تلت قراءة التقرير. ',
    link: 'معظمهم تقريباً',
    afterLink: ' نسخ رقمين أو ثلاثة في رسالة إلى شخص آخر.',
    items: ['ما الذي تغيّر منذ التقرير السابق', 'هل التغيير كبير بما يكفي للتحرك', 'من يجب أن يعرف'],
    quote: 'لا أحتاج إلى الصورة الكاملة. أحتاج أن أعرف ماذا سأقول يوم الاثنين.',
    subheading: 'ما الذي أزلناه',
    beforeCode: 'نُقل واحد وثلاثون رسماً بيانياً إلى عرض واحد باسم ',
    afterCode: '. لم يطلب أحد إعادتها.',
  },
  fa: {
    opening:
      'نسخهٔ اول داشبورد به هر پرسشی که تا آن روز از آن پرسیده شده بود پاسخ می‌داد. مشکل همین بود: تحلیلگر تازه‌وارد با چهل نمودار روبه‌رو می‌شد و هیچ نشانه‌ای نداشت که این هفته کدام سه‌تا مهم‌اند.',
    heading: 'از تصمیم شروع کنید',
    beforeLink:
      'با چهارده نفر که از گزارش‌ها برای تصمیم‌گیری استفاده می‌کردند مصاحبه کردیم و پرسیدیم یک ساعت پس از خواندن گزارش چه می‌کنند. ',
    link: 'تقریباً همهٔ آن‌ها',
    afterLink: ' دو یا سه عدد را در پیامی برای شخص دیگری کپی می‌کردند.',
    items: ['از گزارش قبلی چه چیزی تغییر کرده است', 'آیا تغییر آن‌قدر بزرگ هست که اقدام کنیم', 'چه کسی باید بداند'],
    quote: 'من تصویر کامل را لازم ندارم. باید بدانم دوشنبه چه بگویم.',
    subheading: 'چه چیزهایی را حذف کردیم',
    beforeCode: 'سی‌ویک نمودار به پشت یک نمای واحد با نام ',
    afterCode: ' منتقل شد. هیچ‌کس خواستار بازگشت آن‌ها نشد.',
  },
  sv: {
    opening:
      'Den första versionen av instrumentpanelen besvarade varje fråga som någon någonsin hade ställt till den. Det var problemet: en ny analytiker möttes av fyrtio diagram och ingen antydan om vilka tre som var viktiga den här veckan.',
    heading: 'Börja med beslutet',
    beforeLink:
      'Vi intervjuade fjorton personer som använde rapporterna för att fatta beslut och frågade vad de gjorde timmen efter att de hade läst en. ',
    link: 'Nästan alla',
    afterLink: ' kopierade två eller tre siffror till ett meddelande till någon annan.',
    items: [
      'Vad som har ändrats sedan förra rapporten',
      'Om förändringen är stor nog att agera på',
      'Vem som behöver veta',
    ],
    quote: 'Jag behöver inte hela bilden. Jag behöver veta vad jag ska säga på måndag.',
    subheading: 'Vad vi tog bort',
    beforeCode: 'Trettioett diagram flyttades bakom en enda ',
    afterCode: '-vy. Ingen bad om att få tillbaka dem.',
  },
  de: {
    opening:
      'Die erste Version des Dashboards beantwortete jede Frage, die ihm je gestellt worden war. Genau das war das Problem: Eine neue Analystin sah vierzig Diagramme und keinen Hinweis darauf, welche drei in dieser Woche zählten.',
    heading: 'Von der Entscheidung ausgehen',
    beforeLink:
      'Wir haben vierzehn Menschen befragt, die mit den Berichten Entscheidungen treffen, und wollten wissen, was sie in der Stunde nach dem Lesen taten. ',
    link: 'Fast alle',
    afterLink: ' kopierten zwei oder drei Zahlen in eine Nachricht an jemand anderen.',
    items: [
      'Was sich seit dem letzten Bericht geändert hat',
      'Ob die Änderung groß genug ist, um zu handeln',
      'Wer davon wissen muss',
    ],
    quote: 'Ich brauche nicht das ganze Bild. Ich muss wissen, was ich am Montag sage.',
    subheading: 'Was wir entfernt haben',
    beforeCode: 'Einunddreißig Diagramme wanderten hinter eine einzige ',
    afterCode: '-Ansicht. Niemand wollte sie zurück.',
  },
  es: {
    opening:
      'La primera versión del panel respondía a todas las preguntas que alguien le había hecho alguna vez. Ese era el problema: una analista nueva se encontraba con cuarenta gráficos y ninguna pista de cuáles eran los tres importantes esta semana.',
    heading: 'Empezar por la decisión',
    beforeLink:
      'Entrevistamos a catorce personas que usaban los informes para decidir algo y les preguntamos qué hacían en la hora siguiente a leer uno. ',
    link: 'Casi todas',
    afterLink: ' copiaban dos o tres cifras en un mensaje para otra persona.',
    items: [
      'Qué ha cambiado desde el último informe',
      'Si el cambio es lo bastante grande para actuar',
      'Quién necesita saberlo',
    ],
    quote: 'No necesito el panorama completo. Necesito saber qué decir el lunes.',
    subheading: 'Qué eliminamos',
    beforeCode: 'Treinta y un gráficos pasaron a una única vista ',
    afterCode: '. Nadie pidió que volvieran.',
  },
  da: {
    opening:
      'Den første version af dashboardet besvarede alle de spørgsmål, nogen nogensinde havde stillet det. Det var netop problemet: En ny analytiker mødte fyrre diagrammer og intet tegn på, hvilke tre der betød noget i denne uge.',
    heading: 'Begynd med beslutningen',
    beforeLink:
      'Vi interviewede fjorten personer, der brugte rapporterne til at træffe beslutninger, og spurgte, hvad de gjorde i timen efter at have læst en. ',
    link: 'Næsten alle',
    afterLink: ' kopierede to eller tre tal ind i en besked til en anden.',
    items: [
      'Hvad der har ændret sig siden sidste rapport',
      'Om ændringen er stor nok til at handle på',
      'Hvem der skal vide det',
    ],
    quote: 'Jeg har ikke brug for hele billedet. Jeg skal vide, hvad jeg skal sige på mandag.',
    subheading: 'Hvad vi fjernede',
    beforeCode: 'Enogtredive diagrammer blev flyttet bag en enkelt ',
    afterCode: '-visning. Ingen bad om at få dem tilbage.',
  },
};
