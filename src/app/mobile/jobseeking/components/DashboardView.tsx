'use client';

import React from 'react';
import { DeviceEmpty, DeviceScreen, Glyph, PlatformButton, PlatformList, PlatformListRow } from '../../kit';
import { COACH_NAME, user } from '../app';
import { INTERVIEW_JOB, jobById, jobs, quickActions, type Job } from '../data';
import { profileStrength } from '../scoring';
import { ButtonRow, IconTile, JobMeta, MatchRing, Ring, SectionHeader, StatusBadge } from './parts';
import { useNav, useStride } from './store';

/** The Coach's summary of the day, written from what the app actually holds. */
function Briefing({ fits, top }: { fits: number; top?: { job: Job; total: number } }) {
  const { showJobs } = useNav();
  const { askCoach, profile } = useStride();
  const strength = profileStrength(profile).total;

  return (
    <article className="d-card flex flex-col items-start gap-2 p-4">
      <div className="flex w-full items-center gap-2">
        <span className="d-accent inline-flex">
          <Glyph name="auto_awesome" size={18} />
        </span>
        <p className="dt-footnote dt-strong d-accent">{COACH_NAME} briefing</p>
        <span className="dt-caption d-fg2 ms-auto">Just now</span>
      </div>
      <h2 className="dt-title">
        Hi {user.first}. {fits} local {fits === 1 ? 'job fits' : 'jobs fit'} your week.
      </h2>
      <p className="dt-callout d-fg2">
        {top && (
          <>
            <span className="dt-strong d-fg">{top.job.company}</span> is your strongest match at{' '}
            <span className="dt-strong d-fg dt-num">{top.total}%</span>.{' '}
          </>
        )}
        {profile.bioPolished
          ? `Your profile is at ${strength}%, and employers are noticing.`
          : `Polishing your bio would lift your profile from ${strength}% to ${Math.min(100, strength + 23)}%.`}
      </p>
      <div className="flex flex-wrap gap-x-4">
        <PlatformButton variant="plain" icon="work" onPress={() => showJobs('matches')}>
          View jobs
        </PlatformButton>
        <PlatformButton variant="plain" icon="auto_awesome" onPress={() => askCoach('What jobs match my profile?')}>
          Ask {COACH_NAME}
        </PlatformButton>
      </div>
    </article>
  );
}

/** The one thing waiting on the user: an employer who wants to meet. */
function NextStep() {
  const { openSheet } = useNav();
  const { applications, interview, askCoach } = useStride();
  const job = jobById(INTERVIEW_JOB);
  const invited = applications.some((a) => a.jobId === INTERVIEW_JOB && a.status === 'Interview');
  if (!job || !invited) return null;

  return (
    <button
      type="button"
      className="d-tint d-press flex w-full items-center gap-3 p-4 text-start"
      style={{ borderRadius: 'var(--d-r-card)' }}
      onClick={() => (interview ? askCoach(`Prep me for my ${job.title} interview at ${job.company}`) : openSheet('interview'))}
    >
      <Glyph name={interview ? 'event_available' : 'event'} size={24} />
      <span className="min-w-0 flex-1">
        <span className="dt-headline block">{interview ? `Interview booked for ${interview.label}` : `${job.company} invited you to interview`}</span>
        <span className="dt-callout block">{interview ? `Practise with ${COACH_NAME} before you go` : 'Pick a time that suits you'}</span>
      </span>
      <Glyph name="chevron_right" size={14} />
    </button>
  );
}

/** The best open job, with the ring large and the two strongest reasons spelled out. */
function TopMatch({ job }: { job: Job }) {
  const { openJob } = useNav();
  const { matches } = useStride();
  const match = matches[job.id];
  const reasons = [...match.factors].sort((a, b) => b.score - a.score).slice(0, 2);

  return (
    <article className="d-card flex flex-col gap-4 p-4">
      <div className="flex items-center gap-4">
        <MatchRing value={match.total} size={72} />
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <h3 className="dt-headline">{job.title}</h3>
          <p className="dt-callout d-fg2">{job.company}</p>
          <JobMeta job={job} />
        </div>
      </div>
      <ul className="flex flex-col gap-2">
        {reasons.map((reason) => (
          <li key={reason.key} className="flex items-start gap-2">
            <span className="d-good mt-0.5 inline-flex">
              <Glyph name="check_circle" size={16} />
            </span>
            <span className="dt-callout">
              <span className="dt-strong">{reason.label}.</span> {reason.note}
            </span>
          </li>
        ))}
      </ul>
      <ButtonRow>
        <PlatformButton variant="tinted" onPress={() => openJob(job.id)}>
          See why
        </PlatformButton>
        <PlatformButton icon="bolt" onPress={() => openJob(job.id, 'apply')}>
          Quick apply
        </PlatformButton>
      </ButtonRow>
    </article>
  );
}

