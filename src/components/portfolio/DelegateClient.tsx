'use client';

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';
import CaseStudyHero from './CaseStudyHero';
import CaseStudySection from './CaseStudySection';
import CaseStudyProgress from './CaseStudyProgress';
import { Button, Icon } from '@/design-system';
import { useLanguage } from '@/context/LanguageContext';

type AutonomyTier = 'suggest' | 'stage' | 'autopilot';

const TIER_SPECS: Record<
  AutonomyTier,
  {
    badge: string;
    confidenceFloor: string;
    agentBehavior: string;
    humanControl: string;
    auditSample: string;
  }
> = {
  suggest: {
    badge: 'Tier 1 · Read-Only Synthesis',
    confidenceFloor: '≥ 60% Model Confidence',
    agentBehavior:
      'Scans sprint threads, pull requests, and Figma comments to surface blockers with inline source links. Mutates zero external state.',
    humanControl: 'User chooses whether to promote any insight into a task or ignore it.',
    auditSample: '[09:14:02] Synthesized 3 design review bottlenecks from #ds-v3 (4 citations attached).',
  },
  stage: {
    badge: 'Tier 2 · Staged Human Gate (Recommended Default)',
    confidenceFloor: '≥ 82% Model Confidence',
    agentBehavior:
      'Drafts follow-up nudges, Jira ticket updates, and meeting agendas inside a side-by-side preview drawer—awaiting 1-tap human approval.',
    humanControl: 'Edit payload inline, approve single actions, or reject with reason to tune future runs.',
    auditSample: '[09:14:19] Staged Slack reminder to @mia-chen with diff preview · Waiting for human sign-off.',
  },
  autopilot: {
    badge: 'Tier 3 · Bounded Autopilot + 30s Undo',
    confidenceFloor: '≥ 94% Confidence + Whitelisted Scope',
    agentBehavior:
      'Executes routine low-risk hygiene (tagging, status sync, digest posting) within strict policy guardrails and displays a 30-second Undo banner.',
    humanControl: 'Instant 1-click Rollback, global Pause Agent kill-switch, and immutable trace log.',
    auditSample: '[09:15:00] Auto-archived 6 resolved review threads · Reversible until 09:15:30.',
  },
};

