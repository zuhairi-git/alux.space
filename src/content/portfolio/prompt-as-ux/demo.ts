import type { Localized } from '../../schema';

/** The words of the comparator. The prompt itself comes from src/content/prompts. */

export const PROMPT_PARTS = ['role', 'context', 'constraints', 'output', 'recovery'] as const;
export type PromptPart = (typeof PROMPT_PARTS)[number];

export interface PromptDemoCopy {
  vagueTitle: string;
  builtTitle: string;
  partsTitle: string;
  /** {n} of {total} parts are left to guess. */
  guess: string;
  open: string;
  settled: string;
  /** `open`: what a missing part leaves to the model. `settled`: what the part decides. */
  parts: Record<PromptPart, { name: string; open: string; settled: string }>;
  domain: string;
  constraint: string;
  allOn: string;
  allOff: string;
  copy: string;
  copied: string;
  copyFailed: string;
  bare: string;
  link: string;
  method: string;
  origin: string;
}

/**
 * The hurried version of the request, and the one line the blueprint lacks.
 * Both were written for this demo. Prompts are in English everywhere, as they
 * are in the lab.
 */
export const VAGUE_PROMPT = 'Look at our backlog and tell me what to build next.';
export const RECOVERY_LINE =
  'If a candidate lacks the facts for a score, mark it "not scored" and ask one question about it. Do not estimate.';

