'use client';

import React, { useMemo, useState } from 'react';
import { Button, Icon } from '@/design-system';
import { useLanguage } from '@/context/LanguageContext';

interface BacklogCandidate {
  id: string;
  code: string;
  title: string;
  stakeholder: string;
  effortSprints: number;
  safetyScore: number;
  uxScore: number;
  debtScore: number;
  arrScore: number;
  rationale: string;
}

const CANDIDATES: BacklogCandidate[] = [
  {
    id: 'audit-trail',
    code: 'HC-104',
    title: 'Immutable Clinical Consent & EU MDR Audit Log',
    stakeholder: 'Compliance & DPO',
    effortSprints: 2,
    safetyScore: 98,
    uxScore: 62,
    debtScore: 75,
    arrScore: 70,
    rationale: 'Mandatory regulatory gate unlocking 3 hospital group renewals.',
  },
  {
    id: 'preop-triage',
    code: 'HC-112',
    title: 'Nurse Pre-Op Exception Triage Queue (1-Screen Flow)',
    stakeholder: 'Clinical Nursing Lead',
    effortSprints: 2,
    safetyScore: 88,
    uxScore: 96,
    debtScore: 60,
    arrScore: 78,
    rationale: 'Cuts nurse chart-review clicks by 52% and prevents missed allergy flags.',
  },
  {
    id: 'hl7-refactor',
    code: 'HC-089',
    title: 'FHIR / HL7 Sync Retry Queue & Dead-Letter Refactor',
    stakeholder: 'Platform Engineering',
    effortSprints: 3,
    safetyScore: 85,
    uxScore: 55,
    debtScore: 98,
    arrScore: 52,
    rationale: 'Eliminates silent EHR sync timeouts responsible for 40% of support tickets.',
  },
  {
    id: 'custom-branding',
    code: 'HC-141',
    title: 'White-Label Clinic Portal Multi-Brand Theming',
    stakeholder: 'Enterprise Sales',
    effortSprints: 2,
    safetyScore: 30,
    uxScore: 68,
    debtScore: 42,
    arrScore: 95,
    rationale: 'High short-term sales appeal for private clinics, zero clinical risk impact.',
  },
  {
    id: 'ai-intake-summary',
    code: 'HC-156',
    title: 'Cited AI Patient Intake Summary for Surgeons',
    stakeholder: 'Product Strategy',
    effortSprints: 3,
    safetyScore: 76,
    uxScore: 91,
    debtScore: 58,
    arrScore: 88,
    rationale: 'High differentiation when paired with mandatory source-verification guardrails.',
  },
];

type PresetKey = 'balanced' | 'compliance-first' | 'growth-push' | 'stability';

const PRESETS: Record<PresetKey, { label: string; weights: { safety: number; ux: number; debt: number; arr: number } }> = {
  balanced: { label: 'Balanced Governance (Recommended)', weights: { safety: 35, ux: 25, debt: 20, arr: 20 } },
  'compliance-first': { label: 'Audit & Patient Safety Sprint', weights: { safety: 55, ux: 20, debt: 15, arr: 10 } },
  'growth-push': { label: 'Commercial ARR Expansion', weights: { safety: 20, ux: 25, debt: 10, arr: 45 } },
  stability: { label: 'Platform Reliability & Debt Paydown', weights: { safety: 30, ux: 15, debt: 45, arr: 10 } },
};

