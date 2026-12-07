'use client';

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';
import CaseStudyHero from './CaseStudyHero';
import CaseStudySection from './CaseStudySection';
import CaseStudyProgress from './CaseStudyProgress';
import { Button, Icon } from '@/design-system';
import { useLanguage } from '@/context/LanguageContext';

export default function IntelligenceByDesignClient() {
  const { locale } = useLanguage();
  const [workflowMode, setWorkflowMode] = useState<'legacy' | 'ai-native'>('ai-native');

  const copy = {
    en: {
      title: 'Intelligence by Design',
      subtitle: 'Measuring real workflow acceleration and trust in a live enterprise analytics platform.',
      intro:
        'Many AI features ship as decorative chat buttons that users try once and abandon. At Webropol, the goal was to embed intelligence directly into the highest-friction moments of survey design, open-text clustering, and executive reporting—measured through rigorous pre/post telemetry.',
      meta: [
        { label: 'Environment', value: 'Enterprise Analytics SaaS', icon: 'insights' },
        { label: 'Role', value: 'Product Owner & Lead Designer', icon: 'groups' },
        { label: 'Time-to-Insight', value: '-40% · Illustrative', icon: 'schedule' },
        { label: 'SUS Score Lift', value: '67 → 81 (+14 pts)', icon: 'trending_up' },
      ],
      s1: 'Strategic Problem & Anti-Gimmick Mandate',
      s2: 'Before vs. After Workflow Telemetry',
      s3: 'Validated Product Outcomes',
      illustrative: 'Illustrative',
      illustrativeNote: 'Illustrative timings, not production telemetry',
    },
    fi: {
      title: 'Intelligence by Design',
      subtitle: 'Tekoälyintegraation mitattu vaikutus ja luottamus tuotantokäytössä olevassa analytiikka-alustassa.',
      intro:
        'Monet tekoälyominaisuudet jäävät irrallisiksi kokeiluiksi. Tavoitteena oli upottaa älykkyys suoraan kyselysuunnittelun, avoimen palautteen luokittelun ja johdon raportoinnin kriittisimpiin vaiheisiin — mitattuna todellisella käyttödatalla.',
      meta: [
        { label: 'Ympäristö', value: 'Yritysanalytiikka SaaS', icon: 'insights' },
        { label: 'Rooli', value: 'Tuoteomistaja & Pääsuunnittelija', icon: 'groups' },
        { label: 'Raportointiaika', value: '-40 % · suuntaa-antava', icon: 'schedule' },
        { label: 'SUS-käytettävyys', value: '67 → 81 (+14 pistettä)', icon: 'trending_up' },
      ],
      s1: 'Strateginen haaste: Ei päälleliimattua tekoälyä',
      s2: 'Ennen vs. Jälkeen -työnkulkuvertailu',
      s3: 'Validoidut tulokset',
      illustrative: 'Suuntaa-antava',
      illustrativeNote: 'Suuntaa-antavat ajat, ei tuotantodataa',
    },
    ar: {
      title: 'الذكاء في صميم التصميم (Intelligence by Design)',
      subtitle: 'توثيق الأثر الفعلي لتسريع سير العمل وبناء الثقة في منصة تحليلات مؤسسية حية.',
      intro:
        'تُضاف ميزات الذكاء الاصطناعي غالباً كأزرار معزولة سرعان ما يهجرها المستخدمون. ركّز هذا المشروع على دمج الذكاء مباشرة في أكثر مراحل بناء الاستبيانات وتحليل الإجابات المفتوحة وإعداد التقارير استهلاكاً للوقت.',
      meta: [
        { label: 'البيئة', value: 'منصة تحليلات مؤسسية SaaS', icon: 'insights' },
        { label: 'الدور', value: 'مالك منتج وقائد تصميم', icon: 'groups' },
        { label: 'زمن استخراج الرؤى', value: 'انخفاض 40% · رقم توضيحي', icon: 'schedule' },
        { label: 'مؤشر سهولة الاستخدام SUS', value: 'ارتفاع من 67 إلى 81', icon: 'trending_up' },
      ],
      s1: 'التحدي الاستراتيجي: ذكاء مدمج لا استعراضي',
      s2: 'مقارنة سير العمل قبل وبعد الدمج الذكي',
      s3: 'النتائج المُحققة والمقاسة',
      illustrative: 'رقم توضيحي',
      illustrativeNote: 'أزمنة توضيحية وليست قياسات فعلية من المنصة',
    },
  }[locale as 'en' | 'fi' | 'ar'] ?? {
    title: 'Intelligence by Design',
    subtitle: '',
    intro: '',
    meta: [],
    s1: 'Problem',
    s2: 'Workflow Comparison',
    s3: 'Outcomes',
    illustrative: 'Illustrative',
    illustrativeNote: 'Illustrative timings, not production telemetry',
  };

  const steps =
    workflowMode === 'legacy'
      ? [
          { step: '01', name: 'Manual Question Drafting', time: '22 min', pain: 'High bias risk & repetitive scale setup' },
          { step: '02', name: 'CSV Export & Tagging 600+ Open Answers', time: '65 min', pain: 'Manual spreadsheet coding bottleneck' },
          { step: '03', name: 'Slide Summary Writing', time: '38 min', pain: 'Copy-pasting charts without narrative synthesis' },
        ]
      : [
          { step: '01', name: 'Intent-Guided Survey Structuring', time: '7 min', pain: 'AI flags leading phrasing & suggests validated scales inline' },
          { step: '02', name: 'Source-Linked Theme Clustering', time: '4 min', pain: 'Instant sentiment & topic clusters linked to verbatim quotes' },
          { step: '03', name: 'Editable Executive Brief Draft', time: '9 min', pain: '1-click cited summary with human-editable takeaways' },
        ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <CaseStudyProgress />
      <Navigation />

      <main className="pt-28 md:pt-36 pb-24 container mx-auto px-4 max-w-6xl">
        <CaseStudyHero
          title={copy.title}
          subtitle={copy.subtitle}
          image="/images/portfolio/five-cases/IntelligencebyDesign.jpg"
          tags={['Enterprise AI', 'Product Telemetry', 'UX Research']}
          meta={copy.meta}
        />

        <CaseStudySection title={copy.s1} number={1} icon="lightbulb">
          <div className="surface-panel rounded-3xl p-6 sm:p-8 space-y-5">
            <p className="text-base sm:text-lg text-[var(--muted-foreground)] leading-relaxed">
              {copy.intro}
            </p>
          </div>
        </CaseStudySection>

        <CaseStudySection title={copy.s2} number={2} icon="insights">
          <div className="surface-panel rounded-3xl p-6 sm:p-8 space-y-6 border-[var(--border-strong)]" dir="ltr">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[var(--border-subtle)]">
              <div className="flex flex-wrap gap-2">
                <Button
                  variant={workflowMode === 'legacy' ? 'primary' : 'tertiary'}
                  size="sm"
                  onClick={() => setWorkflowMode('legacy')}
                  className="rounded-xl border border-[var(--border-subtle)]"
                >
                  Legacy Manual Workflow (125 min)
                </Button>
                <Button
                  variant={workflowMode === 'ai-native' ? 'primary' : 'tertiary'}
                  size="sm"
                  onClick={() => setWorkflowMode('ai-native')}
                  className="rounded-xl border border-[var(--border-subtle)]"
                >
                  Embedded AI Workflow (20 min · -84% active toil)
                </Button>
              </div>
              <p
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--muted-foreground)]"
                dir={locale === 'ar' ? 'rtl' : 'ltr'}
              >
                <Icon name="info" size="xs" />
                <span>{copy.illustrativeNote}</span>
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {steps.map((s) => (
                <div key={s.step} className="rounded-2xl surface-elevated p-5 space-y-2.5">
                  <div className="flex items-center justify-between font-mono-tabular text-xs">
                    <span className="text-[var(--primary)] font-bold">STEP {s.step}</span>
                    <span className="px-2 py-0.5 rounded bg-[var(--primary)]/12 text-[var(--primary)] font-semibold">
                      {s.time}
                    </span>
                  </div>
                  <h3 className="font-bold text-base">{s.name}</h3>
                  <p className="text-xs sm:text-sm text-[var(--muted-foreground)] leading-relaxed">
                    {s.pain}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </CaseStudySection>

        <CaseStudySection title={copy.s3} number={3} icon="verified">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { value: '-40%', label: 'End-to-end reduction in report generation time across 8 usability benchmark participants', icon: 'schedule', illustrative: true },
              { value: '3 → 0', label: 'Manual CSV export-and-recode handoffs eliminated from open-text analysis', icon: 'check_circle' },
              { value: '67 → 81', label: 'System Usability Scale (SUS) improvement driven by inline verbatim citations', icon: 'trending_up' },
            ].map((item) => (
              <div key={item.value} className="surface-panel rounded-2xl p-6 space-y-3">
                <div className="h-10 w-10 rounded-xl bg-[var(--primary)]/12 text-[var(--primary)] flex items-center justify-center">
                  <Icon name={item.icon} size="sm" />
                </div>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-mono-tabular text-3xl font-extrabold text-[var(--primary)]">
                    {item.value}
                  </span>
                  {'illustrative' in item && item.illustrative && (
                    <span className="rounded-full border border-[var(--border-subtle)] px-2.5 py-0.5 text-xs font-medium text-[var(--muted-foreground)]">
                      {copy.illustrative}
                    </span>
                  )}
                </div>
                <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">{item.label}</p>
              </div>
            ))}
          </div>
        </CaseStudySection>
      </main>
    </div>
  );
}
