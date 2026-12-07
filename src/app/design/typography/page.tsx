'use client';

import React, { useEffect, useRef, useState } from 'react';
import Text, { TEXT_VARIANTS, type TextVariant } from '@/components/ui/Text';
import Heading from '@/components/ui/Heading';
import Prose from '@/components/ui/Prose';

/**
 * Typography specimen.
 *
 * The reference for the type scale: every role, in each of the three scripts
 * the site ships (English, Finnish, Arabic), with the values the browser has
 * actually computed printed beside each sample. Use it to review a change to
 * tokens.css §3 before it reaches a page.
 */

type Script = 'en' | 'fi' | 'ar';

const SCRIPTS: Array<{ id: Script; label: string; note: string }> = [
  { id: 'en', label: 'English', note: 'Latin' },
  { id: 'fi', label: 'Suomi', note: 'Latin, long compounds' },
  { id: 'ar', label: 'العربية', note: 'Arabic, right to left' },
];

type Sample = Record<Script, string>;

const EDITORIAL: Array<{ variant: TextVariant; use: string; sample: Sample }> = [
  {
    variant: 'display',
    use: 'One per page: the Home hero and case-study titles.',
    sample: {
      en: 'Design that earns trust',
      fi: 'Muotoilu, joka ansaitsee luottamuksen',
      ar: 'تصميم يكسب الثقة',
    },
  },
  {
    variant: 'h1',
    use: 'Page title.',
    sample: {
      en: 'Selected work, 2019 to 2026',
      fi: 'Valikoidut työt 2019–2026',
      ar: 'أعمال مختارة من 2019 إلى 2026',
    },
  },
  {
    variant: 'h2',
    use: 'Section title.',
    sample: {
      en: 'How the research changed the brief',
      fi: 'Miten käyttäjätutkimus muutti toimeksiantoa',
      ar: 'كيف غيّر البحث ملامح المشروع',
    },
  },
  {
    variant: 'h3',
    use: 'Sub-section and large card title.',
    sample: {
      en: 'What we measured, and what we left out',
      fi: 'Mitä mittasimme ja mitä jätimme pois',
      ar: 'ما قسناه وما استبعدناه',
    },
  },
  {
    variant: 'h4',
    use: 'Card title, list group heading.',
    sample: {
      en: 'Accessibility review',
      fi: 'Saavutettavuusarviointi',
      ar: 'مراجعة إمكانية الوصول',
    },
  },
  {
    variant: 'lead',
    use: 'The opening paragraph under a title.',
    sample: {
      en: 'A survey platform used by thousands of teams, redesigned so that the first useful insight arrives in minutes rather than hours.',
      fi: 'Tuhansien tiimien käyttämä kyselyalusta, joka suunniteltiin uudelleen niin, että ensimmäinen hyödyllinen havainto syntyy minuuteissa.',
      ar: 'منصة استبيانات تستخدمها آلاف الفرق، أُعيد تصميمها ليصل المستخدم إلى أول نتيجة مفيدة خلال دقائق لا ساعات.',
    },
  },
  {
    variant: 'reading',
    use: 'Article and case-study prose.',
    sample: {
      en: 'Most of the friction was not in the interface at all. It sat in the handover between people, where context was lost and decisions were made twice.',
      fi: 'Suurin osa kitkasta ei ollut käyttöliittymässä. Se syntyi työn siirtyessä ihmiseltä toiselle, jolloin asiayhteys katosi ja päätökset tehtiin kahdesti.',
      ar: 'لم يكن معظم التعقيد في الواجهة نفسها، بل في انتقال العمل بين الأشخاص، حيث يضيع السياق وتُتخذ القرارات مرتين.',
    },
  },
  {
    variant: 'body',
    use: 'Default text everywhere else.',
    sample: {
      en: 'Each case study opens with the problem, the constraints and the outcome, so a reader can decide in a few seconds whether to keep going.',
      fi: 'Jokainen tapaustutkimus alkaa ongelmasta, rajoitteista ja lopputuloksesta, jotta lukija voi päättää nopeasti, jatkaako lukemista.',
      ar: 'تبدأ كل دراسة حالة بالمشكلة والقيود والنتيجة، ليقرر القارئ خلال ثوانٍ إن كان سيكمل القراءة.',
    },
  },
  {
    variant: 'body-sm',
    use: 'Card descriptions, secondary paragraphs.',
    sample: {
      en: 'Interactive prototype with real data flows and three themes.',
      fi: 'Vuorovaikutteinen prototyyppi, jossa on aidot tietovirrat ja kolme teemaa.',
      ar: 'نموذج تفاعلي بتدفقات بيانات حقيقية وثلاث سمات.',
    },
  },
  {
    variant: 'caption',
    use: 'Image captions, dates, reading time.',
    sample: {
      en: 'Published 28 June 2023 · 8 min read',
      fi: 'Julkaistu 28.6.2023 · lukuaika 8 min',
      ar: 'نُشر في 28 يونيو 2023 · 8 دقائق قراءة',
    },
  },
  {
    variant: 'micro',
    use: 'The smallest text on the site. Badges, tags, footnotes.',
    sample: {
      en: 'Illustrative figure',
      fi: 'Suuntaa-antava luku',
      ar: 'رقم توضيحي',
    },
  },
  {
    variant: 'kicker',
    use: 'The label above a title. At most one per section.',
    sample: {
      en: 'Case study',
      fi: 'Tapaustutkimus',
      ar: 'دراسة حالة',
    },
  },
  {
    variant: 'metric',
    use: 'Headline numbers.',
    sample: { en: '67 → 81', fi: '67 → 81', ar: '67 ← 81' },
  },
];

