import type { Localized } from '../../schema';

/**
 * Copy of the accessibility audit. `{name}` marks are filled with what the
 * audit measured.
 */
export interface CheckCopy {
  title: string;
  /** Label of the switch that applies the fix. */
  fix: string;
  /** What was measured, while the check fails and once it passes. */
  fails: string;
  passes: string;
  affects: string;
}

export interface AuditCopy {
  sample: {
    title: string;
    note: string;
    heading: string;
    help: string;
    email: string;
    guests: string;
    fewer: string;
    more: string;
    tonight: string;
    free: string;
    full: string;
    save: string;
    book: string;
    booked: string;
  };
  result: {
    title: string;
    count: string;
    pending: string;
    fixAll: string;
    reset: string;
    fails: string;
    advice: string;
    passes: string;
    measured: string;
    notMeasured: string;
    affects: string;
    /** Conformance level of a criterion. */
    level: string;
    goodPractice: string;
    newTab: string;
    limits: string;
    announceOne: string;
    announceAll: string;
  };
  criteria: Record<'1.3.1' | '1.4.1' | '1.4.3' | '2.5.8' | '4.1.2', string>;
  checks: Record<'heading' | 'contrast' | 'label' | 'target' | 'color' | 'name', CheckCopy>;
}

export const auditCopy: Localized<AuditCopy> = {
  en: {
    sample: {
      title: 'Example: a booking card',
      note: 'Broken on purpose. It still works, and nothing you enter is sent anywhere.',
      heading: 'Book a table',
      help: 'We hold your table for 15 minutes.',
      email: 'Email',
      guests: 'Guests',
      fewer: 'One guest fewer',
      more: 'One guest more',
      tonight: 'Tables tonight',
      free: 'Free',
      full: 'Full',
      save: 'Save for later',
      book: 'Book table',
      booked: 'This is an example, so no table was booked.',
    },
    result: {
      title: 'Audit result',
      count: '{passed} of {total} checks passed',
      pending: 'The audit runs once the card is on your screen.',
      fixAll: 'Fix all',
      reset: 'Reset',
      fails: 'Fails',
      advice: 'Could be better',
      passes: 'Passes',
      measured: 'Measured',
      notMeasured: 'Not measured yet',
      affects: 'Why it matters',
      level: 'Level {level}',
      goodPractice: 'Good practice',
      newTab: '(opens in a new tab)',
      limits:
        'The checks read the card in your browser: its computed colors, boxes, labels and headings. They cover six things, not all of WCAG, and no automated check replaces testing with people.',
      announceOne: '{title}: {measured}. {count}.',
      announceAll: 'Audit run again. {count}.',
    },
    criteria: {
      '1.3.1': 'Info and Relationships',
      '1.4.1': 'Use of Color',
      '1.4.3': 'Contrast (Minimum)',
      '2.5.8': 'Target Size (Minimum)',
      '4.1.2': 'Name, Role, Value',
    },
    checks: {
      heading: {
        title: 'Heading order',
        fix: 'Use the next heading level',
        fails: '{level} comes after {previous}, expected {expected}',
        passes: '{level} comes after {previous}',
        affects:
          'People who move from heading to heading with a screen reader take a skipped level for missing content.',
      },
      contrast: {
        title: 'Text contrast',
        fix: 'Strengthen the help text',
        fails: 'Lowest of {count} texts: {ratio}, needs {need}',
        passes: 'Lowest of {count} texts: {ratio}, needs {need}',
        affects: 'Pale text fades away for people with low vision, and for anyone reading a phone in sunlight.',
      },
      label: {
        title: 'Field label',
        fix: 'Connect the label to the field',
        fails: 'The email field has no accessible name',
        passes: 'Accessible name: “{name}”',
        affects:
          'Without a connection, screen reader users hear only “edit text”, voice control cannot find the field, and clicking the label does nothing.',
      },
      target: {
        title: 'Target size',
        fix: 'Enlarge the plus and minus buttons',
        fails: 'Smallest of {count} targets: {size}, needs {needSize}',
        passes: 'Smallest of {count} targets: {size}, needs {needSize}',
        affects:
          'Small, crowded buttons are hard to hit for people with a tremor or limited dexterity, and for anyone tapping with a thumb.',
      },
      color: {
        title: 'Status without color',
        fix: 'Add an icon and a word',
        fails: '{states} states, {looks} look once color is removed',
        passes: '{states} states, {looks} looks once color is removed',
        affects:
          'Red and green dots can look the same to people who are color-blind, and screen reader users hear nothing about them.',
      },
      name: {
        title: 'Button name',
        fix: 'Name the bookmark button',
        fails: 'The bookmark button has no accessible name',
        passes: 'Accessible name: “{name}”',
        affects:
          'Without a name, screen reader users hear only “button”, and people who use voice control have nothing to call it by.',
      },
    },
  },
  fi: {
    sample: {
      title: 'Esimerkki: varauskortti',
      note: 'Rikki tarkoituksella. Kortti toimii silti, eikä syöttämiäsi tietoja lähetetä minnekään.',
      heading: 'Varaa pöytä',
      help: 'Pidämme pöydän varattuna 15 minuuttia.',
      email: 'Sähköposti',
      guests: 'Vieraita',
      fewer: 'Yksi vieras vähemmän',
      more: 'Yksi vieras enemmän',
      tonight: 'Pöydät tänä iltana',
      free: 'Vapaa',
      full: 'Täynnä',
      save: 'Tallenna myöhemmäksi',
      book: 'Varaa pöytä',
      booked: 'Tämä on esimerkki, joten pöytää ei varattu.',
    },
    result: {
      title: 'Auditoinnin tulos',
      count: '{passed}/{total} tarkistusta läpäisty',
      pending: 'Auditointi ajetaan, kun kortti on näytölläsi.',
      fixAll: 'Korjaa kaikki',
      reset: 'Palauta alkutila',
      fails: 'Ei läpäise',
      advice: 'Parannettavaa',
      passes: 'Läpäisee',
      measured: 'Mitattu',
      notMeasured: 'Ei vielä mitattu',
      affects: 'Miksi sillä on väliä',
      level: 'Taso {level}',
      goodPractice: 'Hyvä käytäntö',
      newTab: '(avautuu uuteen välilehteen)',
      limits:
        'Tarkistukset lukevat kortin selaimestasi: lasketut värit, elementtien mitat, nimilaput ja otsikot. Ne kattavat kuusi asiaa, eivät koko WCAG:tä, eikä mikään automaattinen tarkistus korvaa testaamista ihmisten kanssa.',
      announceOne: '{title}: {measured}. {count}.',
      announceAll: 'Auditointi ajettiin uudelleen. {count}.',
    },
    criteria: {
      '1.3.1': 'Informaatio ja suhteet',
      '1.4.1': 'Värien käyttö',
      '1.4.3': 'Kontrasti (minimi)',
      '2.5.8': 'Kohteen koko (minimi)',
      '4.1.2': 'Nimi, rooli, arvo',
    },
    checks: {
      heading: {
        title: 'Otsikkojärjestys',
        fix: 'Käytä seuraavaa otsikkotasoa',
        fails: '{previous}-otsikon jälkeen tulee {level}, odotettu taso on {expected}',
        passes: '{previous}-otsikon jälkeen tulee {level}',
        affects:
          'Näytönlukijalla otsikosta toiseen siirtyvä käyttäjä tulkitsee väliin jääneen tason puuttuvaksi sisällöksi.',
      },
      contrast: {
        title: 'Tekstin kontrasti',
        fix: 'Vahvista ohjetekstiä',
        fails: 'Heikoin {count} tekstistä: {ratio}, vaatimus {need}',
        passes: 'Heikoin {count} tekstistä: {ratio}, vaatimus {need}',
        affects: 'Haalea teksti katoaa heikkonäköisiltä ja kaikilta, jotka lukevat puhelinta auringonpaisteessa.',
      },
      label: {
        title: 'Kentän nimilappu',
        fix: 'Yhdistä nimilappu kenttään',
        fails: 'Sähköpostikentällä ei ole saavutettavaa nimeä',
        passes: 'Saavutettava nimi: ”{name}”',
        affects:
          'Ilman yhteyttä näytönlukijan käyttäjä kuulee vain ”muokkauskenttä”, puheohjaus ei löydä kenttää eikä nimilapun napsauttaminen tee mitään.',
      },
      target: {
        title: 'Kohteen koko',
        fix: 'Suurenna plus- ja miinuspainikkeita',
        fails: 'Pienin {count} kohteesta: {size}, vaatimus {needSize}',
        passes: 'Pienin {count} kohteesta: {size}, vaatimus {needSize}',
        affects:
          'Pieniin, vierekkäisiin painikkeisiin on vaikea osua, jos kädet vapisevat, hienomotoriikka on rajoittunut tai puhelinta käyttää peukalolla.',
      },
      color: {
        title: 'Tila ilman väriä',
        fix: 'Lisää kuvake ja sana',
        fails: 'Tiloja {states}, erilaisia ulkoasuja ilman väriä {looks}',
        passes: 'Tiloja {states}, erilaisia ulkoasuja ilman väriä {looks}',
        affects:
          'Punainen ja vihreä piste voivat näyttää värisokeasta samalta, eikä näytönlukijan käyttäjä kuule niistä mitään.',
      },
      name: {
        title: 'Painikkeen nimi',
        fix: 'Nimeä kirjanmerkkipainike',
        fails: 'Kirjanmerkkipainikkeella ei ole saavutettavaa nimeä',
        passes: 'Saavutettava nimi: ”{name}”',
        affects:
          'Ilman nimeä näytönlukijan käyttäjä kuulee vain ”painike”, eikä puheohjauksen käyttäjällä ole nimeä, jolla painiketta kutsua.',
      },
    },
  },
  ar: {
    sample: {
      title: 'مثال: بطاقة حجز',
      note: 'فيها أخطاء مقصودة. ما زالت تعمل، ولا يُرسل أي شيء تكتبه فيها.',
      heading: 'احجز طاولة',
      help: 'نحتفظ بطاولتك لمدة 15 دقيقة.',
      email: 'البريد الإلكتروني',
      guests: 'عدد الضيوف',
      fewer: 'إنقاص ضيف',
      more: 'إضافة ضيف',
      tonight: 'طاولات الليلة',
      free: 'متاحة',
      full: 'محجوزة',
      save: 'حفظ لوقت لاحق',
      book: 'احجز الطاولة',
      booked: 'هذا مثال فقط، ولم تُحجز أي طاولة.',
    },
    result: {
      title: 'نتيجة التدقيق',
      count: 'نجح {passed} من {total} فحوص',
      pending: 'يبدأ التدقيق بعد ظهور البطاقة على شاشتك.',
      fixAll: 'أصلح الكل',
      reset: 'إعادة الضبط',
      fails: 'لا ينجح',
      advice: 'قابل للتحسين',
      passes: 'ناجح',
      measured: 'القياس',
      notMeasured: 'لم يُقس بعد',
      affects: 'سبب أهميته',
      level: 'المستوى {level}',
      goodPractice: 'ممارسة جيدة',
      newTab: '(يُفتح في علامة تبويب جديدة)',
      limits:
        'تقرأ الفحوص البطاقة في متصفحك: ألوانها المحسوبة وأبعاد عناصرها وتسمياتها وعناوينها. وهي تغطي ستة جوانب وليس معيار WCAG كله، ولا يغني أي فحص آلي عن الاختبار مع الناس.',
      announceOne: '{title}: {measured}. {count}.',
      announceAll: 'أُعيد التدقيق. {count}.',
    },
    criteria: {
      '1.3.1': 'المعلومات والعلاقات',
      '1.4.1': 'استخدام اللون',
      '1.4.3': 'التباين (الحد الأدنى)',
      '2.5.8': 'حجم الهدف (الحد الأدنى)',
      '4.1.2': 'الاسم والدور والقيمة',
    },
    checks: {
      heading: {
        title: 'ترتيب العناوين',
        fix: 'استخدم مستوى العنوان التالي',
        fails: 'يأتي {level} بعد {previous}، والمتوقع {expected}',
        passes: 'يأتي {level} بعد {previous}',
        affects: 'من يتنقل بين العناوين بقارئ الشاشة يظن عند تخطي مستوى أن جزءاً من المحتوى مفقود.',
      },
      contrast: {
        title: 'تباين النص',
        fix: 'اجعل النص المساعد أوضح',
        fails: 'أدنى تباين بين النصوص ({count}): {ratio}، والمطلوب {need}',
        passes: 'أدنى تباين بين النصوص ({count}): {ratio}، والمطلوب {need}',
        affects: 'يتلاشى النص الباهت أمام ضعاف البصر، وأمام كل من يقرأ على هاتفه تحت ضوء الشمس.',
      },
      label: {
        title: 'تسمية الحقل',
        fix: 'اربط التسمية بالحقل',
        fails: 'ليس لحقل البريد اسم تقرؤه التقنيات المساعدة',
        passes: 'الاسم الذي تقرؤه التقنيات المساعدة: «{name}»',
        affects:
          'من دون هذا الربط يسمع مستخدمو قارئ الشاشة «حقل نص» فقط، ولا يعثر التحكم الصوتي على الحقل، ولا ينفع النقر على التسمية.',
      },
      target: {
        title: 'حجم الهدف',
        fix: 'كبّر زرّي الزيادة والنقصان',
        fails: 'أصغر هدف من بين {count}: {size}، والمطلوب {needSize}',
        passes: 'أصغر هدف من بين {count}: {size}، والمطلوب {needSize}',
        affects:
          'يصعب الضغط على الأزرار الصغيرة المتلاصقة على من لديهم رعشة أو صعوبة في الحركات الدقيقة، وعلى كل من يستخدم هاتفه بإبهامه.',
      },
      color: {
        title: 'الحالة من دون لون',
        fix: 'أضف أيقونة وكلمة',
        fails: 'عدد الحالات {states}، وعدد أشكالها من دون لون {looks}',
        passes: 'عدد الحالات {states}، وعدد أشكالها من دون لون {looks}',
        affects:
          'قد تبدو النقطتان الحمراء والخضراء متشابهتين للمصابين بعمى الألوان، ولا يسمع مستخدمو قارئ الشاشة عنهما شيئاً.',
      },
      name: {
        title: 'اسم الزر',
        fix: 'أضف اسماً إلى زر الإشارة المرجعية',
        fails: 'ليس لزر الإشارة المرجعية اسم تقرؤه التقنيات المساعدة',
        passes: 'الاسم الذي تقرؤه التقنيات المساعدة: «{name}»',
        affects: 'من دون اسم يسمع مستخدمو قارئ الشاشة «زر» فقط، ولا يجد مستخدمو التحكم الصوتي اسماً ينادونه به.',
      },
    },
  },
};
