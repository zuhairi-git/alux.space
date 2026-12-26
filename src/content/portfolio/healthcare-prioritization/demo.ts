import type { Localized } from '../../schema';

/**
 * Copy of the backlog simulator. The scores and the arithmetic are in
 * src/components/portfolio/demos/healthcare-simulator/model.ts.
 */
interface Criterion {
  /** Name on the slider. */
  label: string;
  /** Name beside a number, where there is little room. */
  short: string;
  /** Name inside a sentence. */
  inline: string;
}

interface Item {
  title: string;
  /** Name in the one-line summary of the order. */
  short: string;
  stakeholder: string;
  text: string;
}

export interface SimulatorCopy {
  presetsLabel: string;
  presets: Record<'balanced' | 'compliance' | 'growth' | 'stability' | 'own', string>;
  weightsTitle: string;
  weightsHint: string;
  total: string;
  /** `{n}` is a whole number. */
  percent: string;
  reset: string;
  criteria: Record<'safety' | 'ux' | 'debt' | 'arr', Criterion>;
  /** `{items}` is the list of short names. */
  orderNow: string;
  separator: string;
  backlogTitle: string;
  backlogHint: string;
  score: string;
  commit: string;
  defer: string;
  effort: Record<2 | 3, string>;
  /** By the number of places, from one to four. */
  up: string[];
  down: string[];
  /** Why an item is where it is. `{gain}` and `{loss}` are criteria, `{up}` and `{down}` points. */
  reason: { first: string; middle: string; last: string };
  items: Record<'audit' | 'triage' | 'sync' | 'branding' | 'intake', Item>;
  note: string;
}

