import type { Localized } from '../../schema';

/** Copy of the Axiom workbench (src/components/portfolio/demos/AxiomWorkbench.tsx). */

/** The words inside the components on the bench, in the language of the preview. */
export interface SampleCopy {
  button: { primary: string; secondary: string };
  card: { title: string; body: string };
  input: { label: string; placeholder: string; found: string; missing: string };
  alert: { title: string; body: string };
  dialog: { title: string; body: string; confirm: string; cancel: string };
}

export const samples: Localized<SampleCopy> = {
  en: {
    button: { primary: 'Deploy Verified Tokens', secondary: 'Audit Contrast' },
    card: { title: 'Surface token', body: 'One name, with a value for each theme: Paper, Obsidian and Cosmic.' },
    input: {
      label: 'Tokenized Input Field',
      placeholder: 'Enter semantic token name (--surface-1)...',
      found: 'resolves to',
      missing: 'No colour token has this name.',
    },
    alert: {
      title: 'WCAG 2.2 AA contrast',
      body: 'Text needs 4.5:1 against its surface. Large text and interface parts need 3:1.',
    },
    dialog: {
      title: 'Replace this token?',
      body: 'The new value is used everywhere the old one was.',
      confirm: 'Replace',
      cancel: 'Cancel',
    },
  },
  fi: {
    button: { primary: 'Julkaise tarkistetut tokenit', secondary: 'Tarkista kontrasti' },
    card: { title: 'Pinnan token', body: 'Yksi nimi, jolla on oma arvo joka teemassa: Paper, Obsidian ja Cosmic.' },
    input: {
      label: 'Tokeneihin sidottu syöttökenttä',
      placeholder: 'Kirjoita semanttisen tokenin nimi (--surface-1)...',
      found: 'on arvoltaan',
      missing: 'Tämän nimistä väritokenia ei ole.',
    },
    alert: {
      title: 'WCAG 2.2 AA -kontrasti',
      body: 'Teksti tarvitsee taustaansa vasten kontrastin 4,5:1. Suurelle tekstille ja käyttöliittymän osille riittää 3:1.',
    },
    dialog: {
      title: 'Korvataanko tämä token?',
      body: 'Uusi arvo tulee käyttöön kaikkialla, missä vanha oli.',
      confirm: 'Korvaa',
      cancel: 'Peruuta',
    },
  },
  ar: {
    button: { primary: 'نشر التغييرات المعتمدة', secondary: 'معاينة التباين' },
    card: { title: 'رمز السطح', body: 'اسم واحد له قيمة خاصة في كل مظهر: Paper وObsidian وCosmic.' },
    input: {
      label: 'حقل إدخال دلالي',
      placeholder: 'اكتب اسم الرمز الدلالي...',
      found: 'قيمته',
      missing: 'لا يوجد رمز لون بهذا الاسم.',
    },
    alert: {
      title: 'التباين وفق WCAG 2.2 AA',
      body: 'يحتاج النص إلى تباين 4.5:1 مع السطح الذي خلفه، ويكفي 3:1 للنص الكبير وأجزاء الواجهة.',
    },
    dialog: {
      title: 'هل تريد استبدال هذا الرمز؟',
      body: 'ستُستخدم القيمة الجديدة في كل موضع كانت فيه القديمة.',
      confirm: 'استبدال',
      cancel: 'إلغاء',
    },
  },
};

export interface WorkbenchCopy {
  component: string;
  condition: string;
  components: Record<'button' | 'card' | 'input' | 'alert' | 'dialog', string>;
  conditions: Record<
    'default' | 'lowContrast' | 'protanopia' | 'deuteranopia' | 'largeText' | 'direction',
    string
  >;
  /** What each condition does to the preview. The low-contrast one ends with the token's name. */
  notes: Record<
    'default' | 'lowContrast' | 'protanopia' | 'deuteranopia' | 'largeText' | 'direction' | 'dialog',
    string
  >;
  preview: string;
  inspector: string;
  inspectorHint: string;
  measuring: string;
  parts: Record<
    'primary' | 'secondary' | 'title' | 'body' | 'label' | 'value' | 'border' | 'icon' | 'confirm' | 'cancel',
    string
  >;
  rows: Record<'needs' | 'ink' | 'surface' | 'tokens' | 'size' | 'target' | 'overflow' | 'direction', string>;
  needs: Record<'text' | 'large' | 'ui', string>;
  seenAs: string;
  minimum: string;
  fits: string;
  clips: string;
  directions: Record<'ltr' | 'rtl', string>;
  pass: string;
  fail: string;
  repair: string;
  repairFound: string;
  repairIdle: string;
  repairPick: string;
  repairDone: string;
  repairNone: string;
  proposed: string;
  applied: string;
  before: string;
  after: string;
  contrast: string;
  apply: string;
  undo: string;
  /** Announced after a change, followed by "1 / 2". */
  summary: string;
  disclosure: string;
}

