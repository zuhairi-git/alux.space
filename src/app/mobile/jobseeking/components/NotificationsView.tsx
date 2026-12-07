'use client';

import React from 'react';
import { DeviceEmpty, DeviceScreen, Glyph, PlatformButton } from '../../kit';
import { COACH_NAME } from '../app';
import { jobById, type Notice, type NoticeKind } from '../data';
import { ButtonRow, IconTile, JobMeta, MatchRing, StatTile } from './parts';
import { useNav, useStride } from './store';

// Each kind of alert is named in words and marked with an icon; the tone is extra.
const KIND: Record<NoticeKind, { label: string; icon: string; tone: string }> = {
  interview: { label: 'Action needed', icon: 'event', tone: 'd-warn' },
  match: { label: 'New match', icon: 'auto_awesome', tone: 'd-accent' },
  insight: { label: 'Weekly insights', icon: 'insights', tone: 'd-fg2' },
  application: { label: 'Application sent', icon: 'send', tone: 'd-good' },
};

const BOOKED = { label: 'Interview booked', icon: 'event_available', tone: 'd-good' };

function NoticeCard({ notice }: { notice: Notice }) {
  const { openJob, openSheet } = useNav();
  const { matches, applications, interview, markRead, dismissNotice, askCoach } = useStride();
  // Once a time is booked, the invite no longer asks for anything.
  const kind = notice.kind === 'interview' && interview ? BOOKED : KIND[notice.kind];
  const job = jobById(notice.jobId);
  const average = Math.round(Object.values(matches).reduce((sum, match) => sum + match.total, 0) / Object.keys(matches).length);

  // Acting on an alert is what marks it read.
  const act = (run: () => void) => () => {
    markRead(notice.id);
    run();
  };

  const title =
    notice.kind === 'interview'
      ? interview
        ? `${interview.label} at ${job?.company}`
        : 'Interview invite'
      : notice.kind === 'insight'
        ? 'Your week in numbers'
        : (job?.title ?? '');

  return (
    <article className="d-card flex flex-col gap-3 p-4">
      <div className="flex items-center gap-2">
        <span className={`${kind.tone} dt-footnote dt-strong inline-flex min-w-0 items-center gap-1.5`}>
          <Glyph name={kind.icon} size={14} />
          {kind.label}
        </span>
        {notice.unread && (
          <span className="d-accent inline-flex items-center">
            <span className="d-live" aria-hidden="true" />
            <span className="d-sr">Unread</span>
          </span>
        )}
        <span className="dt-footnote d-fg2 ms-auto">{notice.time}</span>
        {/* 32 drawn, 48 to touch. */}
        <button
          type="button"
          className="d-fg2 d-press relative -me-1.5 inline-flex h-8 w-8 flex-none items-center justify-center rounded-full after:absolute after:-inset-2 after:content-['']"
          aria-label={`Dismiss: ${title}`}
          onClick={() => dismissNotice(notice.id)}
        >
          <Glyph name="close" size={14} />
        </button>
      </div>

      {notice.kind === 'interview' && job && (
        <>
          <div className="flex items-start gap-3">
            <IconTile icon={interview ? 'event_available' : 'celebration'} />
            <div className="min-w-0 flex-1">
              <h2 className="dt-headline">{title}</h2>
              <p className="dt-callout d-fg2">
                {interview ? (
                  <>
                    For the <span className="dt-strong d-fg">{job.title}</span> role. In person, about 20 minutes with the shift
                    lead.
                  </>
                ) : (
                  <>
                    <span className="dt-strong d-fg">{job.company}</span> wants to meet you about the {job.title} role.
                  </>
                )}
              </p>
            </div>
          </div>
          <ButtonRow>
            <PlatformButton
              variant="tinted"
              icon="auto_awesome"
              onPress={act(() => askCoach(`Prep me for my ${job.title} interview at ${job.company}`))}
            >
              Prep with {COACH_NAME}
            </PlatformButton>
            <PlatformButton variant={interview ? 'gray' : 'filled'} icon="event" onPress={act(() => openSheet('interview'))}>
              {interview ? 'Change time' : 'Pick a time'}
            </PlatformButton>
          </ButtonRow>
        </>
      )}

      {notice.kind === 'match' && job && (
        <>
          <div className="flex items-center gap-3">
            <IconTile icon={job.icon} />
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
              <h2 className="dt-headline">{title}</h2>
              <p className="dt-callout d-fg2">{job.company}</p>
              <JobMeta job={job} />
            </div>
            <MatchRing value={matches[job.id].total} />
          </div>
          <PlatformButton variant="tinted" icon="work" block onPress={act(() => openJob(job.id))}>
            View job
          </PlatformButton>
        </>
      )}

      {notice.kind === 'insight' && (
        <>
          <h2 className="dt-headline">{title}</h2>
          {/* On the card's own surface the tiles would vanish; they sit one level down. */}
          <div className="grid grid-cols-3 gap-2" style={{ '--d-surface': 'var(--d-fill)' } as React.CSSProperties}>
            <StatTile value="+28%" label="Profile views" />
            <StatTile value={applications.length} label="Applications" />
            <StatTile value={`${average}%`} label="Average match" />
          </div>
          <p className="dt-callout d-fg2">Keep your availability up to date to raise your match rate.</p>
          <ButtonRow>
            <PlatformButton variant="tinted" icon="event" onPress={act(() => openSheet('availability'))}>
              Availability
            </PlatformButton>
            <PlatformButton variant="tinted" icon="insights" onPress={act(() => openSheet('insights'))}>
              Insights
            </PlatformButton>
          </ButtonRow>
        </>
      )}

      {notice.kind === 'application' && job && (
        <>
          <div className="flex items-start gap-3">
            <IconTile icon={job.icon} />
            <div className="min-w-0 flex-1">
              <h2 className="dt-headline">{title}</h2>
              <p className="dt-callout d-fg2">
                <span className="dt-strong d-fg">{job.company}</span> has your application. Most employers reply within two days.
              </p>
            </div>
          </div>
          <PlatformButton variant="tinted" block onPress={act(() => openJob(job.id))}>
            View application
          </PlatformButton>
        </>
      )}
    </article>
  );
}

export function NotificationsView() {
  const { showJobs } = useNav();
  const { notices, clearNotices } = useStride();
  const unread = notices.filter((notice) => notice.unread).length;

  return (
    <DeviceScreen>
      {notices.length === 0 ? (
        <DeviceEmpty
          icon="notifications_off"
          title="You’re all caught up"
          body="New matches and replies from employers will appear here."
          action="Browse jobs"
          onAction={() => showJobs('matches')}
        />
      ) : (
        <div className="d-rise flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <p className="dt-callout d-fg2 dt-num">
              {notices.length} {notices.length === 1 ? 'alert' : 'alerts'}
              {unread > 0 && `, ${unread} unread`}
            </p>
            <PlatformButton variant="plain" onPress={clearNotices}>
              Clear all
            </PlatformButton>
          </div>
          {notices.map((notice) => (
            <NoticeCard key={notice.id} notice={notice} />
          ))}
        </div>
      )}
    </DeviceScreen>
  );
}
