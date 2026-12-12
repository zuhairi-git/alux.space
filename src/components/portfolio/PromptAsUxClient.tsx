'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import CaseStudyHero from './CaseStudyHero';
import CaseStudySection from './CaseStudySection';
import ChapterRail from './ChapterRail';
import { Button, Icon } from '@/design-system';
import { useLanguage } from '@/context/LanguageContext';
import { localizePath } from '@/i18n';
import { prompts } from '@/content/prompts';

const COMPARISONS = [
  {
    id: 'critique',
    label: 'UI Design Critique',
    naivePrompt: 'Critique this checkout screen and tell me how to improve the UX.',
    naiveFailure:
      'Produces generic surface advice ("make the CTA bigger, add trust badges") with zero awareness of conversion metrics, WCAG rules, or platform conventions.',
    uxArchitectedPrompt: `Role: Principal Accessibility & Checkout Conversion Architect
Context: B2B SaaS annual plan upgrade flow (Desktop + Mobile Safari)
Constraints: Must preserve legal VAT disclosure & pass WCAG 2.2 AA (4.5:1 text, 3:1 UI)
Output Schema:
  1. Cognitive Load Bottlenecks (ranked by drop-off severity)
  2. Keyboard & Focus-Order Risks
  3. Concrete Copy & Layout Diffs (Before -> After)`,
    uxOutcome:
      'Yields deterministic, prioritized engineering tickets with exact contrast, focus-order, and microcopy diffs.',
  },
  {
    id: 'research',
    label: 'User Interview Synthesis',
    naivePrompt: 'Summarize these 8 user interview transcripts into key takeaways.',
    naiveFailure:
      'Smooths over outlier edge cases, invents composite sentiment, and severs findings from verifiable participant quotes.',
    uxArchitectedPrompt: `Role: Lead Qualitative UX Researcher
Guardrail: NEVER generalize a claim without attaching [Participant ID + Timestamp]
Task: Cluster 8 transcripts into Jobs-to-be-Done tensions
Output Schema:
  - Tension Statement
  - Supporting Verbatim Quotes (min 2)
  - Contradicting / Disconfirming Evidence
  - Falsifiable Product Hypothesis`,
    uxOutcome:
      'Preserves disconfirming evidence and maintains 100% traceability back to raw participant testimony.',
  },
];

