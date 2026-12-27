import { localize, type Localized } from '../../schema';

/**
 * Data and copy of the before-and-after demo.
 *
 * The minutes are illustrative (decision D2). They are the only numbers
 * written down here: every percentage and total on screen is worked out from
 * them, so the page cannot contradict itself.
 */

export type View = 'before' | 'after' | 'both';
export type Side = 'before' | 'after';

export type TaskId = 'drafting' | 'analysis' | 'reporting';

/** Active minutes spent on each task for one report. */
export const tasks: { id: TaskId; before: number; after: number }[] = [
  { id: 'drafting', before: 22, after: 7 },
  { id: 'analysis', before: 65, after: 4 },
  { id: 'reporting', before: 38, after: 9 },
];

export const REPORTS = { min: 1, max: 20, start: 4 };

/** A word in the forms its language needs. `{n}` is the number. */
type Plural = Partial<Record<Intl.LDMLPluralRule, string>> & { other: string };

export interface DemoCopy {
  chartTitle: string;
  viewLabel: string;
  views: Record<View, string>;
  /** Read out when the view changes. */
  shown: Record<View, string>;
  tasks: Record<TaskId, { title: string } & Record<Side, string>>;
  total: { title: string } & Record<Side, string>;
  change: string;
  monthTitle: string;
  reportsLabel: string;
  reportsHint: string;
  sides: Record<Side, string>;
  difference: string;
  perReport: string;
  /** Read out when the number of reports changes. */
  monthResult: string;
  reports: Plural;
  hours: Plural;
  minutes: Plural;
  /** Between the hours and the minutes. */
  joiner: string;
  source: string;
}