export function DashboardView() {
  const { openJob, openSheet, showJobs } = useNav();
  const { applications, matches, profile } = useStride();

  const applied = new Set(applications.map((a) => a.jobId));
  const open = jobs.filter((job) => !applied.has(job.id)).sort((a, b) => matches[b.id].total - matches[a.id].total);
  const top = open[0];
  const fits = open.filter((job) => matches[job.id].factors.find((f) => f.key === 'shifts')?.score === 100).length;
  const strength = profileStrength(profile);

  return (
    <DeviceScreen>
      <div className="d-rise flex flex-col gap-5">
        <Briefing fits={fits} top={top && { job: top, total: matches[top.id].total }} />
        <NextStep />

        {top && (
          <section className="flex flex-col gap-2">
            <SectionHeader title="Top match" action="All jobs" onAction={() => showJobs('matches')} />
            <TopMatch job={top} />
          </section>
        )}

        <section className="flex flex-col gap-2">
          <SectionHeader title="Applications" action={applications.length > 0 ? 'See all' : undefined} onAction={() => showJobs('applied')} />
          {applications.length > 0 ? (
            <PlatformList>
              {applications.slice(0, 4).map((application) => {
                const job = jobById(application.jobId);
                if (!job) return null;
                return (
                  <PlatformListRow
                    key={job.id}
                    leading={<IconTile icon={job.icon} />}
                    title={job.title}
                    subtitle={`${job.company} · ${application.when} · ${matches[job.id].total}% match`}
                    trailing={<StatusBadge status={application.status} />}
                    chevron={false}
                    wrap
                    onPress={() => openJob(job.id)}
                  />
                );
              })}
            </PlatformList>
          ) : (
            <div className="d-card">
              <DeviceEmpty
                icon="send"
                title="No applications yet"
                body="Jobs you apply for appear here with their status."
                action="Browse jobs"
                onAction={() => showJobs('matches')}
              />
            </div>
          )}
        </section>

        <section className="flex flex-col gap-3">
          <SectionHeader title="Your profile" />
          <article className="d-card flex items-center gap-4 p-4">
            <Ring value={strength.total} size={64} label={`Profile strength ${strength.total}%, ${strength.label.toLowerCase()}`}>
              <span className="dt-headline dt-num">{strength.total}</span>
            </Ring>
            <div className="flex min-w-0 flex-1 flex-col items-start gap-0.5">
              <h3 className="dt-headline">Profile strength: {strength.label.toLowerCase()}</h3>
              <p className="dt-callout d-fg2">
                {strength.next.length > 0
                  ? `${strength.next[0].label} for +${strength.next[0].points}. Stronger profiles get about three times the matches.`
                  : 'Nothing left to add. Employers see you at your best.'}
              </p>
              <PlatformButton variant="plain" icon="auto_awesome" onPress={() => openSheet('cv')}>
                Improve profile
              </PlatformButton>
            </div>
          </article>

          <div className="grid grid-cols-2 gap-3">
            {quickActions.map((action) => (
              <button
                key={action.key}
                type="button"
                className="d-card flex flex-col items-start gap-2 p-4 text-start"
                onClick={() => (action.key === 'jobs' ? showJobs('matches') : openSheet(action.key))}
              >
                <IconTile icon={action.icon} size={36} />
                <span>
                  <span className="dt-headline block">{action.label}</span>
                  <span className="dt-footnote d-fg2 block">{action.desc}</span>
                </span>
              </button>
            ))}
          </div>
        </section>
      </div>
    </DeviceScreen>
  );
}
