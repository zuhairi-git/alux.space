'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  Glyph,
  PlatformButton,
  PlatformField,
  PlatformList,
  PlatformListRow,
  PlatformSheet,
  useDevice,
  useDeviceParam,
} from '../../kit';
import { COACH_NAME, user } from '../app';
import { APPLICATION_STEPS, INTERVIEW_JOB, jobs, type Application, type Job } from '../data';
import { draftNote, tailoredNote } from '../scoring';
import { ButtonRow, Factor, IconTile, JobMeta, MatchRing, NoteField } from './parts';
import { useNav, useStride } from './store';

const JOB_PARAM = ['none', ...jobs.map((job) => job.id)];
type Step = 'detail' | 'apply';
const STEPS: readonly Step[] = ['detail', 'apply'];
type Pane = Step | 'sent';

const NOTE_MIN = 40;
const NOTE_MAX = 600;

/** What the visitor has typed into Quick apply, kept while they look back at the job. */
interface Draft {
  jobId: string;
  name: string;
  phone: string;
  note: string;
  touched: { name?: boolean; phone?: boolean; note?: boolean };
  tailored: boolean;
}

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ── Detail ───────────────────────────────────────────────────────────────────

/** Where an application has got to: three steps, the reached ones ticked. */
function Progress({ application, booked }: { application: Application; booked?: string }) {
  const reached = APPLICATION_STEPS.indexOf(application.status);
  return (
    <section className="d-card flex flex-col gap-3 p-4" aria-label="Application status">
      <p className="dt-callout">
        <span className="dt-strong">You applied {application.when.toLowerCase()}.</span>{' '}
        {application.status === 'Interview'
          ? booked
            ? `Your interview is booked for ${booked}.`
            : 'They would like to meet you.'
          : application.status === 'Viewed'
            ? 'The employer has opened your application.'
            : 'Waiting for the employer to open it.'}
      </p>
      <ol className="grid grid-cols-3 gap-2">
        {APPLICATION_STEPS.map((step, index) => {
          const done = index <= reached;
          return (
            <li key={step} className={`flex flex-col gap-1.5 ${done ? 'd-good' : 'd-fg3'}`} aria-current={index === reached ? 'step' : undefined}>
              <span className="h-1 rounded-full bg-current" aria-hidden="true" />
              <span className={`dt-footnote flex items-center gap-1 ${done ? 'd-fg dt-strong' : 'd-fg2'}`}>
                {done && (
                  <span className="d-good inline-flex">
                    <Glyph name="check" size={12} />
                  </span>
                )}
                {step}
                <span className="d-sr">{done ? ', done' : ', not yet'}</span>
              </span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function Detail({ job, onApply }: { job: Job; onApply: () => void }) {
  const { openSheet, closeJob } = useNav();
  const { matches, applications, saved, toggleSaved, withdraw, askCoach, interview } = useStride();
  const match = matches[job.id];
  const application = applications.find((a) => a.jobId === job.id);
  const isSaved = saved.includes(job.id);
  const invited = application?.status === 'Interview' && job.id === INTERVIEW_JOB;

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-4">
        <IconTile icon={job.icon} size={52} />
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <p className="dt-headline">{job.company}</p>
          <JobMeta job={job} />
          <p className="dt-footnote d-fg2">{job.posted}</p>
        </div>
        <MatchRing value={match.total} size={72} />
      </div>

      {application && <Progress application={application} booked={invited ? interview?.label : undefined} />}

      <p className="dt-callout">{job.summary}</p>

      <section>
        <h3 className="dk-list-header dt-section">Why it’s a {match.tier.toLowerCase()} match</h3>
        <div className="d-card flex flex-col gap-4 p-4">
          {match.factors.map((factor) => (
            <Factor key={factor.key} factor={factor} />
          ))}
        </div>
        <p className="dk-list-footer dt-footnote">
          Worked out from your CV and your availability. Change either and the score follows.
        </p>
      </section>

      <section>
        <h3 className="dk-list-header dt-section">The role</h3>
        {/* Label and value share a line while there is room, and stack when the text is large. */}
        <dl className="d-card flex flex-col gap-3 p-4">
          {[
            ['Pay', job.wage],
            ['Shifts', job.schedule],
            ['Where', job.location],
          ].map(([label, value]) => (
            <div key={label} className="flex flex-wrap items-baseline justify-between gap-x-4">
              <dt className="dt-callout d-fg2">{label}</dt>
              <dd className="dt-callout dt-strong dt-num">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="flex flex-col gap-3">
        {application ? (
          <>
            {invited ? (
              <PlatformButton size="lg" block icon="event" onPress={() => openSheet('interview')}>
                {interview ? 'Change interview time' : 'Pick an interview time'}
              </PlatformButton>
            ) : (
              <PlatformButton size="lg" block icon="auto_awesome" onPress={() => askCoach(`Prep me for the ${job.title} role at ${job.company}`)}>
                Prep with {COACH_NAME}
              </PlatformButton>
            )}
            {/* The sheet closes, so the confirmation and its Undo are not laid over it. */}
            <PlatformButton
              variant="plain"
              onPress={() => {
                closeJob();
                withdraw(job);
              }}
            >
              Withdraw application
            </PlatformButton>
          </>
        ) : (
          <>
            <PlatformButton size="lg" block icon="bolt" onPress={onApply}>
              Quick apply
            </PlatformButton>
            <ButtonRow>
              <PlatformButton variant="tinted" size="lg" icon="bookmark" onPress={() => toggleSaved(job, true)}>
                {isSaved ? 'Saved' : 'Save'}
              </PlatformButton>
              <PlatformButton variant="tinted" size="lg" icon="auto_awesome" onPress={() => askCoach(`Prep me for the ${job.title} role at ${job.company}`)}>
                Ask {COACH_NAME}
              </PlatformButton>
            </ButtonRow>
          </>
        )}
      </div>
    </div>
  );
}

// ── Quick apply ──────────────────────────────────────────────────────────────

function validate(draft: Draft) {
  const digits = draft.phone.replace(/\D/g, '').length;
  const note = draft.note.trim().length;
  return {
    name: draft.name.trim().length < 2 ? 'Enter your full name.' : undefined,
    phone: digits < 7 || digits > 15 ? 'Enter a phone number the employer can reach you on.' : undefined,
    note:
      note < NOTE_MIN
        ? `Write a sentence or two, at least ${NOTE_MIN} characters. Employers read this first.`
        : note > NOTE_MAX
          ? `Keep it under ${NOTE_MAX} characters.`
          : undefined,
  };
}

function ApplyForm({
  job,
  draft,
  onChange,
  onBack,
  onSent,
}: {
  job: Job;
  draft: Draft;
  onChange: (patch: Partial<Draft>) => void;
  onBack: () => void;
  onSent: () => void;
}) {
  const { toast } = useDevice();
  const { matches, profile, sendApplication } = useStride();
  const [busy, setBusy] = useState<'tailoring' | 'sending' | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Nothing lands after the sheet has gone.
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    []
  );

  const errors = validate(draft);
  const valid = !errors.name && !errors.phone && !errors.note;
  const touch = (field: keyof Draft['touched']) => ({ ...draft.touched, [field]: true });

  const tailor = () => {
    setBusy('tailoring');
    timer.current = setTimeout(
      () => {
        onChange({ note: tailoredNote(job, profile), tailored: true, touched: touch('note') });
        setBusy(null);
      },
      calm() ? 0 : 900
    );
  };

  const submit = () => {
    // The one way sending can honestly fail in a prototype.
    if (!navigator.onLine) {
      toast('You’re offline. Nothing was sent.', { tone: 'error', action: { label: 'Retry', onPress: submit } });
      return;
    }
    setBusy('sending');
    timer.current = setTimeout(
      () => {
        sendApplication(job);
        onSent();
      },
      calm() ? 0 : 700
    );
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-3">
        <IconTile icon={job.icon} size={44} />
        <div className="min-w-0 flex-1">
          <p className="dt-headline">{job.title}</p>
          <p className="dt-callout d-fg2">{job.company}</p>
        </div>
        <MatchRing value={matches[job.id].total} />
      </div>

      <PlatformField
        label="Full name"
        value={draft.name}
        onChange={(name) => onChange({ name, touched: touch('name') })}
        error={draft.touched.name ? errors.name : undefined}
      />
      <PlatformField
        label="Phone"
        value={draft.phone}
        onChange={(phone) => onChange({ phone, touched: touch('phone') })}
        error={draft.touched.phone ? errors.phone : undefined}
        hint="Only shared with this employer."
      />

      <div className="flex flex-col items-start gap-1">
        <div className="w-full">
          <NoteField
            label="Cover note"
            rows={6}
            value={draft.note}
            onChange={(note) => onChange({ note, touched: touch('note') })}
            error={draft.touched.note ? errors.note : undefined}
            hint={`${draft.tailored ? `Tailored by ${COACH_NAME}` : 'Drafted from your CV'}. Yours to edit. ${draft.note.trim().length} of ${NOTE_MAX} characters.`}
          />
        </div>
        <PlatformButton variant="plain" icon="auto_awesome" disabled={busy !== null} onPress={tailor}>
          {busy === 'tailoring' ? 'Tailoring…' : draft.tailored ? `Tailor again with ${COACH_NAME}` : `Tailor with ${COACH_NAME}`}
        </PlatformButton>
      </div>

      <PlatformList header="Sent with it" footer="Nothing goes to the employer until you send.">
        <PlatformListRow
          leading={
            <span className="d-accent inline-flex">
              <Glyph name="description" size={20} />
            </span>
          }
          title="Your CV"
          subtitle={`${profile.skills.length} skills, 2 roles`}
        />
        <PlatformListRow
          leading={
            <span className="d-accent inline-flex">
              <Glyph name="event_available" size={20} />
            </span>
          }
          title="Availability"
          subtitle={`${job.schedule}, can start now`}
          wrap
        />
      </PlatformList>

      <div className="flex flex-col gap-3">
        <PlatformButton size="lg" block disabled={!valid || busy !== null} onPress={submit}>
          {busy === 'sending' ? 'Sending…' : 'Send application'}
        </PlatformButton>
        <PlatformButton variant="plain" icon="arrow_back" onPress={onBack}>
          Back to the job
        </PlatformButton>
      </div>
    </div>
  );
}

// ── Sent ─────────────────────────────────────────────────────────────────────

function Sent({ job, onAlerts, onDone }: { job: Job; onAlerts: () => void; onDone: () => void }) {
  return (
    <div className="flex flex-col items-center gap-3 py-4 text-center" role="status">
      <span className="d-good d-pop inline-flex">
        <Glyph name="check_circle" size={56} />
      </span>
      <h3 className="dt-title">Good luck, {user.first}</h3>
      <p className="dt-callout d-fg2">
        <span className="dt-strong d-fg">{job.company}</span> has your application for {job.title}. Most employers reply
        within two days, and you will get an alert the moment they do.
      </p>
      <div className="mt-2 flex w-full flex-col gap-3">
        <PlatformButton size="lg" block onPress={onAlerts}>
          View in Alerts
        </PlatformButton>
        <PlatformButton size="lg" block variant="gray" onPress={onDone}>
          Keep browsing
        </PlatformButton>
      </div>
    </div>
  );
}

// ── The sheet ────────────────────────────────────────────────────────────────

const TITLES: Record<Pane, (job: Job) => string> = {
  detail: (job) => job.title,
  apply: () => 'Quick apply',
  sent: () => 'Application sent',
};

/** A job's detail, the form to apply for it, and the confirmation: one sheet, opened from any tab. */
export function JobSheet() {
  const { go, closeJob } = useNav();
  const { applications, profile, confirmSent } = useStride();
  const [jobId] = useDeviceParam<string>('job', JOB_PARAM, 'none');
  const [step, setStep] = useDeviceParam<Step>('step', STEPS, 'detail');
  const [draft, setDraft] = useState<Draft | null>(null);
  const [sent, setSent] = useState<string | null>(null);

  const current = jobs.find((job) => job.id === jobId);
  const open = current !== undefined;
  const isApplied = open && applications.some((a) => a.jobId === current.id);
  const pane: Pane = open && sent === current.id ? 'sent' : step === 'apply' && !isApplied ? 'apply' : 'detail';

  // Keep the last job and pane while the sheet slides away, so its title and
  // content do not change mid-animation.
  const last = useRef<{ job: Job; pane: Pane }>({ job: jobs[0], pane: 'detail' });
  if (current) last.current = { job: current, pane };
  const { job, pane: shown } = last.current;

  // However the sheet came to close, the next one starts from the job.
  useEffect(() => {
    if (!open) setSent(null);
  }, [open]);

  const form: Draft =
    draft && draft.jobId === job.id
      ? draft
      : { jobId: job.id, name: user.name, phone: user.phone, note: draftNote(job, profile), touched: {}, tailored: false };

  const close = () => {
    closeJob();
    // The confirmation follows the visitor back to the list, with a way out.
    if (sent) confirmSent(job);
  };

  return (
    <PlatformSheet open={open} onClose={close} title={TITLES[shown](job)}>
      {shown === 'sent' && (
        <Sent
          job={job}
          onDone={close}
          onAlerts={() => {
            close();
            go('notifications');
          }}
        />
      )}
      {shown === 'apply' && (
        <ApplyForm
          job={job}
          draft={form}
          onChange={(patch) => setDraft({ ...form, ...patch })}
          onBack={() => setStep('detail')}
          onSent={() => {
            setSent(job.id);
            setDraft(null);
          }}
        />
      )}
      {shown === 'detail' && <Detail job={job} onApply={() => setStep('apply')} />}
    </PlatformSheet>
  );
}