export const copy: Localized<DemoCopy> = {
  en: {
    chartTitle: 'Active work for one report',
    viewLabel: 'Workflow to show',
    views: { before: 'Before', after: 'After', both: 'Both' },
    shown: {
      before: 'Showing the manual workflow.',
      after: 'Showing the workflow with embedded AI.',
      both: 'Showing both workflows.',
    },
    tasks: {
      drafting: {
        title: 'Survey design',
        before: 'Manual question drafting',
        after: 'Intent-guided survey structuring',
      },
      analysis: {
        title: 'Open-text analysis',
        before: 'CSV export & tagging 600+ open answers',
        after: 'Source-linked theme clustering',
      },
      reporting: {
        title: 'Executive reporting',
        before: 'Slide summary writing',
        after: 'Editable executive brief draft',
      },
    },
    total: { title: 'All three tasks', before: 'Legacy manual workflow', after: 'Embedded AI workflow' },
    change: '−{n}%',
    monthTitle: 'Active work in a month',
    reportsLabel: 'Reports a month',
    reportsHint: 'Set your own number. Four is only a starting point.',
    sides: { before: 'Before', after: 'After' },
    difference: 'Difference',
    perReport: '{time} per report',
    monthResult: '{reports}: {before} before, {after} after.',
    reports: { one: '{n} report a month', other: '{n} reports a month' },
    hours: { other: '{n} h' },
    minutes: { other: '{n} min' },
    joiner: ' ',
    source:
      'Illustrative timings, not production telemetry. The percentages and monthly totals are calculated from the minutes shown here.',
  },
  fi: {
    chartTitle: 'Yhden raportin aktiivinen työ',
    viewLabel: 'Näytettävä työnkulku',
    views: { before: 'Ennen', after: 'Jälkeen', both: 'Molemmat' },
    shown: {
      before: 'Näkyvissä on manuaalinen työnkulku.',
      after: 'Näkyvissä on työnkulku, johon tekoäly on upotettu.',
      both: 'Näkyvissä ovat molemmat työnkulut.',
    },
    tasks: {
      drafting: {
        title: 'Kyselysuunnittelu',
        before: 'Kysymysten laatiminen käsin',
        after: 'Kyselyn rakentaminen tavoitteen pohjalta',
      },
      analysis: {
        title: 'Avointen vastausten analyysi',
        before: 'CSV-vienti ja yli 600 avoimen vastauksen luokittelu',
        after: 'Teemojen ryhmittely lähteineen',
      },
      reporting: {
        title: 'Johdon raportointi',
        before: 'Yhteenvedon kirjoittaminen dioille',
        after: 'Muokattava luonnos johdon tiivistelmästä',
      },
    },
    total: {
      title: 'Kaikki kolme vaihetta',
      before: 'Aiempi manuaalinen työnkulku',
      after: 'Työnkulku, johon tekoäly on upotettu',
    },
    change: '−{n}\u00A0%',
    monthTitle: 'Aktiivinen työ kuukaudessa',
    reportsLabel: 'Raportteja kuukaudessa',
    reportsHint: 'Aseta oma määräsi. Neljä on vain lähtökohta.',
    sides: { before: 'Ennen', after: 'Jälkeen' },
    difference: 'Erotus',
    perReport: '{time} raporttia kohden',
    monthResult: '{reports}: ennen {before}, jälkeen {after}.',
    reports: { one: '{n} raportti kuukaudessa', other: '{n} raporttia kuukaudessa' },
    hours: { other: '{n} t' },
    minutes: { other: '{n} min' },
    joiner: ' ',
    source:
      'Havainnollistavat ajat, ei tuotantodataa. Prosentit ja kuukausisummat lasketaan tässä näkyvistä minuuteista.',
  },
  ar: {
    chartTitle: 'العمل الفعلي لتقرير واحد',
    viewLabel: 'سير العمل المعروض',
    views: { before: 'قبل', after: 'بعد', both: 'كلاهما' },
    shown: {
      before: 'يُعرض سير العمل اليدوي.',
      after: 'يُعرض سير العمل بذكاء مدمج.',
      both: 'يُعرض سيرا العمل معاً.',
    },
    tasks: {
      drafting: {
        title: 'تصميم الاستبيان',
        before: 'صياغة الأسئلة يدوياً',
        after: 'بناء الاستبيان انطلاقاً من الهدف',
      },
      analysis: {
        title: 'تحليل الإجابات المفتوحة',
        before: 'تصدير CSV وتصنيف أكثر من 600 إجابة مفتوحة',
        after: 'تجميع الموضوعات مع ربطها بمصادرها',
      },
      reporting: {
        title: 'التقارير التنفيذية',
        before: 'كتابة ملخص الشرائح',
        after: 'مسودة موجز تنفيذي قابلة للتعديل',
      },
    },
    total: { title: 'المهام الثلاث معاً', before: 'سير العمل اليدوي السابق', after: 'سير العمل بذكاء مدمج' },
    change: '−{n}%',
    monthTitle: 'العمل الفعلي في الشهر',
    reportsLabel: 'عدد التقارير في الشهر',
    reportsHint: 'حدّد العدد الذي يناسبك. الرقم 4 مجرد نقطة بداية.',
    sides: { before: 'قبل', after: 'بعد' },
    difference: 'الفرق',
    perReport: '{time} لكل تقرير',
    monthResult: '{reports}: {before} قبل الدمج، و{after} بعده.',
    reports: {
      one: 'تقرير واحد في الشهر',
      two: 'تقريران في الشهر',
      few: '{n} تقارير في الشهر',
      many: '{n} تقريراً في الشهر',
      other: '{n} تقرير في الشهر',
    },
    hours: { one: 'ساعة', two: 'ساعتان', few: '{n} ساعات', many: '{n} ساعة', other: '{n} ساعة' },
    minutes: { few: '{n} دقائق', many: '{n} دقيقة', other: '{n} دقيقة' },
    joiner: ' و',
    source: 'أزمنة توضيحية وليست قياسات فعلية من المنصة. تُحسب النسب والمجاميع الشهرية من الدقائق المعروضة هنا.',
  },
};

const fill = (text: string, values: Record<string, string>) =>
  text.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? '');

/** The copy of a language, with its numbers put into words. */
export function demoText(locale: string) {
  const text = localize(copy, locale);
  const rules = new Intl.PluralRules(text === copy.en ? 'en' : locale);
  const count = (n: number, forms: Plural) => fill(forms[rules.select(n)] ?? forms.other, { n: String(n) });

  const minutes = (n: number) => count(n, text.minutes);
  const duration = (total: number) => {
    const hours = Math.floor(total / 60);
    const rest = total % 60;
    if (hours === 0) return minutes(rest);
    return rest === 0 ? count(hours, text.hours) : count(hours, text.hours) + text.joiner + minutes(rest);
  };

  return {
    text,
    minutes,
    duration,
    change: (before: number, after: number) =>
      fill(text.change, { n: String(Math.round((1 - after / before) * 100)) }),
    perReport: (n: number) => fill(text.perReport, { time: minutes(n) }),
    monthResult: (reports: number, before: number, after: number) =>
      fill(text.monthResult, {
        reports: count(reports, text.reports),
        before: duration(before),
        after: duration(after),
      }),
  };
}
