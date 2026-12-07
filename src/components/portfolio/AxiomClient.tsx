'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import CaseStudyHero from './CaseStudyHero';
import CaseStudySection from './CaseStudySection';
import CaseStudyProgress from './CaseStudyProgress';
import { Alert, Badge, Button, Icon, Input } from '@/design-system';
import { useLanguage } from '@/context/LanguageContext';

type InspectedPrimitive = 'button' | 'alert' | 'input';
type SimulationMode = 'default' | 'zoom-150' | 'rtl-arabic';

export default function AxiomClient() {
  const { locale } = useLanguage();
  const [primitive, setPrimitive] = useState<InspectedPrimitive>('button');
  const [simMode, setSimMode] = useState<SimulationMode>('default');

  const copy = {
    en: {
      title: 'Axiom: AI-Native Design System',
      subtitle: 'Embedding AI into semantic token governance, automated WCAG 2.2 verification, and multi-script parity.',
      intro:
        'Design systems rarely fail at launch; they erode over quarters as naming drifts, raw hex values sneak into PRs, and accessibility gets deferred. Axiom embeds AI directly into the token and component pipeline—governing Alux Foundations 2.0 across Paper, Obsidian, and Cosmic themes.',
      meta: [
        { label: 'Core Primitives', value: '40+ Token-Pure Components', icon: 'palette' },
        { label: 'Role', value: 'Design System Lead & A11y Architect', icon: 'accessibility_new' },
        { label: 'Compliance', value: '100% WCAG 2.2 AA Enforced', icon: 'verified' },
        { label: 'Enforcement', value: 'Custom ESLint AST Guardrails', icon: 'code' },
      ],
      s1: 'Interactive Axiom Component & Accessibility Inspector',
      s2: 'AI-Assisted System Governance Pipeline',
      studioCta: 'Open Full Alux Design System Studio (/design)',
    },
    fi: {
      title: 'Axiom: Tekoälyohjattu suunnittelujärjestelmä',
      subtitle: 'Tekoäly osana semanttista token-hallintaa, automaattista WCAG 2.2 -varmistusta ja RTL-monikielisyyttä.',
      intro:
        'Suunnittelujärjestelmät rapautuvat ajan myötä, kun nimeäminen hajoaa ja saavutettavuus tarkistetaan vasta lopuksi. Axiom kytkee tekoälyn ja AST-linttauksen suoraan komponenttiputkeen.',
      meta: [
        { label: 'Komponentit', value: '40+ token-pohjaista osaa', icon: 'palette' },
        { label: 'Rooli', value: 'Design System Lead', icon: 'accessibility_new' },
        { label: 'Saavutettavuus', value: '100 % WCAG 2.2 AA', icon: 'verified' },
        { label: 'Laatuportit', value: 'Automaattiset ESLint-säännöt', icon: 'code' },
      ],
      s1: 'Interaktiivinen Axiom-komponentti- ja saavutettavuustarkastaja',
      s2: 'Tekoälyavusteinen hallintaputki',
      studioCta: 'Avaa täysi Design System Studio (/design)',
    },
    ar: {
      title: 'نظام Axiom للتصميم المدعوم بالذكاء الاصطناعي',
      subtitle: 'دمج الذكاء الاصطناعي في حوكمة الرموز الدلالية والتحقق الآلي من معيار WCAG 2.2 ودعم العربية RTL.',
      intro:
        'لا تفشل أنظمة التصميم عند إطلاقها، بل تتآكل تدريجياً مع تسلل الألوان العشوائية وتأجيل فحوصات الوصول. يدمج Axiom الذكاء الاصطناعي وقواعد الفحص البرمجي مباشرة في دورة بناء المكونات.',
      meta: [
        { label: 'المكونات الأساسية', value: '+40 مكوناً مرتبطاً بالرموز', icon: 'palette' },
        { label: 'الدور', value: 'قائد نظام التصميم ومعماري الوصول', icon: 'accessibility_new' },
        { label: 'التوافق المعياري', value: '100% WCAG 2.2 AA', icon: 'verified' },
        { label: 'الحوكمة البرمجية', value: 'قواعد ESLint مخصصة صارمة', icon: 'code' },
      ],
      s1: 'فاحص مكونات ومعايير الوصول التفاعلي Axiom',
      s2: 'منظومة الحوكمة الذكية للرموز والمكونات',
      studioCta: 'افتح استوديو نظام التصميم الكامل (/design)',
    },
  }[locale as 'en' | 'fi' | 'ar'] ?? {
    title: 'Axiom',
    subtitle: '',
    intro: '',
    meta: [],
    s1: 'Axiom Inspector',
    s2: 'Governance',
    studioCta: 'Open /design',
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <CaseStudyProgress />
      <Navigation />

      <main className="pt-28 md:pt-36 pb-24 container mx-auto px-4 max-w-6xl">
        <CaseStudyHero
          title={copy.title}
          subtitle={copy.subtitle}
          image="/images/portfolio/five-cases/Axiom.jpg"
          tags={['AI Design System', 'WCAG 2.2 AA', 'Semantic Tokens', 'RTL']}
          meta={copy.meta}
        />

        {/* Interactive Axiom Component & A11y Inspector */}
        <CaseStudySection title={copy.s1} number={1} icon="token">
          <div className="surface-panel rounded-3xl p-6 sm:p-8 space-y-6 border-[var(--border-strong)]" dir="ltr">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[var(--border-subtle)]">
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { id: 'button', label: 'Button Primitive' },
                    { id: 'alert', label: 'Semantic Alert' },
                    { id: 'input', label: 'Accessible Input' },
                  ] as const
                ).map((item) => (
                  <Button
                    key={item.id}
                    variant={primitive === item.id ? 'primary' : 'tertiary'}
                    size="sm"
                    onClick={() => setPrimitive(item.id)}
                    className="rounded-xl border border-[var(--border-subtle)]"
                  >
                    {item.label}
                  </Button>
                ))}
              </div>

              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { id: 'default', label: '100% LTR' },
                    { id: 'zoom-150', label: '150% Low-Vision Scale' },
                    { id: 'rtl-arabic', label: 'Arabic RTL Mirror' },
                  ] as const
                ).map((mode) => (
                  <Button
                    key={mode.id}
                    variant={simMode === mode.id ? 'secondary' : 'tertiary'}
                    size="sm"
                    onClick={() => setSimMode(mode.id)}
                    className="rounded-xl border border-[var(--border-subtle)]"
                  >
                    {mode.label}
                  </Button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              {/* Live Stage */}
              <div
                dir={simMode === 'rtl-arabic' ? 'rtl' : 'ltr'}
                style={{ fontSize: simMode === 'zoom-150' ? '1.25rem' : undefined }}
                className="lg:col-span-7 rounded-2xl surface-elevated p-8 min-h-[220px] flex flex-col items-center justify-center gap-4"
              >
                {primitive === 'button' && (
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <Button
                      variant="primary"
                      size="lg"
                      rightIcon={<Icon name="arrow_forward" size="sm" className="rtl-mirror" />}
                    >
                      {simMode === 'rtl-arabic' ? 'نشر التغييرات المعتمدة' : 'Deploy Verified Tokens'}
                    </Button>
                    <Button variant="secondary" size="lg">
                      {simMode === 'rtl-arabic' ? 'معاينة التباين' : 'Audit Contrast'}
                    </Button>
                  </div>
                )}

                {primitive === 'alert' && (
                  <div className="w-full max-w-md">
                    <Alert variant="success" title={simMode === 'rtl-arabic' ? 'تم اجتياز فحص التباين AA' : 'WCAG 2.2 AA Contrast Verified'}>
                      {simMode === 'rtl-arabic'
                        ? 'جميع الرموز الدلالية تحقق نسبة تباين أعلى من 4.5:1 عبر المظاهر الثلاثة.'
                        : 'All semantic foreground/surface pairs exceed 4.5:1 across Daylight Paper, Obsidian, and Cosmic.'}
                    </Alert>
                  </div>
                )}

                {primitive === 'input' && (
                  <div className="w-full max-w-sm space-y-2">
                    <Badge variant="accent">
                      {simMode === 'rtl-arabic' ? 'حقل إدخال دلالي' : 'Tokenized Input Field'}
                    </Badge>
                    <Input
                      type="text"
                      placeholder={
                        simMode === 'rtl-arabic'
                          ? 'اكتب اسم الرمز الدلالي...'
                          : 'Enter semantic token name (--surface-1)...'
                      }
                    />
                  </div>
                )}
              </div>

              {/* AI Telemetry Readout */}
              <div className="lg:col-span-5 space-y-3 text-xs sm:text-sm">
                <div className="rounded-2xl surface-elevated p-4 space-y-1.5">
                  <div className="editorial-kicker text-[10px]">AST LINT GUARDRAIL</div>
                  <p className="text-[var(--muted-foreground)]">
                    <code>no-hardcoded-colors</code> &amp; <code>no-raw-html-elements</code> block non-tokenized UI in CI.
                  </p>
                </div>
                <div className="rounded-2xl surface-elevated p-4 space-y-1.5">
                  <div className="editorial-kicker text-[10px]">OPTICAL &amp; RTL ADAPTATION</div>
                  <p className="text-[var(--muted-foreground)]">
                    Logical properties (<code>ps-</code>, <code>pe-</code>, <code>start-</code>, <code>end-</code>) and directional icon mirroring adapt zero-JS on <code>&lt;html dir=&quot;rtl&quot;&gt;</code>.
                  </p>
                </div>
                <Link
                  href="/design"
                  className="inline-flex items-center gap-2 text-xs font-bold text-[var(--primary)] hover:underline pt-1"
                >
                  <span>{copy.studioCta}</span>
                  <Icon name="open_in_new" size="xs" />
                </Link>
              </div>
            </div>
          </div>
        </CaseStudySection>

        <CaseStudySection title={copy.s2} number={2} icon="verified">
          <div className="surface-panel rounded-3xl p-6 sm:p-8 space-y-4">
            <p className="text-base sm:text-lg text-[var(--muted-foreground)] leading-relaxed">
              {copy.intro}
            </p>
          </div>
        </CaseStudySection>
      </main>
    </div>
  );
}
