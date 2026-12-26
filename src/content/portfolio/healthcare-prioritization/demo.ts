import type { Localized } from '../../schema';

/**
 * Copy of the backlog simulator. The scores and the arithmetic are in
 * src/components/portfolio/demos/healthcare-simulator/model.ts.
 */
interface Item {
  title: string;
  stakeholder: string;
  text: string;
}

interface Criterion {
  /** Name on the slider and at the start of a sentence. */
  label: string;
  /** Name inside a sentence. */
  inline: string;
}

export interface SimulatorCopy {
  presetsLabel: string;
  presets: Record<'balanced' | 'compliance' | 'growth' | 'stability' | 'own', string>;
  weightsHint: string;
  /** `{n}` is a whole number. */
  percent: string;
  criteria: Record<'safety' | 'ux' | 'debt' | 'arr', Criterion>;
  /** Which part of every bar stands out. `{goal}` is the name inside a sentence. */
  held: string;
  backlogTitle: string;
  backlogHint: string;
  /** Names the figure after an item, for screen readers. */
  score: string;
  /** The two halves of the list. */
  quarter: { now: string; next: string };
  /** Said with each item, for people who do not see the two halves. */
  commit: string;
  defer: string;
  effort: Record<2 | 3, string>;
  /** Between the owner of an item and its effort. */
  separator: string;
  /** By the number of places, from one to four. */
  up: string[];
  down: string[];
  /** Why an item is where it is. `{gain}` and `{loss}` are criteria, `{up}` and `{down}` points. */
  reason: { first: string; middle: string; last: string };
  /**
   * The result in words. `{item}`, `{items}`, `{into}` and `{out}` are titles.
   * The balanced order is what every other one is compared with.
   */
  result: { first: string; why: string; waits: string; swaps: string; reorders: string };
  items: Record<'audit' | 'triage' | 'sync' | 'branding' | 'intake', Item>;
  note: string;
}