export default function DelegateClient() {
  const { locale } = useLanguage();
  const [tier, setTier] = useState<AutonomyTier>('stage');
  const [agentPaused, setAgentPaused] = useState(false);

  const copy = {
    en: {
      title: 'Delegate: Agentic AI Workflows',
      subtitle: 'Designing calibrated trust, progressive autonomy, and human intervention for multi-step AI agents.',
      intro:
        'Autonomous AI agents can now execute multi-step workflows across tools—yet most agent interfaces force an all-or-nothing choice between blind trust and exhausting micromanagement. Delegate establishes an interaction architecture for calibrated human-in-the-loop control.',
      meta: [
        { label: 'Domain', value: 'Agentic AI UX & Governance', icon: 'smart_toy' },
        { label: 'Role', value: 'Product Strategist & Lead UX', icon: 'groups' },
        { label: 'Deliverable', value: 'Autonomy Framework & Simulator', icon: 'architecture' },
        { label: 'Core Principle', value: 'Reversible Autonomy by Default', icon: 'verified' },
      ],
      s1: 'The Trust Calibration Problem',
      s2: 'Interactive Autonomy Dial Simulator',
      s3: 'Five Laws of Agentic UX',
    },
    fi: {
      title: 'Delegate: Agentti-tekoälyn työnkulut',
      subtitle: 'Kalibroidun luottamuksen, asteittaisen autonomian ja ihmisen ohjauksen muotoilu monivaiheisille tekoälyagenteille.',
      intro:
        'Tekoälyagentit pystyvät suorittamaan monivaiheisia tehtäviä itsenäisesti, mutta useimmat käyttöliittymät pakottavat valitsemaan sokean luottamuksen ja mikromanageerauksen välillä. Delegate määrittelee selkeän mallin ihmisen ja agentin yhteistyölle.',
      meta: [
        { label: 'Toimiala', value: 'Agentti-UX & Hallintamallit', icon: 'smart_toy' },
        { label: 'Rooli', value: 'Tuotestrategi & Pääsuunnittelija', icon: 'groups' },
        { label: 'Lopputulos', value: 'Autonomiamalli & Simulaattori', icon: 'architecture' },
        { label: 'Periaate', value: 'Peruutettavuus oletuksena', icon: 'verified' },
      ],
      s1: 'Luottamuksen kalibrointiongelma',
      s2: 'Interaktiivinen autonomiatason simulaattori',
      s3: 'Agentti-UX:n viisi peruslakia',
    },
    ar: {
      title: 'Delegate: تصميم الثقة في تدفقات الوكلاء الأذكياء',
      subtitle: 'هندسة مستويات الاستقلالية التدريجية والشفافية وأدوات التدخل البشري الفوري للوكلاء متعددي الخطوات.',
      intro:
        'تستطيع وكلاء الذكاء الاصطناعي اليوم تنفيذ مهام متسلسلة عبر عدة أدوات، لكن معظم الواجهات تفرض خياراً ثنائياً بين الثقة العمياء أو الرقابة المرهقة. يقدم Delegate إطاراً تفاعلياً يوازن بين السرعة والتحكم البشري.',
      meta: [
        { label: 'المجال', value: 'تجربة وحوكمة الوكلاء الأذكياء', icon: 'smart_toy' },
        { label: 'الدور', value: 'استراتيجي منتج وقائد تصميم', icon: 'groups' },
        { label: 'المخرجات', value: 'إطار الاستقلالية ومحاكي حي', icon: 'architecture' },
        { label: 'المبدأ الأساسي', value: 'قابلية التراجع افتراضياً', icon: 'verified' },
      ],
      s1: 'معضلة معايرة الثقة مع الوكلاء',
      s2: 'محاكي مستويات الاستقلالية التفاعلي',
      s3: 'القوانين الخمسة لتجربة الوكلاء الأذكياء',
    },
  }[locale as 'en' | 'fi' | 'ar'] ?? {
    title: 'Delegate',
    subtitle: '',
    intro: '',
    meta: [],
    s1: 'Problem',
    s2: 'Simulator',
    s3: 'Principles',
  };

  const laws = [
    {
      title: '1. Intent Preview Before Mutation',
      desc: 'Any external write action (sending messages, modifying records, merging changes) must expose a human-readable diff before execution unless explicitly promoted to bounded autopilot.',
    },
    {
      title: '2. Plain-Language Live Telemetry',
      desc: 'Replace cryptic spinner loops with structured step logs showing what the agent read, what it ruled out, and why.',
    },
    {
      title: '3. Scoped Pause & Redirect (Never Just "Cancel")',
      desc: 'Let users pause an agent mid-run, inject a clarifying constraint, and resume without losing completed research steps.',
    },
    {
      title: '4. Honest Uncertainty Escalation',
      desc: 'When confidence drops below threshold, the agent must proactively downgrade itself from Autopilot to Stage Mode and ask a targeted question.',
    },
    {
      title: '5. Immutable Post-Run Audit & One-Click Undo',
      desc: 'Every autonomous action carries a time-stamped receipt, source citations, and a deterministic rollback window.',
    },
  ];

  const activeSpec = TIER_SPECS[tier];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <CaseStudyProgress />
      <Navigation />

      <main className="pt-28 md:pt-36 pb-24 container mx-auto px-4 max-w-6xl">
        <CaseStudyHero
          title={copy.title}
          subtitle={copy.subtitle}
          image="/images/portfolio/five-cases/Delegate.jpg"
          tags={['Agentic UX', 'Human-in-the-Loop', 'AI Governance']}
          meta={copy.meta}
        />

        <CaseStudySection title={copy.s1} number={1} icon="psychology">
          <div className="surface-panel rounded-3xl p-6 sm:p-8 space-y-6">
            <p className="text-base sm:text-lg text-[var(--muted-foreground)] leading-relaxed">
              {copy.intro}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { metric: 'Over-Trust Trap', detail: 'Opaque "magic" buttons hide hallucinations until an external stakeholder receives wrong data.' },
                { metric: 'Under-Trust Trap', detail: 'Constant confirmation popups create approval fatigue, negating automation speed.' },
                { metric: 'Calibrated Middle', detail: 'Progressive autonomy tiers tied to action reversibility and model confidence.' },
              ].map((card) => (
                <div key={card.metric} className="rounded-2xl surface-elevated p-5 space-y-2">
                  <div className="font-bold text-sm text-[var(--primary)]">{card.metric}</div>
                  <p className="text-xs sm:text-sm text-[var(--muted-foreground)] leading-relaxed">
                    {card.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </CaseStudySection>

        {/* Interactive Autonomy Simulator */}
        <CaseStudySection title={copy.s2} number={2} icon="smart_toy">
          <div className="surface-panel rounded-3xl p-6 sm:p-8 space-y-6 border-[var(--border-strong)]" dir="ltr">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[var(--border-subtle)]">
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { id: 'suggest', label: '1 · Suggest Mode' },
                    { id: 'stage', label: '2 · Stage & Approve' },
                    { id: 'autopilot', label: '3 · Bounded Autopilot' },
                  ] as const
                ).map((tItem) => (
                  <Button
                    key={tItem.id}
                    variant={tier === tItem.id ? 'primary' : 'tertiary'}
                    size="sm"
                    onClick={() => setTier(tItem.id)}
                    className="rounded-xl border border-[var(--border-subtle)]"
                  >
                    {tItem.label}
                  </Button>
                ))}
              </div>

              <Button
                variant={agentPaused ? 'primary' : 'secondary'}
                size="sm"
                onClick={() => setAgentPaused((p) => !p)}
                leftIcon={<Icon name={agentPaused ? 'play_arrow' : 'stop'} size="xs" />}
                className="rounded-xl"
              >
                {agentPaused ? 'Resume Agent Run' : 'Intervene / Pause Agent'}
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              <div className="md:col-span-7 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="editorial-kicker text-[10px]">{activeSpec.badge}</span>
                  <span className="font-mono-tabular text-xs px-2.5 py-1 rounded-md bg-[var(--primary)]/12 text-[var(--primary)]">
                    {activeSpec.confidenceFloor}
                  </span>
                </div>
                <div className="rounded-2xl surface-elevated p-4 space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-[var(--muted-foreground)]">
                    Agent Runtime Behavior
                  </div>
                  <p className="text-sm leading-relaxed">{activeSpec.agentBehavior}</p>
                </div>
                <div className="rounded-2xl surface-elevated p-4 space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-[var(--muted-foreground)]">
                    Human Control Contract
                  </div>
                  <p className="text-sm leading-relaxed">{activeSpec.humanControl}</p>
                </div>
              </div>

              <div className="md:col-span-5 rounded-2xl bg-[var(--surface-2)] border border-[var(--border-subtle)] p-5 space-y-3">
                <div className="flex items-center justify-between text-xs font-mono-tabular">
                  <span className="inline-flex items-center gap-2 font-semibold">
                    <span
                      className={`h-2 w-2 rounded-full ${
                        agentPaused ? 'bg-[var(--color-warning)]' : 'bg-[var(--color-success)] animate-pulse'
                      }`}
                    />
                    {agentPaused ? 'PAUSED BY USER' : 'AGENT ACTIVE'}
                  </span>
                  <span className="text-[var(--muted-foreground)]">Audit Trail</span>
                </div>
                <pre className="font-mono-tabular text-xs text-[var(--foreground)]/90 whitespace-pre-wrap leading-relaxed p-3 rounded-xl bg-[var(--surface-1)] border border-[var(--border-subtle)]">
                  {agentPaused
                    ? '[INTERVENTION] Execution paused safely at step 2/3. State preserved — awaiting user constraint update.'
                    : activeSpec.auditSample}
                </pre>
              </div>
            </div>
          </div>
        </CaseStudySection>

        <CaseStudySection title={copy.s3} number={3} icon="verified">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {laws.map((law) => (
              <div key={law.title} className="surface-panel rounded-2xl p-6 space-y-2">
                <h3 className="font-bold text-base text-[var(--foreground)]">{law.title}</h3>
                <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">{law.desc}</p>
              </div>
            ))}
          </div>
        </CaseStudySection>
      </main>
    </div>
  );
}