export const promptDemo: Localized<PromptDemoCopy> = {
  en: {
    vagueTitle: 'The vague prompt',
    builtTitle: 'The same request as an interface',
    partsTitle: 'The parts',
    guess: 'Left to guess: {n} of {total}',
    open: 'Left to guess',
    settled: 'Settled',
    parts: {
      role: {
        name: 'Role',
        open: 'Whose judgement to use. An engineer, a salesperson and a product owner would each choose differently.',
        settled: 'The answer has to argue as a product owner who must choose.',
      },
      context: {
        name: 'Context',
        open: 'Which field this is. Nothing in the prompt mentions {domain}.',
        settled: 'The backlog belongs to {domain}, and the prompt says so.',
      },
      constraints: {
        name: 'Constraints',
        open: 'What limits the choice. The model picks its own criteria, and “{constraint}” never comes up.',
        settled: '“{constraint}” sets the limit, and four criteria have fixed weights.',
      },
      output: {
        name: 'Output format',
        open: 'What to hand back. A list, a table and an essay would all be correct.',
        settled: 'Three deliverables are named, so you can check whether all of them came back.',
      },
      recovery: {
        name: 'Error recovery',
        open: 'What to do with a gap. Nothing in the prompt forbids an invented number.',
        settled: 'A missing fact has to be marked and asked about, not filled in.',
      },
    },
    domain: 'Domain',
    constraint: 'Limit',
    allOn: 'All in',
    allOff: 'All out',
    copy: 'Copy the prompt',
    copied: 'Copied',
    copyFailed: 'Copying did not work. Select the text and copy it by hand.',
    bare: 'Without its parts, this is the vague prompt again.',
    link: 'Open the full blueprint in the lab',
    method:
      'No model is called here. Each part has one fixed sentence about what the prompt leaves open without it. To see the difference in an answer, copy both prompts into the model you use.',
    origin:
      'The first four parts are the lab’s blueprint, word for word. It has no line for error recovery, so that one was written for this comparison.',
  },
  fi: {
    vagueTitle: 'Väljä kehote',
    builtTitle: 'Sama pyyntö käyttöliittymänä',
    partsTitle: 'Osat',
    guess: 'Arvattavaksi jää: {n}/{total}',
    open: 'Jää arvattavaksi',
    settled: 'Päätetty',
    parts: {
      role: {
        name: 'Rooli',
        open: 'Kenen harkintaa käyttää. Kehittäjä, myyjä ja tuoteomistaja valitsisivat kukin eri tavalla.',
        settled: 'Vastauksen on perusteltava valinta kuten tuoteomistaja, jonka on pakko valita.',
      },
      context: {
        name: 'Konteksti',
        open: 'Mikä toimiala on kyseessä. Kehotteessa ei mainita sanaakaan tästä: {domain}.',
        settled: 'Kehote kertoo, mille toimialalle kehitysjono kuuluu: {domain}.',
      },
      constraints: {
        name: 'Reunaehdot',
        open: 'Mikä rajaa valintaa. Tekoäly keksii omat arviointiperusteensa, eikä tämä tule puheeksi: ”{constraint}”.',
        settled: 'Rajan asettaa ”{constraint}”, ja neljällä arviointiperusteella on kiinteät painot.',
      },
      output: {
        name: 'Vastauksen muoto',
        open: 'Mitä palauttaa. Lista, taulukko ja essee olisivat kaikki oikeita vastauksia.',
        settled: 'Kolme tuotosta on nimetty, joten voit tarkistaa, tulivatko ne kaikki.',
      },
      recovery: {
        name: 'Virhetilanteet',
        open: 'Mitä tehdä, kun tieto puuttuu. Mikään kehotteessa ei kiellä keksimästä lukua.',
        settled: 'Puuttuva tieto on merkittävä ja siitä on kysyttävä. Aukkoa ei saa täyttää arvauksella.',
      },
    },
    domain: 'Toimiala',
    constraint: 'Rajoite',
    allOn: 'Kaikki mukaan',
    allOff: 'Kaikki pois',
    copy: 'Kopioi kehote',
    copied: 'Kopioitu',
    copyFailed: 'Kopiointi ei onnistunut. Valitse teksti ja kopioi se käsin.',
    bare: 'Ilman osiaan tämä on taas väljä kehote.',
    link: 'Avaa koko malli laboratoriossa',
    method:
      'Tässä ei kutsuta mitään tekoälymallia. Jokaisella osalla on yksi kiinteä lause siitä, mitä kehote jättää ilman sitä auki. Jos haluat nähdä eron vastauksissa, kopioi molemmat kehotteet käyttämääsi tekoälyyn.',
    origin:
      'Neljä ensimmäistä osaa ovat sanasta sanaan laboratorion mallista. Mallissa ei ole riviä virhetilanteille, joten se on kirjoitettu tätä vertailua varten. Kehotteet ovat englanniksi kuten laboratoriossa.',
  },
  ar: {
    vagueTitle: 'الأمر الفضفاض',
    builtTitle: 'الطلب نفسه في صورة واجهة',
    partsTitle: 'الأجزاء',
    guess: 'متروك للتخمين: {n} من {total}',
    open: 'متروك للتخمين',
    settled: 'محسوم',
    parts: {
      role: {
        name: 'الدور',
        open: 'حكم مَن يُعتمد. المهندس والبائع ومالك المنتج سيختار كل منهم اختياراً مختلفاً.',
        settled: 'على الإجابة أن تبرر الاختيار كما يفعل مالك منتج مضطر إلى الحسم.',
      },
      context: {
        name: 'السياق',
        open: 'ما المجال. لا يرد في الأمر أي ذكر لهذا: \u2068{domain}\u2069.',
        settled: 'يذكر الأمر المجال الذي تنتمي إليه قائمة الأعمال: \u2068{domain}\u2069.',
      },
      constraints: {
        name: 'القيود',
        open: 'ما الذي يحدّ الاختيار. يضع النموذج معاييره بنفسه، ولا يُذكر هذا إطلاقاً: «\u2068{constraint}\u2069».',
        settled: 'الحد هو «\u2068{constraint}\u2069»، ولأربعة معايير أوزان ثابتة.',
      },
      output: {
        name: 'شكل المخرجات',
        open: 'ما الذي يُسلَّم. القائمة والجدول والمقالة كلها إجابات صحيحة.',
        settled: 'المخرجات الثلاثة مسماة، فيمكنك التحقق من وصولها كلها.',
      },
      recovery: {
        name: 'معالجة الأخطاء',
        open: 'ما العمل عند نقص المعلومة. لا شيء في الأمر يمنع اختلاق رقم.',
        settled: 'يجب وضع علامة على المعلومة الناقصة والسؤال عنها، لا ملؤها.',
      },
    },
    domain: 'المجال',
    constraint: 'الحد',
    allOn: 'أضف الكل',
    allOff: 'احذف الكل',
    copy: 'انسخ الأمر',
    copied: 'تم النسخ',
    copyFailed: 'تعذّر النسخ. حدّد النص وانسخه يدوياً.',
    bare: 'من دون أجزائه يعود الأمر فضفاضاً كما كان.',
    link: 'افتح القالب الكامل في المختبر',
    method:
      'لا يُستدعى أي نموذج هنا. لكل جزء جملة ثابتة تقول ما يتركه الأمر مفتوحاً من دونه. لترى الفرق في الإجابة نفسها، انسخ الأمرين إلى النموذج الذي تستخدمه.',
    origin:
      'الأجزاء الأربعة الأولى من قالب المختبر حرفياً. وليس في القالب سطر لمعالجة الأخطاء، فكُتب هذا السطر من أجل المقارنة. الأوامر بالإنجليزية كما في المختبر.',
  },
};