const INTERFACE: Array<{ variant: TextVariant; use: string; sample: Sample }> = [
  {
    variant: 'ui-title',
    use: 'Screen or panel title.',
    sample: { en: 'Workflow portal', fi: 'Työnkulkuportaali', ar: 'بوابة سير العمل' },
  },
  {
    variant: 'ui-heading',
    use: 'Card and group heading.',
    sample: { en: 'Pending approvals', fi: 'Odottavat hyväksynnät', ar: 'الموافقات المعلّقة' },
  },
  {
    variant: 'ui-body',
    use: 'Default text in product UI.',
    sample: {
      en: 'Three requests are waiting for your review.',
      fi: 'Kolme pyyntöä odottaa tarkistustasi.',
      ar: 'ثلاثة طلبات بانتظار مراجعتك.',
    },
  },
  {
    variant: 'ui-label',
    use: 'Buttons, form labels, tabs, menu items.',
    sample: { en: 'Assign reviewer', fi: 'Määritä tarkistaja', ar: 'تعيين مراجع' },
  },
  {
    variant: 'ui-meta',
    use: 'Timestamps, helper text, table headers.',
    sample: { en: 'Updated 4 minutes ago', fi: 'Päivitetty 4 minuuttia sitten', ar: 'حُدّث قبل 4 دقائق' },
  },
  {
    variant: 'ui-data',
    use: 'Ids, codes and table numerals. Mono, fixed-width digits.',
    sample: { en: 'REQ-20418 · 1,204.50', fi: 'REQ-20418 · 1 204,50', ar: 'REQ-20418 · 1,204.50' },
  },
  {
    variant: 'ui-metric',
    use: 'KPI tiles.',
    sample: { en: '94.2%', fi: '94,2 %', ar: '94.2%' },
  },
];

const FAMILIES: Array<{ name: string; role: string; cls: string; sample: string; dir?: 'rtl' }> = [
  {
    name: 'Plus Jakarta Sans',
    role: 'Display: headings from 18px up.',
    cls: 'font-display',
    sample: 'Rag Qy 0123456789 ÄÖÅ äöå',
  },
  {
    name: 'Inter',
    role: 'Text: body copy and interface.',
    cls: 'font-text',
    sample: 'Rag Qy Il1 O0 0123456789 ÄÖÅ äöå',
  },
  {
    name: 'JetBrains Mono',
    role: 'Mono: code, ids, data and the kicker.',
    cls: 'font-mono',
    sample: 'Il1 O0 {} => 0123456789',
  },
  {
    name: 'IBM Plex Sans Arabic',
    role: 'Arabic: every role, up to weight 700.',
    cls: 'font-arabic',
    sample: 'أبجد هوز حطي كلمن ٠١٢٣٤٥٦٧٨٩',
    dir: 'rtl',
  },
];