export const workbench: Localized<WorkbenchCopy> = {
  en: {
    component: 'Component',
    condition: 'Condition',
    components: { button: 'Button', card: 'Card', input: 'Input', alert: 'Alert', dialog: 'Dialog' },
    conditions: {
      default: 'Default',
      lowContrast: 'Low contrast token',
      protanopia: 'Protanopia',
      deuteranopia: 'Deuteranopia',
      largeText: '200% text',
      direction: 'Arabic right-to-left',
    },
    notes: {
      default:
        'The component as this site uses it, in the theme you are reading in. Switch the theme and it is measured again.',
      lowContrast: 'One token keeps 45% of its colour and takes the rest from what is behind it:',
      protanopia:
        'What the component looks like without working red cones (Machado 2009, full severity). The ratios are computed from the filtered colours.',
      deuteranopia:
        'What the component looks like without working green cones (Machado 2009, full severity). The ratios are computed from the filtered colours.',
      largeText:
        'The text itself is twice its size, so lines wrap and boxes grow. From 24 px, text counts as large and needs 3:1.',
      direction: 'The same component set right to left, with Arabic text. Order, alignment and arrows follow the direction.',
      dialog: 'The dialog is drawn in place rather than over the page, so the inspector can reach it.',
    },
    preview: 'Preview',
    inspector: 'Inspector',
    inspectorHint: 'Choose a check to see what was measured. It is outlined in the preview.',
    measuring: 'Measuring',
    parts: {
      primary: 'Primary label',
      secondary: 'Secondary label',
      title: 'Title',
      body: 'Text',
      label: 'Field label',
      value: 'Field text',
      border: 'Field border',
      icon: 'Icon',
      confirm: 'Confirm label',
      cancel: 'Cancel label',
    },
    rows: {
      needs: 'Needs',
      ink: 'Foreground',
      surface: 'Background',
      tokens: 'Tokens',
      size: 'Font size / weight',
      target: 'Target size',
      overflow: 'Content / box width',
      direction: 'Direction',
    },
    needs: { text: 'for text', large: 'for large text', ui: 'for parts of the interface' },
    seenAs: 'seen as',
    minimum: 'Minimum',
    fits: 'Nothing overflows or is cut off.',
    clips: 'Something overflows or is cut off.',
    directions: { ltr: 'Left to right', rtl: 'Right to left' },
    pass: 'Pass',
    fail: 'Fail',
    repair: 'Remediation',
    repairFound:
      'The failing colour moves toward the strongest one on its side, one percent at a time, and stops at the first value that passes. If the text is already at its strongest, the fill behind it moves.',
    repairIdle: 'Every colour check passes here. Choose “Low contrast token” to see a repair.',
    repairPick: 'This check passes. Choose one that fails to see its repair.',
    repairDone:
      'Every colour check passes with the repair applied. The second ratio is what the inspector measured afterwards.',
    repairNone: 'No value on this path reaches the target.',
    proposed: 'Proposed for:',
    applied: 'Applied to:',
    before: 'Before',
    after: 'After',
    contrast: 'Contrast',
    apply: 'Apply to the preview',
    undo: 'Undo',
    summary: 'Colour checks that fail:',
    disclosure:
      'Every figure here is measured on the component in the preview, and repairs are found by a search in your browser. This demo does not call an AI model.',
  },
  fi: {
    component: 'Komponentti',
    condition: 'Olosuhde',
    components: {
      button: 'Painike',
      card: 'Kortti',
      input: 'Syöttökenttä',
      alert: 'Ilmoitus',
      dialog: 'Valintaikkuna',
    },
    conditions: {
      default: 'Oletus',
      lowContrast: 'Heikko kontrasti',
      protanopia: 'Protanopia',
      deuteranopia: 'Deuteranopia',
      largeText: 'Teksti 200 %',
      direction: 'Arabia oikealta vasemmalle',
    },
    notes: {
      default:
        'Komponentti sellaisena kuin tämä sivusto sitä käyttää, siinä teemassa jossa luet. Kun vaihdat teemaa, mittaus tehdään uudelleen.',
      lowContrast: 'Yhden tokenin väristä jää jäljelle 45 %, ja loppu tulee sen taustasta:',
      protanopia:
        'Miltä komponentti näyttää ilman toimivia punaisen tappisoluja (Machado 2009, täysi voimakkuus). Suhdeluvut lasketaan suodatetuista väreistä.',
      deuteranopia:
        'Miltä komponentti näyttää ilman toimivia vihreän tappisoluja (Machado 2009, täysi voimakkuus). Suhdeluvut lasketaan suodatetuista väreistä.',
      largeText:
        'Itse teksti on kaksinkertaista, joten rivit katkeavat uudelleen ja laatikot kasvavat. 24 pikselistä alkaen teksti on suurta, ja sille riittää 3:1.',
      direction:
        'Sama komponentti oikealta vasemmalle ja arabiankielisellä tekstillä. Järjestys, tasaus ja nuolet seuraavat suuntaa.',
      dialog: 'Valintaikkuna piirretään paikalleen eikä sivun päälle, jotta tarkastaja yltää siihen.',
    },
    preview: 'Esikatselu',
    inspector: 'Tarkastaja',
    inspectorHint: 'Valitse tarkistus, niin näet, mitä mitattiin. Kohde on kehystetty esikatselussa.',
    measuring: 'Mitataan',
    parts: {
      primary: 'Ensisijainen painike',
      secondary: 'Toissijainen painike',
      title: 'Otsikko',
      body: 'Teksti',
      label: 'Kentän nimi',
      value: 'Kentän teksti',
      border: 'Kentän reunaviiva',
      icon: 'Kuvake',
      confirm: 'Vahvistuspainike',
      cancel: 'Peruutuspainike',
    },
    rows: {
      needs: 'Vaatimus',
      ink: 'Edustan väri',
      surface: 'Taustan väri',
      tokens: 'Tokenit',
      size: 'Fonttikoko / vahvuus',
      target: 'Kosketusalue',
      overflow: 'Sisällön / laatikon leveys',
      direction: 'Suunta',
    },
    needs: { text: 'tekstille', large: 'suurelle tekstille', ui: 'käyttöliittymän osalle' },
    seenAs: 'näkyy värinä',
    minimum: 'Vähintään',
    fits: 'Mikään ei vuoda yli eikä leikkaudu.',
    clips: 'Jokin vuotaa yli tai leikkautuu.',
    directions: { ltr: 'Vasemmalta oikealle', rtl: 'Oikealta vasemmalle' },
    pass: 'Läpi',
    fail: 'Hylätty',
    repair: 'Korjaus',
    repairFound:
      'Hylätty väri siirtyy prosentti kerrallaan kohti oman puolensa vahvinta väriä ja pysähtyy ensimmäiseen arvoon, joka menee läpi. Jos teksti on jo vahvimmillaan, siirtyy sen takana oleva täyttöväri.',
    repairIdle: 'Kaikki väritarkistukset menevät läpi. Valitse ”Heikko kontrasti”, niin näet korjauksen.',
    repairPick: 'Tämä tarkistus menee läpi. Valitse hylätty tarkistus, niin näet sen korjauksen.',
    repairDone:
      'Kaikki väritarkistukset menevät läpi, kun korjaus on käytössä. Jälkimmäinen suhdeluku on mitattu korjauksen jälkeen.',
    repairNone: 'Mikään arvo tällä polulla ei yllä vaatimukseen.',
    proposed: 'Ehdotus kohteelle:',
    applied: 'Korjattu:',
    before: 'Ennen',
    after: 'Jälkeen',
    contrast: 'Kontrasti',
    apply: 'Ota käyttöön esikatselussa',
    undo: 'Kumoa',
    summary: 'Hylättyjä väritarkistuksia:',
    disclosure:
      'Jokainen tämän demon luku mitataan esikatselun komponentista, ja korjaus löytyy selaimessasi tehtävällä haulla. Tämä demo ei kutsu tekoälymallia.',
  },
  ar: {
    component: 'المكوّن',
    condition: 'الحالة',
    components: {
      button: 'زر',
      card: 'بطاقة',
      input: 'حقل إدخال',
      alert: 'تنبيه',
      dialog: 'مربع حوار',
    },
    conditions: {
      default: 'الحالة الافتراضية',
      lowContrast: 'رمز ضعيف التباين',
      protanopia: 'عمى الأحمر',
      deuteranopia: 'عمى الأخضر',
      largeText: 'نص بحجم 200%',
      direction: 'الإنجليزية من اليسار إلى اليمين',
    },
    notes: {
      default: 'المكوّن كما يستخدمه هذا الموقع، وفي المظهر الذي تقرأ به الآن. إذا بدّلت المظهر أُعيد القياس.',
      lowContrast: 'رمز واحد يحتفظ بنسبة 45% من لونه ويأخذ الباقي مما خلفه:',
      protanopia:
        'هكذا يبدو المكوّن لمن لا تعمل لديه المخاريط الحساسة للأحمر (Machado 2009، أقصى شدة). تُحسب النسب من الألوان بعد ترشيحها.',
      deuteranopia:
        'هكذا يبدو المكوّن لمن لا تعمل لديه المخاريط الحساسة للأخضر (Machado 2009، أقصى شدة). تُحسب النسب من الألوان بعد ترشيحها.',
      largeText:
        'حجم النص نفسه مضاعف، فتلتف الأسطر من جديد وتكبر الصناديق. يُعد النص كبيراً ابتداءً من 24 بكسل، وتكفيه نسبة 3:1.',
      direction: 'المكوّن نفسه من اليسار إلى اليمين وبنص إنجليزي. يتبع الترتيب والمحاذاة والأسهم اتجاه الكتابة.',
      dialog: 'يُرسم مربع الحوار في مكانه لا فوق الصفحة، ليتمكن الفاحص من قياسه.',
    },
    preview: 'المعاينة',
    inspector: 'الفاحص',
    inspectorHint: 'اختر فحصاً لترى ما قيس. يظهر العنصر محاطاً بإطار في المعاينة.',
    measuring: 'جارٍ القياس',
    parts: {
      primary: 'نص الزر الأساسي',
      secondary: 'نص الزر الثانوي',
      title: 'العنوان',
      body: 'النص',
      label: 'اسم الحقل',
      value: 'نص الحقل',
      border: 'حد الحقل',
      icon: 'الأيقونة',
      confirm: 'نص زر التأكيد',
      cancel: 'نص زر الإلغاء',
    },
    rows: {
      needs: 'المطلوب',
      ink: 'اللون الأمامي',
      surface: 'لون الخلفية',
      tokens: 'الرموز',
      size: 'حجم الخط / الوزن',
      target: 'مساحة اللمس',
      overflow: 'عرض المحتوى / الصندوق',
      direction: 'الاتجاه',
    },
    needs: { text: 'للنص', large: 'للنص الكبير', ui: 'لأجزاء الواجهة' },
    seenAs: 'يُرى',
    minimum: 'الحد الأدنى',
    fits: 'لا شيء يفيض أو يُقتطع.',
    clips: 'يوجد ما يفيض أو يُقتطع.',
    directions: { ltr: 'من اليسار إلى اليمين', rtl: 'من اليمين إلى اليسار' },
    pass: 'ناجح',
    fail: 'فاشل',
    repair: 'المعالجة',
    repairFound:
      'ينتقل اللون الذي لم يجتز الفحص نحو أقوى لون في جهته بمقدار واحد في المئة كل مرة، ويتوقف عند أول قيمة ناجحة. وإذا كان النص في أقصى قوته انتقل لون التعبئة الذي خلفه.',
    repairIdle: 'جميع فحوص الألوان ناجحة هنا. اختر «رمز ضعيف التباين» لترى معالجة.',
    repairPick: 'هذا الفحص ناجح. اختر فحصاً فاشلاً لترى معالجته.',
    repairDone: 'جميع فحوص الألوان ناجحة بعد تطبيق المعالجة. النسبة الثانية هي ما قاسه الفاحص بعد التطبيق.',
    repairNone: 'لا توجد قيمة على هذا المسار تبلغ النسبة المطلوبة.',
    proposed: 'مقترح لـ:',
    applied: 'طُبّق على:',
    before: 'قبل',
    after: 'بعد',
    contrast: 'التباين',
    apply: 'تطبيق على المعاينة',
    undo: 'تراجع',
    summary: 'فحوص الألوان الفاشلة:',
    disclosure:
      'كل رقم هنا مقيس من المكوّن المعروض في المعاينة، والمعالجة ناتجة عن بحث يجري في متصفحك. لا يستدعي هذا العرض التفاعلي أي نموذج ذكاء اصطناعي.',
  },
};
