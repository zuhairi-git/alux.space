'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Alert, Button, Icon, Input, Select } from '@/design-system';
import { useLanguage } from '@/context/LanguageContext';
import { localizePath } from '@/i18n';
import { RETENTION_OPTIONS, type PortalSettings } from './data';
import { Switch } from './controls';
import { matchesQuery, usePrefersReducedMotion, useStagedLoading } from './hooks';
import { EmptyState, PageHeader, Panel, SkeletonRows } from './parts';
import { usePortal } from './store';

type Errors = Partial<Record<'orgName' | 'minConfidence', string>>;

function validate(draft: PortalSettings): Errors {
  const errors: Errors = {};
  if (draft.orgName.trim().length < 2) errors.orgName = 'Enter a name of at least 2 characters.';
  const confidence = Number(draft.minConfidence);
  if (!/^\d+$/.test(draft.minConfidence.trim()) || confidence < 50 || confidence > 99) {
    errors.minConfidence = 'Enter a whole number from 50 to 99.';
  }
  return errors;
}

/** One setting: its name and explanation on the reading edge, its control opposite. */
function SettingRow({
  title,
  help,
  helpId,
  children,
  stacked = false,
}: {
  title: string;
  help: string;
  helpId?: string;
  children: React.ReactNode;
  /** Put the control under the text at every width (text fields). */
  stacked?: boolean;
}) {
  return (
    <div
      className={
        stacked
          ? 'flex flex-col gap-3 border-t border-[var(--border-subtle)] py-4 first:border-t-0 first:pt-0 last:pb-0'
          : 'flex items-start justify-between gap-4 border-t border-[var(--border-subtle)] py-4 first:border-t-0 first:pt-0 last:pb-0'
      }
    >
      <div className="min-w-0">
        <p className="type-ui-body font-medium text-[var(--foreground)]">{title}</p>
        <p id={helpId} className="mt-0.5 max-w-prose type-ui-label font-normal text-[var(--muted-foreground)]">
          {help}
        </p>
      </div>
      {children}
    </div>
  );
}

const APP_LINKS = [
  { href: '/mobile/workflow/ios', icon: 'ios', label: 'Lanes for iOS', note: 'Open the iPhone prototype' },
  { href: '/mobile/workflow/android', icon: 'android', label: 'Lanes for Android', note: 'Open the Android prototype' },
];

