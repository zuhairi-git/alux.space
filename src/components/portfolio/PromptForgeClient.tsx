'use client';

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';
import CaseStudyHero from './CaseStudyHero';
import CaseStudySection from './CaseStudySection';
import CaseStudyProgress from './CaseStudyProgress';
import { Button, Icon, Input } from '@/design-system';
import { useLanguage } from '@/context/LanguageContext';

type ScenarioId = 'earnings-card' | 'clinical-modal' | 'agent-approval';
type TargetPlatform = 'ios' | 'android' | 'web';

const SCENARIOS: Record<
  ScenarioId,
  {
    label: string;
    defaultIntent: string;
    componentTitle: string;
    metricPrimary: string;
    metricDelta: string;
    citation: string;
    a11yChecks: string[];
  }
> = {
  'earnings-card': {
    label: 'Fintech Cited Earnings Card',
    defaultIntent: 'High-trust Q4 earnings briefing card with inline SEC 10-K citation and bull/bear toggle',
    componentTitle: 'NVDA · Q4 Revenue Synthesis',
    metricPrimary: '$39.3B',
    metricDelta: '+78% YoY · Data Center Surge',
    citation: 'Verified: SEC Form 10-K (Item 7, p. 42) · 98% Confidence',
    a11yChecks: [
      'Tabular numerals (`font-variant-numeric: tabular-nums`) prevent layout jitter',
      'Delta indicator pairs color with explicit `+` sign & text label (WCAG 1.4.1)',
      'Citation pill meets 44×44px touch target minimum on mobile',
    ],
  },
  'clinical-modal': {
    label: 'Clinical Exception Triage Card',
    defaultIntent: 'Pre-operative allergy & consent exception alert requiring 1-tap nurse sign-off',
    componentTitle: 'Pre-Op Safety Gate · Ward 4B',
    metricPrimary: 'Penicillin Flag',
    metricDelta: 'Alternative Cefazolin Confirmed',
    citation: 'EHR HL7 Sync · Verified 2 min ago by Dr. Lindholm',
    a11yChecks: [
      'FocusTrap locks keyboard tab ring inside high-priority clinical alert',
      'Contrast ≥ 7.2:1 AAA on primary warning banner across Light & Dark themes',
      'Screen-reader `role="alertdialog"` announces severity immediately',
    ],
  },
  'agent-approval': {
    label: 'Agentic Staged Action Drawer',
    defaultIntent: 'Human-in-the-loop approval card before AI agent dispatches sprint blocker nudges',
    componentTitle: 'Staged Agent Run · #design-system-v3',
    metricPrimary: '3 Reviewers',
    metricDelta: 'Diff preview ready · Zero external writes yet',
    citation: 'Policy Guardrail: Stage Mode (Confidence 89%)',
    a11yChecks: [
      'Destructive/mutation CTA separated from secondary Pause/Edit controls',
      'Full keyboard `Escape` pauses staged execution safely',
      'Logical CSS properties (`ps-`, `pe-`, `ms-`) mirror cleanly in RTL',
    ],
  },
};