export const simulatorCopy: Localized<SimulatorCopy> = {
  en: {
    presetsLabel: 'Starting point',
    presets: {
      balanced: 'Balanced',
      compliance: 'Safety first',
      growth: 'Growth first',
      stability: 'Stability first',
      own: 'Your own mix',
    },
    weightsHint: 'Each slider sets how much a goal matters next to the others. The shares always total 100%.',
    percent: '{n}%',
    criteria: {
      safety: { label: 'Patient safety', inline: 'patient safety' },
      ux: { label: 'Clinical UX', inline: 'clinical UX' },
      debt: { label: 'Engineering debt', inline: 'engineering debt' },
      arr: { label: 'Revenue growth', inline: 'revenue growth' },
    },
    held: 'The thick part of each bar comes from {goal}.',
    backlogTitle: 'Backlog, highest score first',
    backlogHint:
      'The first three items go into Q3 and the rest wait for Q4. The bar is the score out of 100. Open an item to see where its points come from.',
    score: 'Score',
    quarter: { now: 'Commit in Q3', next: 'Q4 starts here' },
    commit: 'Commit Q3',
    defer: 'Defer Q4',
    effort: { 2: '2 sprints', 3: '3 sprints' },
    separator: ', ',
    up: ['Up 1 place', 'Up 2 places', 'Up 3 places', 'Up 4 places'],
    down: ['Down 1 place', 'Down 2 places', 'Down 3 places', 'Down 4 places'],
    reason: {
      first: 'First because of {gain}: {up}\u00A0points more there than the average item.',
      middle:
        'Gains most on {gain} ({up}\u00A0points above the average item) and loses most on {loss} ({down} below).',
      last: 'Last because of {loss}: {down}\u00A0points less there than the average item.',
    },
    result: {
      first: '{item} comes first.',
      why: '{goal} gives it {points} of its {score}\u00A0points.',
      waits: '{items} wait for Q4.',
      swaps: 'Compared with Balanced, Q3 gains {into} and loses {out}.',
      reorders: 'The same three items stay in Q3 as with Balanced, in a new order.',
    },
    items: {
      audit: {
        title: 'Clinical consent and EU MDR audit log',
        stakeholder: 'Compliance and DPO',
        text: 'Mandatory regulatory gate unlocking 3 hospital group renewals.',
      },
      triage: {
        title: 'Nurse pre-op exception queue',
        stakeholder: 'Clinical nursing lead',
        text: 'Cuts nurse chart-review clicks by 52% and prevents missed allergy flags.',
      },
      sync: {
        title: 'FHIR/HL7 sync retry queue',
        stakeholder: 'Platform engineering',
        text: 'Eliminates silent EHR sync timeouts responsible for 40% of support tickets.',
      },
      branding: {
        title: 'White-label clinic portal theming',
        stakeholder: 'Enterprise sales',
        text: 'High short-term sales appeal for private clinics, zero clinical risk impact.',
      },
      intake: {
        title: 'Cited AI patient intake summary',
        stakeholder: 'Product strategy',
        text: 'High differentiation when paired with mandatory source-verification guardrails.',
      },
    },
    note: 'The items, their fixed scores and the figures in their descriptions are illustrative. The shares, points, order and reasons are calculated from your weights. Places are counted from the balanced order, and effort does not affect the score.',
  },
  fi: {
    presetsLabel: 'Lähtökohta',
    presets: {
      balanced: 'Tasapainoinen',
      compliance: 'Turvallisuus ensin',
      growth: 'Kasvu ensin',
      stability: 'Vakaus ensin',
      own: 'Oma painotus',
    },
    weightsHint:
      'Liukusäädin kertoo, kuinka paljon tavoite painaa muihin verrattuna. Osuudet ovat aina yhteensä 100\u00A0%.',
    percent: '{n}\u00A0%',
    criteria: {
      safety: { label: 'Potilasturvallisuus', inline: 'potilasturvallisuus' },
      ux: { label: 'Kliininen käyttökokemus', inline: 'kliininen käyttökokemus' },
      debt: { label: 'Tekninen velka', inline: 'teknisen velan vähentäminen' },
      arr: { label: 'Tulojen kasvu', inline: 'tulojen kasvu' },
    },
    held: 'Palkin paksu osa: {goal}.',
    backlogTitle: 'Kehitysjono korkeimmista pisteistä alkaen',
    backlogHint:
      'Kolme ensimmäistä kohdetta otetaan Q3:lle, ja loput odottavat Q4:ää. Palkki näyttää pisteet sadasta. Avaa kohde, niin näet, mistä sen pisteet tulevat.',
    score: 'Pisteet',
    quarter: { now: 'Tehdään Q3:lla', next: 'Tästä alkaa Q4' },
    commit: 'Mukana Q3:lla',
    defer: 'Lykätään Q4:lle',
    effort: { 2: '2 sprinttiä', 3: '3 sprinttiä' },
    separator: ', ',
    up: ['Nousi 1 sijan', 'Nousi 2 sijaa', 'Nousi 3 sijaa', 'Nousi 4 sijaa'],
    down: ['Laski 1 sijan', 'Laski 2 sijaa', 'Laski 3 sijaa', 'Laski 4 sijaa'],
    reason: {
      first: 'Kärjessä, sillä {gain} tuo sille {up}\u00A0pistettä enemmän kuin kohteille keskimäärin.',
      middle:
        'Eniten nostaa {gain} ({up}\u00A0pistettä yli kohteiden keskiarvon) ja eniten laskee {loss} ({down}\u00A0pistettä alle).',
      last: 'Viimeisenä, sillä {loss} tuo sille {down}\u00A0pistettä vähemmän kuin kohteille keskimäärin.',
    },
    result: {
      first: 'Ensimmäisenä: {item}.',
      why: '{goal} tuo sille {points} sen {score}\u00A0pisteestä.',
      waits: 'Q4:ää odottavat: {items}.',
      swaps: 'Tasapainoiseen painotukseen verrattuna Q3:lle tulee: {into}. Pois jää: {out}.',
      reorders: 'Q3:lla ovat samat kolme kohdetta kuin tasapainoisessa painotuksessa, mutta uudessa järjestyksessä.',
    },
    items: {
      audit: {
        title: 'Hoitosuostumusten ja EU MDR:n auditointiloki',
        stakeholder: 'Vaatimustenmukaisuus ja tietosuojavastaava',
        text: 'Pakollinen sääntelyvaatimus, jonka täyttäminen avaa kolmen sairaalaryhmän sopimusten uusimisen.',
      },
      triage: {
        title: 'Leikkausta edeltävien poikkeamien jono hoitajille',
        stakeholder: 'Hoitotyön johto',
        text: 'Vähentää potilaskertomuksen tarkistuksen klikkauksia 52\u00A0% ja estää allergiamerkintöjen jäämisen huomaamatta.',
      },
      sync: {
        title: 'FHIR/HL7-synkronoinnin uudelleenyritysjono',
        stakeholder: 'Alustakehitys',
        text: 'Poistaa potilastietojen synkronoinnin huomaamattomat aikakatkaisut, joista tulee 40\u00A0% tukipyynnöistä.',
      },
      branding: {
        title: 'White label \u2011klinikkaportaalin teemat',
        stakeholder: 'Yritysmyynti',
        text: 'Vetoaa lyhyellä aikavälillä yksityisklinikoihin, ei vaikuta kliiniseen riskiin.',
      },
      intake: {
        title: 'Tekoälyn yhteenveto esitiedoista lähteineen',
        stakeholder: 'Tuotestrategia',
        text: 'Erottaa tuotteen selvästi muista, kun lähteiden tarkistus on pakollinen.',
      },
    },
    note: 'Kohteet, niiden kiinteät pisteet ja kuvausten luvut ovat havainnollistavia. Osuudet, pisteiden jakautuminen, järjestys ja perustelut lasketaan antamistasi painoista. Sijoja verrataan tasapainoiseen järjestykseen, eikä työmäärä vaikuta pisteisiin.',
  },
  ar: {
    presetsLabel: 'نقطة البداية',
    presets: {
      balanced: 'متوازن',
      compliance: 'السلامة أولاً',
      growth: 'النمو أولاً',
      stability: 'الاستقرار أولاً',
      own: 'أوزانك الخاصة',
    },
    weightsHint: 'يحدد كل شريط أهمية الهدف مقارنةً بالأهداف الأخرى، ومجموع الحصص 100% دائماً.',
    percent: '{n}%',
    criteria: {
      safety: { label: 'سلامة المرضى', inline: 'سلامة المرضى' },
      ux: { label: 'تجربة الاستخدام السريرية', inline: 'تجربة الاستخدام السريرية' },
      debt: { label: 'الدين التقني', inline: 'خفض الدين التقني' },
      arr: { label: 'نمو الإيرادات', inline: 'نمو الإيرادات' },
    },
    held: 'الجزء السميك من كل شريط: {goal}.',
    backlogTitle: 'قائمة الأعمال من أعلى نتيجة إلى أدناها',
    backlogHint:
      'تدخل البنود الثلاثة الأولى في الربع الثالث (Q3) وتنتظر البقية الربع الرابع (Q4). يمثّل الشريط النتيجة من 100. افتح أي بند لترى من أين تأتي نقاطه.',
    score: 'النتيجة',
    quarter: { now: 'ننفّذه في Q3', next: 'هنا يبدأ Q4' },
    commit: 'معتمد في Q3',
    defer: 'مؤجل إلى Q4',
    effort: { 2: 'دورتا عمل', 3: '3 دورات عمل' },
    separator: '، ',
    up: ['صعد مرتبة واحدة', 'صعد مرتبتين', 'صعد 3 مراتب', 'صعد 4 مراتب'],
    down: ['نزل مرتبة واحدة', 'نزل مرتبتين', 'نزل 3 مراتب', 'نزل 4 مراتب'],
    reason: {
      first: 'في المرتبة الأولى بفضل {gain}: أعلى من متوسط البنود في هذا الهدف بمقدار {up}\u00A0نقطة.',
      middle:
        'أكثر ما يرفعه {gain} ({up}\u00A0نقطة فوق متوسط البنود)، وأكثر ما يؤخّره {loss} ({down}\u00A0نقطة تحت المتوسط).',
      last: 'في المرتبة الأخيرة بسبب {loss}: أقل من متوسط البنود في هذا الهدف بمقدار {down}\u00A0نقطة.',
    },
    result: {
      first: 'في المرتبة الأولى: {item}.',
      why: 'أكبر نصيب من نقاطه يأتي من {goal}: {points} من أصل {score}.',
      waits: 'وينتظر الربع الرابع: {items}.',
      swaps: 'مقارنةً بالترتيب المتوازن، يدخل إلى Q3: {into}، ويخرج منه: {out}.',
      reorders: 'تبقى في Q3 البنود الثلاثة نفسها كما في الترتيب المتوازن، لكن بترتيب جديد.',
    },
    items: {
      audit: {
        title: 'سجل تدقيق الموافقات السريرية وEU MDR',
        stakeholder: 'فريق الامتثال ومسؤول حماية البيانات',
        text: 'متطلب تنظيمي إلزامي يفتح الباب لتجديد عقود 3 مجموعات مستشفيات.',
      },
      triage: {
        title: 'قائمة الحالات الاستثنائية قبل الجراحة للتمريض',
        stakeholder: 'قيادة التمريض السريري',
        text: 'تقلّل نقرات الممرضين عند مراجعة ملف المريض بنسبة 52% وتمنع إغفال تنبيهات الحساسية.',
      },
      sync: {
        title: 'قائمة إعادة محاولة المزامنة عبر FHIR/HL7',
        stakeholder: 'هندسة المنصة',
        text: 'تزيل حالات انتهاء المهلة الصامتة في مزامنة السجلات الصحية، وهي سبب 40% من تذاكر الدعم.',
      },
      branding: {
        title: 'هويات بوابة العيادات ذات العلامة البيضاء',
        stakeholder: 'مبيعات المؤسسات',
        text: 'جاذبية بيعية عالية على المدى القصير لدى العيادات الخاصة، من دون أي أثر في المخاطر السريرية.',
      },
      intake: {
        title: 'ملخص استقبال المريض بالذكاء الاصطناعي مع مصادره',
        stakeholder: 'استراتيجية المنتج',
        text: 'تميّز كبير عند اقترانه بضوابط إلزامية للتحقق من المصادر.',
      },
    },
    note: 'البنود ودرجاتها الثابتة والأرقام الواردة في أوصافها توضيحية. أما الحصص والنقاط والترتيب والأسباب فتُحسب من أوزانك. تُقاس المراتب مقارنةً بالترتيب المتوازن، ولا يؤثر الجهد في النتيجة.',
  },
};