export default function HealthcareSimulator() {
  const { locale } = useLanguage();
  const [preset, setPreset] = useState<PresetKey>('balanced');
  const [weights, setWeights] = useState(PRESETS.balanced.weights);

  const applyPreset = (key: PresetKey) => {
    setPreset(key);
    setWeights(PRESETS[key].weights);
  };

  const adjustWeight = (dim: keyof typeof weights, delta: number) => {
    setWeights((prev) => ({
      ...prev,
      [dim]: Math.max(5, Math.min(70, prev[dim] + delta)),
    }));
  };

  const ranked = useMemo(() => {
    const totalWeight = weights.safety + weights.ux + weights.debt + weights.arr || 1;
    return CANDIDATES.map((item) => {
      const weighted =
        (item.safetyScore * weights.safety +
          item.uxScore * weights.ux +
          item.debtScore * weights.debt +
          item.arrScore * weights.arr) /
        totalWeight;
      const priorityIndex = Math.round((weighted / Math.sqrt(item.effortSprints)) * 10) / 10;
      return { ...item, weightedScore: Math.round(weighted), priorityIndex };
    }).sort((a, b) => b.priorityIndex - a.priorityIndex);
  }, [weights]);

  const heading =
    locale === 'fi'
      ? 'Interaktiivinen priorisointi- ja kompromissisimulaattori'
      : locale === 'ar'
      ? 'محاكي مفاضلات وأولويات خارطة الطريق التفاعلي'
      : 'Interactive Healthcare Backlog Trade-Off Simulator';

  return (
    <div className="surface-panel rounded-3xl p-6 sm:p-8 space-y-6 border-[var(--border-strong)]" dir="ltr">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[var(--border-subtle)]">
        <div className="space-y-1">
          <span className="editorial-kicker text-[10px]">DESKTOP DECISION WORKBENCH</span>
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight">{heading}</h3>
          <p className="text-xs sm:text-sm text-[var(--muted-foreground)]">
            Adjust strategic weights across Patient Safety, Clinical UX, Tech Debt, and ARR to see how Q3 sprint commitments shift.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(PRESETS) as PresetKey[]).map((k) => (
            <Button
              key={k}
              variant={preset === k ? 'primary' : 'tertiary'}
              size="sm"
              onClick={() => applyPreset(k)}
              className="rounded-xl border border-[var(--border-subtle)]"
            >
              {PRESETS[k].label}
            </Button>
          ))}
        </div>
      </div>

      {/* Strategic Weight Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {(
          [
            { key: 'safety', label: 'Safety & Compliance', icon: 'verified' },
            { key: 'ux', label: 'Clinical UX Impact', icon: 'groups' },
            { key: 'debt', label: 'Tech Debt Reduction', icon: 'build' },
            { key: 'arr', label: 'ARR Expansion', icon: 'trending_up' },
          ] as const
        ).map((dim) => (
          <div key={dim.key} className="rounded-2xl surface-elevated p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold">
                <Icon name={dim.icon} size="xs" tone="primary" />
                {dim.label}
              </span>
              <span className="font-mono-tabular text-sm font-extrabold text-[var(--primary)]">
                {weights[dim.key]}%
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <Button
                variant="tertiary"
                size="sm"
                onClick={() => adjustWeight(dim.key, -5)}
                className="rounded-lg border border-[var(--border-subtle)] flex-1"
              >
                -5%
              </Button>
              <Button
                variant="tertiary"
                size="sm"
                onClick={() => adjustWeight(dim.key, 5)}
                className="rounded-lg border border-[var(--border-subtle)] flex-1"
              >
                +5%
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Live Ranked Backlog Table */}
      <div className="space-y-2.5">
        {ranked.map((item, idx) => {
          const committed = idx < 3;
          return (
            <div
              key={item.id}
              className={`rounded-2xl p-4 sm:p-5 border transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-4 ${
                committed
                  ? 'surface-elevated border-[var(--primary)]/40'
                  : 'bg-[var(--surface-1)] border-[var(--border-subtle)] opacity-75'
              }`}
            >
              <div className="flex items-start gap-3.5 min-w-0">
                <span
                  className={`font-mono-tabular text-xs font-extrabold h-8 w-8 rounded-xl flex items-center justify-center shrink-0 ${
                    committed
                      ? 'bg-[var(--primary)] text-[var(--text-on-primary)]'
                      : 'bg-[var(--surface-2)] text-[var(--muted-foreground)]'
                  }`}
                >
                  #{idx + 1}
                </span>
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-tabular text-xs font-bold text-[var(--primary)]">
                      {item.code}
                    </span>
                    <h4 className="font-bold text-sm sm:text-base">{item.title}</h4>
                    <span
                      className={`font-mono-tabular text-[10px] px-2 py-0.5 rounded-md font-bold ${
                        committed
                          ? 'bg-[var(--color-success-bg)] text-[var(--color-success)]'
                          : 'bg-[var(--surface-2)] text-[var(--muted-foreground)]'
                      }`}
                    >
                      {committed ? 'COMMIT Q3' : 'DEFER Q4'}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--muted-foreground)]">{item.rationale}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 shrink-0 font-mono-tabular text-xs">
                <div className="text-end">
                  <div className="text-[10px] text-[var(--muted-foreground)]">EFFORT</div>
                  <div className="font-bold">{item.effortSprints} sprints</div>
                </div>
                <div className="text-end">
                  <div className="text-[10px] text-[var(--muted-foreground)]">WEIGHTED</div>
                  <div className="font-bold">{item.weightedScore}/100</div>
                </div>
                <div className="px-3 py-1.5 rounded-xl bg-[var(--primary)]/12 text-[var(--primary)] font-extrabold text-sm">
                  {item.priorityIndex}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