/** Prints what the browser computed for the element it is given. */
function useComputedType(ref: React.RefObject<HTMLElement | null>, deps: unknown[]) {
  const [value, setValue] = useState('');

  useEffect(() => {
    const read = () => {
      const el = ref.current?.firstElementChild as HTMLElement | null;
      if (!el) return;
      const cs = getComputedStyle(el);
      const size = parseFloat(cs.fontSize);
      const line = parseFloat(cs.lineHeight);
      const track = parseFloat(cs.letterSpacing);
      const parts = [
        `${Math.round(size * 10) / 10}/${Number.isNaN(line) ? 'normal' : Math.round(line * 10) / 10}`,
        cs.fontWeight,
      ];
      if (!Number.isNaN(track) && track !== 0) {
        parts.push(`${Math.round((track / size) * 1000) / 1000}em`);
      }
      setValue(parts.join(' · '));
    };
    read();
    document.fonts?.ready.then(read);
    window.addEventListener('resize', read);
    return () => window.removeEventListener('resize', read);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return value;
}

function RoleRow({
  variant,
  use,
  sample,
  script,
}: {
  variant: TextVariant;
  use: string;
  sample: string;
  script: Script;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const computed = useComputedType(ref, [script, variant]);

  return (
    <div className="grid grid-cols-1 gap-x-8 gap-y-2 border-t border-[var(--border-subtle)] py-5 md:grid-cols-[13rem_minmax(0,1fr)]">
      <div dir="ltr" lang="en" className="space-y-1">
        <div className="type-ui-data text-[var(--foreground)]">{TEXT_VARIANTS[variant].cls}</div>
        <div className="type-ui-meta nums-tabular text-[var(--muted-foreground)]">{computed}</div>
        <div className="type-ui-meta text-[var(--muted-foreground)]">{use}</div>
      </div>
      <div ref={ref} className="min-w-0">
        <Text variant={variant} as="div">
          {sample}
        </Text>
      </div>
    </div>
  );
}

function SectionTitle({ kicker, title, children }: { kicker: string; title: string; children?: React.ReactNode }) {
  return (
    <header dir="ltr" lang="en" className="mb-4 space-y-2">
      <Text variant="kicker" tone="primary">
        {kicker}
      </Text>
      <Heading level={2}>{title}</Heading>
      {children && (
        <Text variant="body-sm" tone="muted" measure="reading">
          {children}
        </Text>
      )}
    </header>
  );
}

export default function TypographySpecimenPage() {
  const [script, setScript] = useState<Script>('en');
  const dir = script === 'ar' ? 'rtl' : 'ltr';

  return (
    <div className="space-y-20 pb-24">
      {/* Intro */}
      <header className="space-y-4">
        <Text variant="kicker" tone="primary">
          Foundations
        </Text>
        <Heading level={1}>Typography</Heading>
        <Text variant="lead" tone="muted" measure="lead">
          Every type role on the site, in the three scripts it ships in. The figures beside each sample are read
          from the browser, so they are the values in effect at this window width.
        </Text>
        <ul className="grid gap-3 pt-2 md:grid-cols-3">
          {[
            ['A size never travels alone', 'Each role sets family, size, line height, tracking and weight together.'],
            ['12px is the floor', 'Nothing on the site is set smaller. Device prototypes follow their platform scale.'],
            ['Arabic has its own values', 'No tracking, no capitals, looser lines and slightly larger small sizes.'],
          ].map(([title, body]) => (
            <li key={title} className="surface-panel rounded-2xl p-5">
              <Heading level={2} size="ui-heading">
                {title}
              </Heading>
              <Text variant="body-sm" tone="muted" className="mt-1">
                {body}
              </Text>
            </li>
          ))}
        </ul>
      </header>

      {/* Script switch */}
      <div className="sticky top-0 z-10 -mx-2 flex flex-wrap items-center gap-3 rounded-2xl bg-[var(--background)]/90 px-2 py-3 backdrop-blur">
        <Text variant="ui-label" tone="muted" id="specimen-script-label">
          Script
        </Text>
        <div role="group" aria-labelledby="specimen-script-label" className="flex flex-wrap gap-2">
          {SCRIPTS.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={script === s.id}
              onClick={() => setScript(s.id)}
              lang={s.id}
              className={`type-ui-label min-h-11 rounded-full border px-4 transition-colors ${
                script === s.id
                  ? 'border-[var(--primary)] bg-[var(--primary)]/10 text-[var(--primary)]'
                  : 'border-[var(--border-subtle)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
        <Text variant="ui-meta" tone="muted">
          {SCRIPTS.find((s) => s.id === script)?.note}
        </Text>
      </div>

      {/* Families */}
      <section>
        <SectionTitle kicker="Families" title="Four typefaces, one role each">
          Components ask for a role (heading, body, mono), never a typeface by name. In Arabic every role resolves
          to the Arabic face.
        </SectionTitle>
        <div className="grid gap-4 md:grid-cols-2">
          {FAMILIES.map((f) => (
            <div key={f.name} className="surface-panel rounded-2xl p-5">
              <div className="type-ui-heading">{f.name}</div>
              <div className="type-ui-meta text-[var(--muted-foreground)]">{f.role}</div>
              <div
                dir={f.dir ?? 'ltr'}
                lang={f.dir ? 'ar' : 'en'}
                className={`${f.cls} mt-4 text-2xl leading-snug`}
              >
                {f.sample}
              </div>
              <div dir={f.dir ?? 'ltr'} lang={f.dir ? 'ar' : 'en'} className={`${f.cls} mt-3 flex flex-wrap gap-x-5 gap-y-1 text-base`}>
                <span className="font-normal">400</span>
                <span className="font-medium">500</span>
                <span className="font-semibold">600</span>
                <span className="font-bold">700</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Editorial scale */}
      <section>
        <SectionTitle kicker="Scale A" title="Editorial">
          Home, blog, case-study narrative and the portfolio hub. The larger sizes are fluid between a 375px and a
          1440px window; resize to see the figures move.
        </SectionTitle>
        <div lang={script} dir={dir}>
          {EDITORIAL.map((row) => (
            <RoleRow key={row.variant} variant={row.variant} use={row.use} sample={row.sample[script]} script={script} />
          ))}
        </div>
      </section>

      {/* Interface scale */}
      <section>
        <SectionTitle kicker="Scale B" title="Interface">
          Product surfaces: the workflow portal, workbenches and studio chrome. Fixed sizes, because an application
          does not reflow its type with the window.
        </SectionTitle>
        <div lang={script} dir={dir}>
          {INTERFACE.map((row) => (
            <RoleRow key={row.variant} variant={row.variant} use={row.use} sample={row.sample[script]} script={script} />
          ))}
        </div>
      </section>

      {/* Prose */}
      <section>
        <SectionTitle kicker="Reading" title="Prose and measure">
          Long-form text goes inside Prose, which sets the reading size, caps the line at about 66 characters (52 ch)aracters (60 in
          Arabic) and spaces the blocks.
        </SectionTitle>
        <div lang={script} dir={dir} className="surface-panel rounded-3xl p-6 md:p-10">
          {script === 'en' && (
            <Prose>
              <p>
                The first version of the dashboard answered every question anyone had ever asked of it. That was the
                problem: a new analyst met forty charts and no indication of which three mattered this week.
              </p>
              <h2>Start from the decision</h2>
              <p>
                We interviewed fourteen people who used the reports to decide something, and asked what they did in
                the hour after reading one. <a href="#prose-note">Almost all of them</a> copied two or three numbers
                into a message to someone else.
              </p>
              <ul>
                <li>What changed since the last report</li>
                <li>Whether the change is large enough to act on</li>
                <li>Who needs to know</li>
              </ul>
              <blockquote>I do not need the whole picture. I need to know what to say on Monday.</blockquote>
              <h3>What we removed</h3>
              <p id="prose-note">
                Thirty-one charts moved behind a single <code>Explore</code> view. Nobody asked for them back.
              </p>
            </Prose>
          )}
          {script === 'fi' && (
            <Prose>
              <p>
                Raportointinäkymän ensimmäinen versio vastasi jokaiseen kysymykseen, joka siltä oli koskaan kysytty.
                Juuri se oli ongelma: uusi analyytikko kohtasi neljäkymmentä kaaviota eikä tiennyt, mitkä kolme
                olivat tällä viikolla tärkeitä.
              </p>
              <h2>Lähtökohtana päätöksenteko</h2>
              <p>
                Haastattelimme neljäätoista henkilöä, jotka käyttivät raportteja päätöksenteon tukena, ja kysyimme,
                mitä he tekivät raportin lukemista seuranneen tunnin aikana. <a href="#prose-note">Lähes kaikki</a>{' '}
                kopioivat kaksi tai kolme lukua viestiin jollekulle toiselle.
              </p>
              <ul>
                <li>Mikä on muuttunut edellisen raportin jälkeen</li>
                <li>Onko muutos riittävän suuri toimenpiteisiin</li>
                <li>Kenen pitää tietää asiasta</li>
              </ul>
              <blockquote>En tarvitse kokonaiskuvaa. Minun täytyy tietää, mitä sanon maanantaina.</blockquote>
              <h3>Mitä poistimme</h3>
              <p id="prose-note">
                Kolmekymmentäyksi kaaviota siirrettiin yhden <code>Explore</code>-näkymän taakse. Kukaan ei pyytänyt
                niitä takaisin.
              </p>
            </Prose>
          )}
          {script === 'ar' && (
            <Prose>
              <p>
                أجابت النسخة الأولى من لوحة المعلومات عن كل سؤال طُرح عليها يوماً. وهنا كانت المشكلة: يجد المحلل
                الجديد أمامه أربعين رسماً بيانياً دون أي إشارة إلى الثلاثة الأهم هذا الأسبوع.
              </p>
              <h2>البداية من القرار</h2>
              <p>
                قابلنا أربعة عشر شخصاً يعتمدون على التقارير في اتخاذ قراراتهم، وسألناهم عمّا فعلوه في الساعة التي
                تلت قراءة التقرير. <a href="#prose-note">معظمهم تقريباً</a> نسخ رقمين أو ثلاثة في رسالة إلى شخص آخر.
              </p>
              <ul>
                <li>ما الذي تغيّر منذ التقرير السابق</li>
                <li>هل التغيير كبير بما يكفي للتحرك</li>
                <li>من يجب أن يعرف</li>
              </ul>
              <blockquote>لا أحتاج إلى الصورة الكاملة. أحتاج أن أعرف ماذا سأقول يوم الاثنين.</blockquote>
              <h3>ما الذي أزلناه</h3>
              <p id="prose-note">
                نُقل واحد وثلاثون رسماً بيانياً إلى عرض واحد باسم <code dir="ltr">Explore</code>. لم يطلب أحد
                إعادتها.
              </p>
            </Prose>
          )}
        </div>
      </section>

      {/* Numbers */}
      <section>
        <SectionTitle kicker="Numerals" title="Numbers that line up">
          Anything that updates, sits in a column or is compared uses fixed-width digits. Add nums-tabular, or use a
          role that includes it (type-metric, type-ui-data, type-ui-metric).
        </SectionTitle>
        <div dir="ltr" lang="en" className="grid gap-4 md:grid-cols-2">
          {[
            ['Proportional (default)', ''],
            ['Tabular (nums-tabular)', 'nums-tabular'],
          ].map(([label, cls]) => (
            <div key={label} className="surface-panel rounded-2xl p-5">
              <div className="type-ui-meta mb-3 text-[var(--muted-foreground)]">{label}</div>
              <div className={`type-ui-heading ${cls} space-y-1 text-end`}>
                <div>1,111.11</div>
                <div>9,870.40</div>
                <div>24,001.07</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Composition */}
      <section>
        <SectionTitle kicker="Composition" title="Adjusting a role">
          A role is a starting point. A single-property utility placed beside it still wins, so weight, colour or
          family can be changed without leaving the scale. Size, line height and tracking stay with the role.
        </SectionTitle>
        <div dir="ltr" lang="en" className="surface-panel space-y-4 rounded-2xl p-5" data-testid="type-overrides">
          <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
            <span className="type-ui-data w-64 text-[var(--muted-foreground)]">type-micro</span>
            <span className="type-micro">Illustrative figure</span>
          </div>
          <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
            <span className="type-ui-data w-64 text-[var(--muted-foreground)]">type-micro font-bold</span>
            <span className="type-micro font-bold" data-probe="weight">Illustrative figure</span>
          </div>
          <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
            <span className="type-ui-data w-64 text-[var(--muted-foreground)]">type-micro font-mono</span>
            <span className="type-micro font-mono" data-probe="family">REQ-20418</span>
          </div>
          <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
            <span className="type-ui-data w-64 text-[var(--muted-foreground)]">type-body-sm leading-none</span>
            <span className="type-body-sm leading-none" data-probe="leading">Tight single line</span>
          </div>
          <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
            <span className="type-ui-data w-64 text-[var(--muted-foreground)]">type-micro uppercase tracking-wider</span>
            <span className="type-micro uppercase tracking-wider" data-probe="tracking">Status</span>
          </div>
          <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
            <span className="type-ui-data w-64 text-[var(--muted-foreground)]">type-body md:type-lead</span>
            <span className="type-body md:type-lead" data-probe="variant">Grows at the medium tier</span>
          </div>
        </div>
      </section>
    </div>
  );
}