export function SettingsTab() {
  const { settings, saveSettings, route, navigate, searchPending } = usePortal();
  const { locale } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const loading = useStagedLoading('settings');
  const [draft, setDraft] = useState<PortalSettings>(settings);
  const [errors, setErrors] = useState<Errors>({});
  const [saving, setSaving] = useState(false);
  const orgRef = useRef<HTMLInputElement>(null);
  const confidenceRef = useRef<HTMLInputElement>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const dirty = (Object.keys(settings) as (keyof PortalSettings)[]).some((key) => settings[key] !== draft[key]);
  const hasErrors = Boolean(errors.orgName || errors.minConfidence);
  const set = <K extends keyof PortalSettings>(key: K, value: PortalSettings[K]) => {
    setDraft((current) => ({ ...current, [key]: value }));
    if (key === 'orgName' || key === 'minConfidence') setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const found = validate(draft);
    setErrors(found);
    if (found.orgName || found.minConfidence) {
      // A filtered-out field cannot take focus, so show everything first.
      if (route.query) navigate({ query: '' }, 'replace');
      window.setTimeout(() => (found.orgName ? orgRef : confidenceRef).current?.focus(), 0);
      return;
    }
    const clean = { ...draft, orgName: draft.orgName.trim(), minConfidence: String(Number(draft.minConfidence)) };
    setSaving(true);
    timer.current = window.setTimeout(
      () => {
        setDraft(clean);
        saveSettings(clean);
        setSaving(false);
      },
      reduced ? 0 : 600
    );
  };

  const shows = (...words: string[]) => matchesQuery(route.query, words);
  const show = {
    orgName: shows('Organisation name', 'organization', 'workspace switcher'),
    retention: shows('Audit log retention', 'history', 'days'),
    training: shows('Zero-training data isolation', 'privacy', 'model training'),
    grounding: shows('Mandatory source grounding', 'citations', 'links'),
    signOff: shows('Human sign-off for staged actions', 'approval', 'gate'),
    confidence: shows('Minimum citation confidence', 'threshold', 'gate'),
    apps: !route.embedded && shows('Lanes on your phone', 'iOS', 'Android', 'mobile', 'case study'),
  };
  const organisation = show.orgName || show.retention;
  const guardrails = show.training || show.grounding || show.signOff || show.confidence;
  const nothing = !organisation && !guardrails && !show.apps;

  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      <PageHeader title="Settings" description="Governance for your organisation’s workspaces and for Copilot." />

      {loading || searchPending ? (
        <div className="surface-panel rounded-2xl">
          <SkeletonRows rows={4} label="Loading settings" />
        </div>
      ) : nothing ? (
        <div className="surface-panel rounded-2xl">
          <EmptyState
            title="No settings match"
            body={`Nothing matches “${route.query}”. Try “confidence”, “retention” or “grounding”.`}
            actionLabel="Clear search"
            onAction={() => navigate({ query: '' }, 'replace')}
          />
        </div>
      ) : (
        <form noValidate onSubmit={submit} className="flex max-w-3xl flex-col gap-4 sm:gap-5">
          {hasErrors && (
            <Alert variant="error">
              <strong className="font-semibold">The settings were not saved.</strong>{' '}
              {[errors.orgName && 'Organisation name', errors.minConfidence && 'Minimum citation confidence'].filter(Boolean).join(' and ')}{' '}
              {errors.orgName && errors.minConfidence ? 'need' : 'needs'} attention.
            </Alert>
          )}

          {organisation && (
            <Panel title="Organisation">
              {show.orgName && (
                <SettingRow stacked title="Organisation name" help="Shown in the workspace switcher and on invitations.">
                  <Input
                    ref={orgRef}
                    aria-label="Organisation name"
                    className="max-w-sm"
                    value={draft.orgName}
                    error={errors.orgName}
                    onChange={(event) => set('orgName', event.target.value)}
                  />
                </SettingRow>
              )}
              {show.retention && (
                <SettingRow stacked title="Audit log retention" help="How long Copilot prompts, sources and outcomes are kept.">
                  <Select
                    label="Keep entries for"
                    className="max-w-sm"
                    options={RETENTION_OPTIONS}
                    value={draft.retention}
                    onChange={(value) => set('retention', value)}
                  />
                </SettingRow>
              )}
            </Panel>
          )}

          {guardrails && (
            <Panel title="Copilot guardrails">
              {show.training && (
                <SettingRow
                  title="Zero-training data isolation"
                  help="Workspace documents and sprint threads are never used to train external foundation models. Included in your plan and always on."
                  helpId="lanes-set-training"
                >
                  <Switch checked onChange={() => undefined} label="Zero-training data isolation" describedBy="lanes-set-training" disabled />
                </SettingRow>
              )}
              {show.grounding && (
                <SettingRow
                  title="Mandatory source grounding"
                  help="Every Copilot summary attaches links to the workspace documents it used, and a confidence score."
                  helpId="lanes-set-grounding"
                >
                  <Switch
                    checked={draft.sourceGrounding}
                    onChange={(next) => set('sourceGrounding', next)}
                    label="Mandatory source grounding"
                    describedBy="lanes-set-grounding"
                  />
                </SettingRow>
              )}
              {show.signOff && (
                <SettingRow
                  title="Human sign-off for staged actions"
                  help="Actions Copilot drafts, such as messages and status changes, wait for a person to approve them."
                  helpId="lanes-set-signoff"
                >
                  <Switch
                    checked={draft.humanSignOff}
                    onChange={(next) => set('humanSignOff', next)}
                    label="Human sign-off for staged actions"
                    describedBy="lanes-set-signoff"
                  />
                </SettingRow>
              )}
              {show.confidence && (
                <SettingRow
                  stacked
                  title="Minimum citation confidence"
                  help="Answers below this score are made read-only and staged for sign-off. A whole number from 50 to 99, in percent."
                >
                  <Input
                    ref={confidenceRef}
                    aria-label="Minimum citation confidence, in percent"
                    inputMode="numeric"
                    className="max-w-32"
                    value={draft.minConfidence}
                    error={errors.minConfidence}
                    onChange={(event) => set('minConfidence', event.target.value)}
                  />
                </SettingRow>
              )}
            </Panel>
          )}

          {(organisation || guardrails) && (
            <div className="flex flex-wrap items-center gap-2">
              <Button type="submit" variant="primary" size="sm" disabled={!dirty} loading={saving}>
                {saving ? 'Saving' : 'Save changes'}
              </Button>
              <Button
                type="button"
                variant="tertiary"
                size="sm"
                disabled={!dirty || saving}
                onClick={() => {
                  setDraft(settings);
                  setErrors({});
                }}
              >
                Discard
              </Button>
              <p role="status" className="type-ui-label font-normal text-[var(--muted-foreground)]">
                {dirty ? 'You have unsaved changes.' : 'All changes saved.'}
              </p>
            </div>
          )}

          {show.apps && (
            <Panel title="Lanes on your phone" description="The same workspaces and Copilot, on iOS and Android.">
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {APP_LINKS.map((app) => (
                  <li key={app.href}>
                    <Link
                      href={app.href}
                      className="flex min-h-14 items-center gap-3 rounded-xl border border-[var(--border-strong)] px-3 py-2 transition-colors duration-150 hover:bg-[var(--lanes-hover)]"
                    >
                      <Icon name={app.icon} size="md" className="text-[var(--primary)]" />
                      <span className="flex min-w-0 flex-1 flex-col">
                        <span className="type-ui-body font-medium text-[var(--foreground)]">{app.label}</span>
                        <span className="type-ui-meta text-[var(--muted-foreground)]">{app.note}</span>
                      </span>
                      <Icon name="arrow_forward" size="sm" className="rtl-mirror text-[var(--muted-foreground)]" />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href={localizePath('/portfolio/workflow', locale)}
                className="mt-3 inline-flex min-h-11 items-center gap-1.5 rounded-lg type-ui-label text-[var(--primary)] underline-offset-4 hover:underline"
              >
                <Icon name="arrow_back" size="xs" className="rtl-mirror" />
                <span>Back to the Workflow Platform case study</span>
              </Link>
            </Panel>
          )}
        </form>
      )}
    </div>
  );
}