export default function PromptForgeClient() {
  const { locale } = useLanguage();
  const [scenario, setScenario] = useState<ScenarioId>('earnings-card');
  const [platform, setPlatform] = useState<TargetPlatform>('ios');
  const [density, setDensity] = useState<'compact' | 'spacious'>('spacious');
  const [activeOutputTab, setActiveOutputTab] = useState<'preview' | 'tokens' | 'a11y'>('preview');
  const [customIntent, setCustomIntent] = useState(SCENARIOS['earnings-card'].defaultIntent);

  const spec = SCENARIOS[scenario];

  const handleScenarioSwitch = (next: ScenarioId) => {
    setScenario(next);
    setCustomIntent(SCENARIOS[next].defaultIntent);
  };

  const radiusToken =
    platform === 'ios' ? '24px (Liquid Glass)' : platform === 'android' ? '28px (M3 Expressive)' : '16px (Desktop Panel)';

  const tokenJson = JSON.stringify(
    {
      component: spec.componentTitle,
      platformTarget: platform,
      density,
      tokens: {
        surface: platform === 'ios' ? 'var(--surface-floating)' : 'var(--surface-1)',
        border: 'var(--border-strong)',
        accent: 'var(--primary)',
        radius: radiusToken,
        numericFont: 'var(--font-mono)',
      },
    },
    null,
    2
  );

  const copy = {
    en: {
      title: 'PromptForge Desktop Studio',
      subtitle: 'Turning structured product prompts directly into tokenized, accessible UI specifications.',
      intro:
        'Unconstrained AI UI generators output throwaway screenshots with hardcoded hex colors and broken accessibility. PromptForge constrains generation to your semantic design-system tokens, target OS conventions, and WCAG 2.2 AA rules—cutting concept-to-prototype time by ~60%.',
      meta: [
        { label: 'Product Type', value: 'Desktop AI Design Workbench', icon: 'laptop_windows' },
        { label: 'Role', value: 'Lead Designer & AI Architect', icon: 'auto_awesome' },
        { label: 'Ideation Speed', value: '-60% Concept Cycle Time', icon: 'bolt' },
        { label: 'Output Contract', value: 'Token-Bound + WCAG 2.2 AA', icon: 'verified' },
      ],
      s1: 'Live PromptForge Desktop Workbench',
      s2: 'Why Token-Constrained Generation Wins',
    },
    fi: {
      title: 'PromptForge Desktop Studio',
      subtitle: 'Jäsennettyjen tuotekehotteiden muuntaminen suoraan tokenisoiduiksi ja saavutettaviksi käyttöliittymiksi.',
      intro:
        'Perinteiset tekoälygeneraattorit tuottavat kertakäyttöisiä kuvia ilman design system -tokeneita tai saavutettavuutta. PromptForge sitoo generoinnin semanttisiin tokeneihin, alustasääntöihin ja WCAG 2.2 AA -vaatimuksiin.',
      meta: [
        { label: 'Tuotetyyppi', value: 'Työpöydän AI-suunnittelustudio', icon: 'laptop_windows' },
        { label: 'Rooli', value: 'Pääsuunnittelija & AI-arkkitehti', icon: 'auto_awesome' },
        { label: 'Nopeushyöty', value: '-60 % konseptointiaika', icon: 'bolt' },
        { label: 'Laatusopimus', value: 'Token-sidottu + WCAG 2.2 AA', icon: 'verified' },
      ],
      s1: 'Interaktiivinen PromptForge-työpöytästudio',
      s2: 'Miksi token-ohjattu generointi voittaa',
    },
    ar: {
      title: 'استوديو PromptForge المكتبي',
      subtitle: 'تحويل الأوامر المهيكلة مباشرة إلى واجهات استخدام مرتبطة برموز نظام التصميم ومعايير الوصول الشامل.',
      intro:
        'تنتج أدوات توليد الواجهات التقليدية صوراً معزولة بألوان عشوائية ودون مراعاة لمعايير الوصول. يربط PromptForge عملية التوليد برموز التصميم الدلالية وقواعد iOS وAndroid والويب ومعيار WCAG 2.2 AA.',
      meta: [
        { label: 'نوع المنتج', value: 'استوديو تصميم ذكي للمكتب', icon: 'laptop_windows' },
        { label: 'الدور', value: 'مصمم رئيسي ومعماري ذكاء اصطناعي', icon: 'auto_awesome' },
        { label: 'تسريع الابتكار', value: 'تقليص زمن النمذجة بنسبة 60%', icon: 'bolt' },
        { label: 'عقد المخرجات', value: 'رموز دلالية + WCAG 2.2 AA', icon: 'verified' },
      ],
      s1: 'مساحة عمل PromptForge التفاعلية الحية',
      s2: 'لماذا يتفوق التوليد المقيد برموز النظام',
    },
  }[locale as 'en' | 'fi' | 'ar'] ?? {
    title: 'PromptForge Studio',
    subtitle: '',
    intro: '',
    meta: [],
    s1: 'Live PromptForge Studio',
    s2: 'Architecture',
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <CaseStudyProgress />
      <Navigation />

      <main className="pt-28 md:pt-36 pb-24 container mx-auto px-4 max-w-6xl">
        <CaseStudyHero
          title={copy.title}
          subtitle={copy.subtitle}
          image="/images/portfolio/five-cases/PromptForge.jpg"
          tags={['Desktop Workbench', 'AI Design Tooling', 'Design Tokens']}
          meta={copy.meta}
        />

        {/* Embedded Split-Pane Desktop Studio */}
        <CaseStudySection title={copy.s1} number={1} icon="auto_awesome">
          <div className="surface-panel rounded-3xl overflow-hidden border-[var(--border-strong)] shadow-2xl" dir="ltr">
            {/* Desktop App Window Bar */}
            <div className="px-5 py-3 bg-[var(--surface-2)] border-b border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[var(--color-error)]/70" />
                <span className="h-3 w-3 rounded-full bg-[var(--color-warning)]/70" />
                <span className="h-3 w-3 rounded-full bg-[var(--color-success)]/70" />
                <span className="font-mono-tabular text-xs font-semibold ms-2 text-[var(--muted-foreground)]">
                  PromptForge Studio v2.4 — Token-Bound Spec Compiler
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                {(['preview', 'tokens', 'a11y'] as const).map((tab) => (
                  <Button
                    key={tab}
                    variant={activeOutputTab === tab ? 'primary' : 'tertiary'}
                    size="sm"
                    onClick={() => setActiveOutputTab(tab)}
                    className="rounded-lg uppercase font-mono-tabular text-[11px]"
                  >
                    {tab === 'preview' ? 'UI Preview' : tab === 'tokens' ? 'Token JSON' : 'WCAG Audit'}
                  </Button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Pane: Structured Intent Composer */}
              <div className="lg:col-span-5 p-6 border-b lg:border-b-0 lg:border-e border-[var(--border-subtle)] space-y-5">
                <div>
                  <div className="editorial-kicker text-[10px] mb-2">1 · PRESET BRIEF</div>
                  <div className="flex flex-col gap-1.5">
                    {(Object.keys(SCENARIOS) as ScenarioId[]).map((id) => (
                      <Button
                        key={id}
                        variant={scenario === id ? 'primary' : 'tertiary'}
                        size="sm"
                        onClick={() => handleScenarioSwitch(id)}
                        className="justify-start rounded-xl border border-[var(--border-subtle)]"
                      >
                        {SCENARIOS[id].label}
                      </Button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="pf-intent" className="editorial-kicker text-[10px] block mb-2">
                    2 · PRODUCT INTENT PROMPT
                  </label>
                  <Input
                    id="pf-intent"
                    type="text"
                    value={customIntent}
                    onChange={(e) => setCustomIntent(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="editorial-kicker text-[10px] mb-2">3 · TARGET OS</div>
                    <div className="flex flex-col gap-1.5">
                      {(
                        [
                          { id: 'ios', label: 'iOS 26 Glass' },
                          { id: 'android', label: 'Android 16 M3' },
                          { id: 'web', label: 'Desktop Web' },
                        ] as const
                      ).map((p) => (
                        <Button
                          key={p.id}
                          variant={platform === p.id ? 'secondary' : 'tertiary'}
                          size="sm"
                          onClick={() => setPlatform(p.id)}
                          className="justify-start rounded-xl border border-[var(--border-subtle)]"
                        >
                          {p.label}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="editorial-kicker text-[10px] mb-2">4 · DENSITY</div>
                    <div className="flex flex-col gap-1.5">
                      {(['spacious', 'compact'] as const).map((d) => (
                        <Button
                          key={d}
                          variant={density === d ? 'secondary' : 'tertiary'}
                          size="sm"
                          onClick={() => setDensity(d)}
                          className="justify-start rounded-xl border border-[var(--border-subtle)] capitalize"
                        >
                          {d}
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Pane: Compiled Tokenized UI Artifact */}
              <div className="lg:col-span-7 p-6 sm:p-8 bg-[var(--surface-2)]/50 flex flex-col justify-center min-h-[380px]">
                {activeOutputTab === 'preview' && (
                  <div
                    className={`mx-auto w-full max-w-md transition-all duration-300 border border-[var(--border-strong)] ${
                      platform === 'ios'
                        ? 'surface-floating rounded-[26px]'
                        : platform === 'android'
                        ? 'surface-panel rounded-[28px]'
                        : 'surface-panel rounded-2xl'
                    } ${density === 'compact' ? 'p-4 space-y-3' : 'p-6 space-y-4'}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="editorial-kicker text-[10px]">
                        {platform.toUpperCase()} · TOKENIZED SPEC
                      </span>
                      <span className="font-mono-tabular text-[11px] px-2 py-0.5 rounded bg-[var(--color-success-bg)] text-[var(--color-success)] font-semibold">
                        AA Verified
                      </span>
                    </div>

                    <div>
                      <h4 className="text-lg font-bold">{spec.componentTitle}</h4>
                      <p className="text-xs text-[var(--muted-foreground)] mt-0.5 line-clamp-2">
                        {customIntent}
                      </p>
                    </div>

                    <div className="rounded-xl surface-elevated p-3.5 flex items-baseline justify-between gap-3">
                      <span className="font-mono-tabular text-2xl font-extrabold text-[var(--primary)]">
                        {spec.metricPrimary}
                      </span>
                      <span className="text-xs font-semibold text-[var(--foreground)]/85">
                        {spec.metricDelta}
                      </span>
                    </div>

                    <div className="text-[11px] font-mono-tabular px-3 py-2 rounded-lg bg-[var(--primary)]/10 text-[var(--primary)] flex items-center gap-2">
                      <Icon name="verified" size="xs" />
                      <span>{spec.citation}</span>
                    </div>

                    <div className="pt-2 flex items-center justify-end gap-2">
                      <Button variant="tertiary" size="sm" className="rounded-xl">
                        Inspect Diff
                      </Button>
                      <Button variant="primary" size="sm" className="rounded-xl">
                        Approve Component
                      </Button>
                    </div>
                  </div>
                )}

                {activeOutputTab === 'tokens' && (
                  <pre className="font-mono-tabular text-xs p-5 rounded-2xl surface-panel overflow-x-auto leading-relaxed">
                    {tokenJson}
                  </pre>
                )}

                {activeOutputTab === 'a11y' && (
                  <div className="space-y-3">
                    {spec.a11yChecks.map((check) => (
                      <div
                        key={check}
                        className="surface-panel rounded-2xl p-4 flex items-start gap-3 text-sm"
                      >
                        <Icon name="check_circle" size="sm" tone="primary" className="mt-0.5 shrink-0" />
                        <span>{check}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </CaseStudySection>

        <CaseStudySection title={copy.s2} number={2} icon="lightbulb">
          <div className="surface-panel rounded-3xl p-6 sm:p-8 space-y-5">
            <p className="text-base sm:text-lg text-[var(--muted-foreground)] leading-relaxed">
              {copy.intro}
            </p>
          </div>
        </CaseStudySection>
      </main>
    </div>
  );
}