export const simulatorCopy: Localized<SimulatorCopy> = {
  en: {
    presetsLabel: 'Starting point',
    presets: {
      balanced: 'Balanced governance (recommended)',
      compliance: 'Audit & patient safety',
      growth: 'ARR expansion',
      stability: 'Reliability & debt paydown',
      own: 'Your own mix',
    },
    weightsTitle: 'Strategic weights',
    weightsHint: 'Each slider sets how much a goal matters next to the others. The shares always total 100%.',
    total: 'Total',
    percent: '{n}%',
    reset: 'Reset weights',
    criteria: {
      safety: { label: 'Patient safety & compliance', short: 'Safety', inline: 'patient safety' },
      ux: { label: 'Clinical UX impact', short: 'Clinical UX', inline: 'clinical UX' },
      debt: { label: 'Engineering debt reduction', short: 'Debt', inline: 'debt reduction' },
      arr: { label: 'ARR growth', short: 'ARR', inline: 'ARR growth' },
    },
    orderNow: 'Order now: {items}.',
    separator: ', ',
    backlogTitle: 'Backlog, highest score first',
    backlogHint:
      'The first three items are committed to Q3 and the rest are deferred to Q4. The bar is the score out of 100, split by goal; under it, the points an item earns of those the goal has to give.',
    score: 'Score',
    commit: 'Commit Q3',
    defer: 'Defer Q4',
    effort: { 2: '2 sprints', 3: '3 sprints' },
    up: ['Up 1 place', 'Up 2 places', 'Up 3 places', 'Up 4 places'],
    down: ['Down 1 place', 'Down 2 places', 'Down 3 places', 'Down 4 places'],
    reason: {
      first: 'First because of {gain}: {up}\u00A0points more there than the average item.',
      middle:
        'Gains most on {gain} ({up}\u00A0points above the average item) and loses most on {loss} ({down} below).',
      last: 'Last because of {loss}: {down}\u00A0points less there than the average item.',
    },
    items: {
      audit: {
        title: 'Immutable Clinical Consent & EU MDR Audit Log',
        short: 'audit log',
        stakeholder: 'Compliance & DPO',
        text: 'Mandatory regulatory gate unlocking 3 hospital group renewals.',
      },
      triage: {
        title: 'Nurse Pre-Op Exception Triage Queue (1-Screen Flow)',
        short: 'triage queue',
        stakeholder: 'Clinical Nursing Lead',
        text: 'Cuts nurse chart-review clicks by 52% and prevents missed allergy flags.',
      },
      sync: {
        title: 'FHIR / HL7 Sync Retry Queue & Dead-Letter Refactor',
        short: 'sync refactor',
        stakeholder: 'Platform Engineering',
        text: 'Eliminates silent EHR sync timeouts responsible for 40% of support tickets.',
      },
      branding: {
        title: 'White-Label Clinic Portal Multi-Brand Theming',
        short: 'portal theming',
        stakeholder: 'Enterprise Sales',
        text: 'High short-term sales appeal for private clinics, zero clinical risk impact.',
      },
      intake: {
        title: 'Cited AI Patient Intake Summary for Surgeons',
        short: 'AI intake summary',
        stakeholder: 'Product Strategy',
        text: 'High differentiation when paired with mandatory source-verification guardrails.',
      },
    },
    note: 'The items, their fixed scores and the figures in their descriptions are illustrative. The shares, points, order and reasons are calculated from your weights. Places are counted from the balanced order, and effort does not affect the score.',
  },
  fi: {
    presetsLabel: 'Lähtökohta',
    presets: {
      balanced: 'Tasapainoinen (suositus)',
      compliance: 'Auditointi ja potilasturvallisuus',
      growth: 'ARR:n kasvu',
      stability: 'Luotettavuus ja tekninen velka',
      own: 'Oma painotus',
    },
    weightsTitle: 'Strategiset painot',
    weightsHint:
      'Liukusäädin kertoo, kuinka paljon tavoite painaa muihin verrattuna. Osuudet ovat aina yhteensä 100\u00A0%.',
    total: 'Yhteensä',
    percent: '{n}\u00A0%',
    reset: 'Palauta painot',
    criteria: {
      safety: {
        label: 'Potilasturvallisuus ja vaatimustenmukaisuus',
        short: 'Turvallisuus',
        inline: 'potilasturvallisuus',
      },
      ux: { label: 'Kliininen käyttökokemus', short: 'Käyttökokemus', inline: 'kliininen käyttökokemus' },
      debt: { label: 'Teknisen velan vähentäminen', short: 'Tekninen velka', inline: 'teknisen velan vähentäminen' },
      arr: { label: 'ARR:n kasvu', short: 'ARR', inline: 'ARR:n kasvu' },
    },
    orderNow: 'Järjestys nyt: {items}.',
    separator: ', ',
    backlogTitle: 'Kehitysjono korkeimmista pisteistä alkaen',
    backlogHint:
      'Kolme ensimmäistä kohdetta otetaan Q3:lle ja loput lykätään Q4:lle. Palkki näyttää pisteet sadasta tavoitteittain. Sen alla näet, montako pistettä kohde saa kunkin tavoitteen enimmäismäärästä.',
    score: 'Pisteet',
    commit: 'Mukana Q3:lla',
    defer: 'Lykätään Q4:lle',
    effort: { 2: '2 sprinttiä', 3: '3 sprinttiä' },
    up: ['Nousi 1 sijan', 'Nousi 2 sijaa', 'Nousi 3 sijaa', 'Nousi 4 sijaa'],
    down: ['Laski 1 sijan', 'Laski 2 sijaa', 'Laski 3 sijaa', 'Laski 4 sijaa'],
    reason: {
      first: 'Kärjessä, sillä {gain} tuo sille {up}\u00A0pistettä enemmän kuin kohteille keskimäärin.',
      middle:
        'Eniten nostaa {gain} ({up}\u00A0pistettä yli kohteiden keskiarvon) ja eniten laskee {loss} ({down}\u00A0pistettä alle).',
      last: 'Viimeisenä, sillä {loss} tuo sille {down}\u00A0pistettä vähemmän kuin kohteille keskimäärin.',
    },
    items: {
      audit: {
        title: 'Muuttumaton loki hoitosuostumuksille ja EU MDR \u2011auditoinneille',
        short: 'auditointiloki',
        stakeholder: 'Vaatimustenmukaisuus ja tietosuojavastaava',
        text: 'Pakollinen sääntelyvaatimus, jonka täyttäminen avaa kolmen sairaalaryhmän sopimusten uusimisen.',
      },
      triage: {
        title: 'Leikkausta edeltävien poikkeamien triagejono sairaanhoitajille (yksi näkymä)',
        short: 'triagejono',
        stakeholder: 'Hoitotyön johto',
        text: 'Vähentää potilaskertomuksen tarkistuksen klikkauksia 52\u00A0% ja estää allergiamerkintöjen jäämisen huomaamatta.',
      },
      sync: {
        title: 'FHIR/HL7-synkronoinnin uudelleenyritys- ja dead letter \u2011jonojen refaktorointi',
        short: 'synkronoinnin refaktorointi',
        stakeholder: 'Alustakehitys',
        text: 'Poistaa potilastietojen synkronoinnin huomaamattomat aikakatkaisut, joista tulee 40\u00A0% tukipyynnöistä.',
      },
      branding: {
        title: 'White label \u2011klinikkaportaalin teemat usealle brändille',
        short: 'portaalin teemat',
        stakeholder: 'Yritysmyynti',
        text: 'Vetoaa lyhyellä aikavälillä yksityisklinikoihin, ei vaikuta kliiniseen riskiin.',
      },
      intake: {
        title: 'Tekoälyn laatima esitietojen yhteenveto kirurgeille lähdeviitteineen',
        short: 'esitietojen yhteenveto',
        stakeholder: 'Tuotestrategia',
        text: 'Erottaa tuotteen selvästi muista, kun lähteiden tarkistus on pakollinen.',
      },
    },
    note: 'Kohteet, niiden kiinteät pisteet ja kuvausten luvut ovat havainnollistavia. Osuudet, pisteiden jakautuminen, järjestys ja perustelut lasketaan antamistasi painoista. Sijoja verrataan tasapainoiseen järjestykseen, eikä työmäärä vaikuta pisteisiin.',
  },
  ar: {
    presetsLabel: 'نقطة البداية',
    presets: {
      balanced: 'حوكمة متوازنة (موصى بها)',
      compliance: 'التدقيق وسلامة المرضى',
      growth: 'توسيع ARR',
      stability: 'الموثوقية وسداد الدين التقني',
      own: 'أوزانك الخاصة',
    },
    weightsTitle: 'الأوزان الاستراتيجية',
    weightsHint: 'يحدد كل شريط أهمية الهدف مقارنةً بالأهداف الأخرى، ومجموع الحصص 100% دائماً.',
    total: 'المجموع',
    percent: '{n}%',
    reset: 'إعادة ضبط الأوزان',
    criteria: {
      safety: { label: 'سلامة المرضى والامتثال', short: 'السلامة', inline: 'سلامة المرضى' },
      ux: { label: 'أثر تجربة الاستخدام السريرية', short: 'تجربة الاستخدام', inline: 'تجربة الاستخدام السريرية' },
      debt: { label: 'خفض الدين التقني', short: 'الدين التقني', inline: 'خفض الدين التقني' },
      arr: { label: 'نمو الإيرادات السنوية المتكررة (ARR)', short: 'ARR', inline: 'نمو الإيرادات' },
    },
    orderNow: 'الترتيب الآن: {items}.',
    separator: '، ',
    backlogTitle: 'قائمة الأعمال من أعلى نتيجة إلى أدناها',
    backlogHint:
      'تُعتمد البنود الثلاثة الأولى للربع الثالث (Q3) وتُؤجَّل البقية إلى الربع الرابع (Q4). يمثّل الشريط النتيجة من 100 موزّعة على الأهداف، وتحته النقاط التي يحصل عليها البند من أقصى ما يمنحه كل هدف.',
    score: 'النتيجة',
    commit: 'معتمد في Q3',
    defer: 'مؤجل إلى Q4',
    effort: { 2: 'دورتا عمل', 3: '3 دورات عمل' },
    up: ['صعد مرتبة واحدة', 'صعد مرتبتين', 'صعد 3 مراتب', 'صعد 4 مراتب'],
    down: ['نزل مرتبة واحدة', 'نزل مرتبتين', 'نزل 3 مراتب', 'نزل 4 مراتب'],
    reason: {
      first: 'في المرتبة الأولى بفضل {gain}: أعلى من متوسط البنود في هذا الهدف بمقدار {up}\u00A0نقطة.',
      middle:
        'أكثر ما يرفعه {gain} ({up}\u00A0نقطة فوق متوسط البنود)، وأكثر ما يؤخّره {loss} ({down}\u00A0نقطة تحت المتوسط).',
      last: 'في المرتبة الأخيرة بسبب {loss}: أقل من متوسط البنود في هذا الهدف بمقدار {down}\u00A0نقطة.',
    },
    items: {
      audit: {
        title: 'سجل غير قابل للتعديل للموافقات السريرية وتدقيق EU MDR',
        short: 'سجل التدقيق',
        stakeholder: 'فريق الامتثال ومسؤول حماية البيانات',
        text: 'متطلب تنظيمي إلزامي يفتح الباب لتجديد عقود 3 مجموعات مستشفيات.',
      },
      triage: {
        title: 'قائمة فرز الحالات الاستثنائية قبل الجراحة لطاقم التمريض (في شاشة واحدة)',
        short: 'قائمة الفرز',
        stakeholder: 'قيادة التمريض السريري',
        text: 'تقلّل نقرات الممرضين عند مراجعة ملف المريض بنسبة 52% وتمنع إغفال تنبيهات الحساسية.',
      },
      sync: {
        title: 'إعادة هيكلة إعادة المحاولة والرسائل المتعذرة في مزامنة FHIR / HL7',
        short: 'إعادة هيكلة المزامنة',
        stakeholder: 'هندسة المنصة',
        text: 'تزيل حالات انتهاء المهلة الصامتة في مزامنة السجلات الصحية، وهي سبب 40% من تذاكر الدعم.',
      },
      branding: {
        title: 'بوابة عيادات بعلامة بيضاء تدعم هويات بصرية متعددة',
        short: 'هويات البوابة',
        stakeholder: 'مبيعات المؤسسات',
        text: 'جاذبية بيعية عالية على المدى القصير لدى العيادات الخاصة، من دون أي أثر في المخاطر السريرية.',
      },
      intake: {
        title: 'ملخص لبيانات استقبال المريض يعدّه الذكاء الاصطناعي للجرّاحين مع ذكر المصادر',
        short: 'ملخص الاستقبال',
        stakeholder: 'استراتيجية المنتج',
        text: 'تميّز كبير عند اقترانه بضوابط إلزامية للتحقق من المصادر.',
      },
    },
    note: 'البنود ودرجاتها الثابتة والأرقام الواردة في أوصافها توضيحية. أما الحصص والنقاط والترتيب والأسباب فتُحسب من أوزانك. تُقاس المراتب مقارنةً بالترتيب المتوازن، ولا يؤثر الجهد في النتيجة.',
  },
};