export default function PromptAsUxClient() {
  const { locale } = useLanguage();
  const [selectedCase, setSelectedCase] = useState(COMPARISONS[0].id);
  const current = COMPARISONS.find((c) => c.id === selectedCase) ?? COMPARISONS[0];

  const copy = {
    en: {
      title: 'Prompt as UX',
      subtitle: 'Why structuring human intent for probabilistic AI requires the exact rigor of interaction architecture.',
      intro:
        'Prompt engineering is often dismissed as temporary syntax trickery. This study reframes prompt architecture as pure UX design: information hierarchy, constraint framing, error recovery, and deterministic output schemas.',
      meta: [
        { label: 'Discipline', value: 'Conversational & Intent UX', icon: 'edit_document' },
        { label: 'Role', value: 'UX Researcher & Strategist', icon: 'psychology' },
        { label: 'Artifact', value: '5-Pillar Intent Framework', icon: 'architecture' },
        { label: 'Live Companion', value: `${prompts.length} Annotated Blueprints`, icon: 'auto_awesome' },
      ],
      s1: 'Mapping Classic UX to Intent Architecture',
      s2: 'Interactive Naive vs. UX-Structured Comparator',
      s3: 'Explore the Live AI Prompt Lab',
      labCta: 'Open Interactive AI Prompt Lab',
    },
    fi: {
      title: 'Prompt as UX: Kehote käyttökokemuksena',
      subtitle: 'Miksi ihmisen tarkoituksen jäsentäminen tekoälylle vaatii täsmälleen samaa kurinalaisuutta kuin käyttöliittymäarkkitehtuuri.',
      intro:
        'Kehotesuunnittelu nähdään usein väliaikaisena kikkojen kokoelmana. Tämä tutkimus osoittaa, että hyvä kehote on puhdasta UX-arkkitehtuuria: informaatiohierarkiaa, reunaehtojen rajausta ja virhetilanteiden hallintaa.',
      meta: [
        { label: 'Osa-alue', value: 'Keskustelullinen & Intent-UX', icon: 'edit_document' },
        { label: 'Rooli', value: 'UX-tutkija & Strategi', icon: 'psychology' },
        { label: 'Malli', value: '5 pilarin kehotearkkitehtuuri', icon: 'architecture' },
        { label: 'Kirjasto', value: `${prompts.length} dokumentoitua kehotetta`, icon: 'auto_awesome' },
      ],
      s1: 'Klassisen UX:n ja kehotearkkitehtuurin yhteys',
      s2: 'Interaktiivinen vertailu: Heikko vs. UX-jäsennetty kehote',
      s3: 'Kokeile elävää kehotelaboratoriota',
      labCta: 'Avaa AI UX & Kehotelaboratorio',
    },
    ar: {
      title: 'هندسة الأوامر كتجربة مستخدم (Prompt as UX)',
      subtitle: 'لماذا يتطلب تنظيم القصد البشري للأنظمة الاحتمالية نفس الصرامة المعمارية لتصميم الواجهات.',
      intro:
        'يُنظر أحياناً إلى كتابة الأوامر كحيلة نصية مؤقتة، لكن هذه الدراسة تعيد تقديمها كفرع أصيل من هندسة تجربة المستخدم: هيكلة السياق، ضبط القيود، وتحديد مخرجات قابلة للتحقق.',
      meta: [
        { label: 'التخصص', value: 'تجربة التفاعل اللغوي والقصدي', icon: 'edit_document' },
        { label: 'الدور', value: 'باحث واستراتيجي تجربة المستخدم', icon: 'psychology' },
        { label: 'الإطار', value: 'نموذج الركائز الخمس للأوامر', icon: 'architecture' },
        { label: 'التطبيق الحي', value: `قوالب مشروحة: ${prompts.length}`, icon: 'auto_awesome' },
      ],
      s1: 'الموازاة بين هندسة الواجهات وهندسة الأوامر',
      s2: 'مقارنة تفاعلية: الأمر العفوي مقابل الأمر المعماري',
      s3: 'جرّب مختبر الأوامر التفاعلي',
      labCta: 'افتح مختبر أوامر الذكاء الاصطناعي',
    },
  }[locale as 'en' | 'fi' | 'ar'] ?? {
    title: 'Prompt as UX',
    subtitle: '',
    intro: '',
    meta: [],
    s1: 'Framework',
    s2: 'Comparator',
    s3: 'Prompt Lab',
    labCta: 'Open Prompt Lab',
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <ChapterRail />
      <Navigation />

      <main id="main-content" className="pt-10 lg:pt-36 pb-24 container mx-auto px-4 max-w-6xl">
        <CaseStudyHero
          title={copy.title}
          subtitle={copy.subtitle}
          image="/images/portfolio/five-cases/PromptasUX.jpg"
          tags={['Intent UX', 'Prompt Architecture', 'Design Methodology']}
          meta={copy.meta}
        />

        <CaseStudySection title={copy.s1} number={1} icon="architecture">
          <div className="surface-panel rounded-3xl p-6 sm:p-8 space-y-6">
            <p className="text-base sm:text-lg text-[var(--muted-foreground)] leading-relaxed">
              {copy.intro}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { ux: 'User Research', prompt: 'Domain & Persona Context', icon: 'search' },
                { ux: 'Information Architecture', prompt: 'Schema & Hierarchy Blocks', icon: 'account_tree' },
                { ux: 'UX Microcopy', prompt: 'Explicit Guardrails & Tone', icon: 'edit_document' },
                { ux: 'Usability Testing', prompt: 'Adversarial Eval Loops', icon: 'verified' },
              ].map((pair) => (
                <div key={pair.ux} className="rounded-2xl surface-elevated p-4 space-y-2">
                  <Icon name={pair.icon} size="sm" tone="primary" />
                  <div className="text-xs text-[var(--muted-foreground)]">{pair.ux} →</div>
                  <div className="font-bold text-sm">{pair.prompt}</div>
                </div>
              ))}
            </div>
          </div>
        </CaseStudySection>

        <CaseStudySection title={copy.s2} number={2} icon="contrast">
          <div className="surface-panel rounded-3xl p-6 sm:p-8 space-y-6 border-[var(--border-strong)]" dir="ltr">
            <div className="flex flex-wrap gap-2 pb-4 border-b border-[var(--border-subtle)]">
              {COMPARISONS.map((c) => (
                <Button
                  key={c.id}
                  variant={selectedCase === c.id ? 'primary' : 'tertiary'}
                  size="sm"
                  onClick={() => setSelectedCase(c.id)}
                  className="rounded-xl border border-[var(--border-subtle)]"
                >
                  {c.label}
                </Button>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Naive */}
              <div className="rounded-2xl surface-elevated p-5 space-y-3 border border-[var(--color-error-border)]">
                <div className="editorial-kicker text-[var(--color-error)]">
                  UNSTRUCTURED PROMPT
                </div>
                <pre className="font-mono-tabular text-xs p-3 rounded-xl bg-[var(--surface-1)] whitespace-pre-wrap">
                  {current.naivePrompt}
                </pre>
                <p className="text-xs sm:text-sm text-[var(--muted-foreground)] leading-relaxed">
                  <strong>Failure Mode:</strong> {current.naiveFailure}
                </p>
              </div>

              {/* UX-Architected */}
              <div className="rounded-2xl surface-elevated p-5 space-y-3 border border-[var(--color-success-border)]">
                <div className="editorial-kicker text-[var(--color-success)]">
                  UX-ARCHITECTED SPECIFICATION
                </div>
                <pre className="font-mono-tabular text-xs p-3 rounded-xl bg-[var(--surface-1)] whitespace-pre-wrap leading-relaxed">
                  {current.uxArchitectedPrompt}
                </pre>
                <p className="text-xs sm:text-sm text-[var(--muted-foreground)] leading-relaxed">
                  <strong>Outcome:</strong> {current.uxOutcome}
                </p>
              </div>
            </div>
          </div>
        </CaseStudySection>

        <CaseStudySection title={copy.s3} number={3} icon="auto_awesome">
          <div className="surface-panel rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-xl">
              <h3 className="text-xl font-bold">{copy.s3}</h3>
              <p className="text-sm text-[var(--muted-foreground)]">
                Customize variables live and copy production-tested blueprints in the redesigned AI Lab.
              </p>
            </div>
            <Link
              href={localizePath('/prompt', locale)}
              className="ds-btn ds-btn--primary inline-flex items-center gap-2 h-11 px-5 rounded-xl [background:var(--btn-primary-gradient)] text-[var(--text-on-primary)] text-sm font-semibold shadow-md shrink-0"
            >
              <span>{copy.labCta}</span>
              <Icon name="arrow_forward" size="xs" className="rtl-mirror" />
            </Link>
          </div>
        </CaseStudySection>
      </main>
    </div>
  );
}
