'use client';

import { BrandedLoadingRegion } from '@/components/ui/BrandLoader';
import React, { useEffect, useRef, useState } from 'react';
import {
  DeviceSkeleton,
  Glyph,
  PlatformButton,
  PlatformChip,
  PlatformList,
  PlatformListRow,
  PlatformSegmented,
  PlatformSheet,
  useDeviceParam,
  useStagedLoad,
} from '../../kit';
import { COACH_NAME } from '../app';
import {
  ALL_SKILLS,
  DAYS,
  DAY_PARTS,
  INTERVIEW_JOB,
  SHEET_KEYS,
  achievements,
  experience,
  insights,
  interviewSlots,
  jobById,
  polishedBio,
  type Availability,
  type DayKey,
  type DayPart,
  type InsightPeriod,
  type SheetKey,
} from '../data';
import { profileStrength } from '../scoring';
import { BarChart, ButtonRow, Group, NoteField, Ring, describeAvailability } from './parts';
import { useNav, useStride } from './store';

const SHEET_PARAM = ['none', ...SHEET_KEYS] as const;

const TITLES: Record<SheetKey, string> = {
  cv: 'Update CV',
  availability: 'Availability',
  insights: 'Your insights',
  interview: 'Interview time',
};

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ── CV ───────────────────────────────────────────────────────────────────────

const BIO_MIN = 30;

/**
 * Edits are a draft until saved. The ring at the top follows the draft, so
 * the visitor sees what a change is worth before committing to it.
 */
function CvEditor({ onDone }: { onDone: () => void }) {
  const { profile, saveProfile } = useStride();
  const [bio, setBio] = useState(profile.bio);
  const [polished, setPolished] = useState(profile.bioPolished);
  const [skills, setSkills] = useState(profile.skills);
  const [touched, setTouched] = useState(false);
  const [proposal, setProposal] = useState<'idle' | 'working' | 'ready'>('idle');
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    []
  );

  const draft = { ...profile, bio, bioPolished: polished, skills };
  const strength = profileStrength(draft);
  const gain = strength.total - profileStrength(profile).total;
  const bioError = bio.trim().length < BIO_MIN ? `Write at least a sentence about yourself (${BIO_MIN} characters).` : undefined;
  const dirty = bio !== profile.bio || polished !== profile.bioPolished || skills.join('|') !== profile.skills.join('|');

  const polish = () => {
    setProposal('working');
    timer.current = setTimeout(() => setProposal('ready'), calm() ? 0 : 1200);
  };

  const toggle = (skill: string) =>
    // Kept in the catalogue's order, whatever order they were picked in.
    setSkills(ALL_SKILLS.filter((s) => (s === skill ? !skills.includes(s) : skills.includes(s))));

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-4">
        <Ring value={strength.total} size={64} label={`Profile strength ${strength.total}%, ${strength.label.toLowerCase()}`}>
          <span className="dt-headline dt-num">{strength.total}</span>
        </Ring>
        <div className="min-w-0 flex-1" aria-live="polite">
          <p className="dt-headline">Profile strength: {strength.label.toLowerCase()}</p>
          <p className="dt-callout d-fg2">
            {gain !== 0
              ? `${gain > 0 ? '+' : '−'}${Math.abs(gain)} with these changes.`
              : strength.next.length > 0
                ? `${strength.next[0].label} for +${strength.next[0].points}.`
                : 'Nothing left to add.'}
          </p>
        </div>
      </div>

      <div className="flex flex-col items-start gap-1">
        <div className="w-full">
          <NoteField
            label="About you"
            value={bio}
            onChange={(value) => {
              setBio(value);
              setTouched(true);
            }}
            error={touched ? bioError : undefined}
            hint={polished ? `Polished by ${COACH_NAME}. Yours to edit.` : 'Two or three lines an employer reads first.'}
          />
        </div>
        {!polished && proposal !== 'ready' && (
          <PlatformButton variant="plain" icon="auto_awesome" disabled={proposal === 'working'} onPress={polish}>
            {proposal === 'working' ? 'Polishing…' : `Polish with ${COACH_NAME}`}
          </PlatformButton>
        )}
      </div>

      {proposal === 'ready' && (
        <section className="d-card flex flex-col gap-3 p-4" role="status">
          <div className="flex flex-wrap items-center gap-2">
            <span className="d-accent inline-flex">
              <Glyph name="auto_awesome" size={16} />
            </span>
            <h3 className="dt-footnote dt-strong d-accent">{COACH_NAME} suggests</h3>
            <span className="d-badge d-good dt-caption dt-num ms-auto">+23 strength</span>
          </div>
          <p className="dt-callout">{polishedBio}</p>
          <p className="dt-footnote d-fg2">Rewritten around the words hospitality employers search for.</p>
          <ButtonRow>
            <PlatformButton variant="gray" onPress={() => setProposal('idle')}>
              Keep mine
            </PlatformButton>
            <PlatformButton
              onPress={() => {
                setBio(polishedBio);
                setPolished(true);
                setProposal('idle');
              }}
            >
              Use this
            </PlatformButton>
          </ButtonRow>
        </section>
      )}

      <Group label="Skills">
        <div className="flex flex-wrap gap-x-2 gap-y-3">
          {ALL_SKILLS.map((skill) => (
            <PlatformChip key={skill} selected={skills.includes(skill)} onPress={() => toggle(skill)}>
              {skill}
            </PlatformChip>
          ))}
        </div>
        <p className="dk-list-footer dt-footnote">
          {skills.length} selected. Five earn full marks, and each one you add is checked against every job.
        </p>
      </Group>

      <PlatformList header="Experience">
        {experience.map((item) => (
          <PlatformListRow key={item.role} title={item.role} subtitle={`${item.place} · ${item.duration}`} wrap />
        ))}
      </PlatformList>

      <PlatformButton
        size="lg"
        block
        disabled={!dirty || bioError !== undefined}
        onPress={() => {
          saveProfile(draft, `CV saved. Profile strength ${strength.total}%`);
          onDone();
        }}
      >
        Save CV
      </PlatformButton>
    </div>
  );
}

// ── Availability ─────────────────────────────────────────────────────────────

function AvailabilityEditor({ onDone }: { onDone: () => void }) {
  const { profile, saveProfile } = useStride();
  const [hours, setHours] = useState<Availability>(profile.availability);

  const toggle = (day: DayKey, part: DayPart) =>
    setHours({
      ...hours,
      [day]: DAY_PARTS.map((p) => p.key).filter((key) => (key === part ? !hours[day].includes(key) : hours[day].includes(key))),
    });

  const dirty = DAYS.some((day) => hours[day.key].join('|') !== profile.availability[day.key].join('|'));

  return (
    <div className="flex flex-col gap-5">
      <p className="dt-callout d-fg2">Tap the parts of the week you can work. Every job is scored against these hours.</p>

      {/* A grid of toggles: the column headings are for the eye, and each
          button carries its own day and part for a screen reader. */}
      <div className="grid grid-cols-[auto_1fr_1fr_1fr] items-center gap-x-2 gap-y-2">
        <span aria-hidden="true" />
        {DAY_PARTS.map((part) => (
          <span key={part.key} className="dt-caption d-fg2 text-center" aria-hidden="true">
            {part.label}
          </span>
        ))}
        {DAYS.map((day) => (
          <React.Fragment key={day.key}>
            <span className="dt-callout dt-strong pe-2" aria-hidden="true">
              {day.key}
            </span>
            {DAY_PARTS.map((part) => {
              const free = hours[day.key].includes(part.key);
              return (
                <button
                  key={part.key}
                  type="button"
                  aria-pressed={free}
                  aria-label={`${day.name} ${part.label.toLowerCase()}`}
                  className="d-tile d-press flex h-12 items-center justify-center"
                  style={
                    free
                      ? { background: 'var(--d-accent-fill)', color: 'var(--d-on-accent)' }
                      : { background: 'var(--d-fill)', color: 'var(--d-fg-2)' }
                  }
                  onClick={() => toggle(day.key, part.key)}
                >
                  <Glyph name={free ? 'check' : 'horizontal_rule'} size={16} />
                </button>
              );
            })}
          </React.Fragment>
        ))}
      </div>

      <p className="dt-footnote d-fg2" aria-live="polite">
        {describeAvailability(hours)}
      </p>

      <PlatformButton
        size="lg"
        block
        disabled={!dirty}
        onPress={() => {
          saveProfile({ ...profile, availability: hours }, 'Availability saved');
          onDone();
        }}
      >
        Save availability
      </PlatformButton>
    </div>
  );
}

// ── Insights ─────────────────────────────────────────────────────────────────

const PERIOD_OPTIONS: { value: InsightPeriod; label: string }[] = [
  { value: 'week', label: '7 days' },
  { value: 'month', label: '30 days' },
];

function Insights() {
  const { applications, matches } = useStride();
  const [period, setPeriod] = useState<InsightPeriod>('week');
  // Changing the period would fetch; the wait is staged.
  const loading = useStagedLoad(period);
  const data = insights[period];

  const scores = Object.values(matches).map((match) => match.total);
  const average = Math.round(scores.reduce((sum, value) => sum + value, 0) / scores.length);
  const stats = [
    { icon: 'visibility', label: 'Profile views', value: data.views.value, change: data.views.change },
    { icon: 'send', label: 'Applications', value: String(applications.length), change: 'Active' },
    { icon: 'record_voice_over', label: 'Interviews', value: data.interviews.value, change: data.interviews.change },
    { icon: 'target', label: 'Average match', value: `${average}%`, change: 'Live' },
  ];

  return (
    <div className="flex flex-col gap-4">
      <PlatformSegmented options={PERIOD_OPTIONS} value={period} onChange={setPeriod} label="Period" />

      <div className="flex flex-col gap-4" aria-busy={loading}>
        <div className="grid grid-cols-2 gap-3">
          {stats.map((stat) =>
            loading ? (
              <div key={stat.label} className="d-card flex flex-col gap-2 p-3" aria-hidden="true">
                <DeviceSkeleton width={56} height={20} radius={999} className="self-end" />
                <DeviceSkeleton width="50%" height={30} />
                <DeviceSkeleton width="80%" height={14} />
              </div>
            ) : (
              <div key={stat.label} className="d-card flex flex-col gap-1 p-3">
                <span className="flex items-center justify-between gap-2">
                  <span className="d-accent inline-flex">
                    <Glyph name={stat.icon} size={18} />
                  </span>
                  <span className="d-badge d-good dt-caption dt-num">{stat.change}</span>
                </span>
                <span className="dt-metric">{stat.value}</span>
                <span className="dt-footnote d-fg2">{stat.label}</span>
              </div>
            )
          )}
        </div>

        <div className="d-card flex flex-col gap-3 p-4">
          <div className="flex flex-wrap items-baseline justify-between gap-x-3">
            <h3 className="dt-headline">{data.chartTitle}</h3>
            <span className="dt-footnote d-fg2">{data.caption}</span>
          </div>
          {loading ? (
            <BrandedLoadingRegion label="Loading insights">
              <DeviceSkeleton height={120} radius={12} />
            </BrandedLoadingRegion>
          ) : (
            <BarChart
              bars={data.bars}
              label={`${data.chartTitle}, as a share of the busiest: ${data.bars.map((bar) => `${bar.name} ${bar.value}`).join(', ')}.`}
            />
          )}
        </div>
      </div>

      <section>
        <h3 className="dk-list-header dt-section">Achievements</h3>
        <ul className="grid grid-cols-3 gap-3">
          {achievements.map((badge) => (
            <li key={badge.label} className="d-card flex flex-col items-center gap-1 px-2 py-3 text-center">
              <span className={`${badge.earned ? 'd-accent' : 'd-fg2'} inline-flex`}>
                <Glyph name={badge.earned ? badge.icon : 'lock'} size={22} />
              </span>
              <span className="dt-caption dt-strong">{badge.label}</span>
              <span className="dt-caption d-fg2">{badge.earned ? 'Earned' : 'Locked'}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

// ── Interview ────────────────────────────────────────────────────────────────

function InterviewPicker({ onDone }: { onDone: () => void }) {
  const { profile, interview, bookInterview } = useStride();
  const [slotId, setSlotId] = useState<string | null>(interview?.id ?? null);
  const job = jobById(INTERVIEW_JOB);
  const slot = interviewSlots.find((s) => s.id === slotId);
  const fits = slot ? profile.availability[slot.day].includes(slot.part) : false;

  return (
    <div className="flex flex-col gap-5">
      <p className="dt-callout d-fg2">
        <span className="dt-strong d-fg">{job?.company}</span> offered three times for your {job?.title} interview. It takes
        about 20 minutes, in person, with the shift lead.
      </p>

      <Group label="Offered times">
        <div className="flex flex-wrap gap-x-2 gap-y-3">
          {interviewSlots.map((option) => (
            <PlatformChip key={option.id} selected={slotId === option.id} onPress={() => setSlotId(option.id)}>
              <span className="dt-num">{option.label}</span>
            </PlatformChip>
          ))}
        </div>
        <p className="dk-list-footer dt-footnote" aria-live="polite">
          {!slot
            ? 'Choose one to continue.'
            : fits
              ? `${slot.label} is inside the hours you have set.`
              : `${slot.label} is outside the hours you have set. You can still take it.`}
        </p>
      </Group>

      <PlatformButton
        size="lg"
        block
        disabled={!slot || slot.id === interview?.id}
        onPress={() => {
          if (!slot) return;
          bookInterview(slot);
          onDone();
        }}
      >
        {slot ? `Confirm ${slot.label}` : 'Confirm time'}
      </PlatformButton>
    </div>
  );
}

// ── The sheet ────────────────────────────────────────────────────────────────

/** The CV, the availability, the insights and the interview picker: one sheet, opened from any tab. */
export function ToolSheets() {
  const { closeSheet } = useNav();
  const [sheet] = useDeviceParam<(typeof SHEET_PARAM)[number]>('sheet', SHEET_PARAM, 'none');

  // Keep the last sheet while it slides away, so its title and content do
  // not vanish mid-animation.
  const last = useRef<SheetKey>('cv');
  if (sheet !== 'none') last.current = sheet;
  const shown = last.current;

  return (
    <PlatformSheet open={sheet !== 'none'} onClose={closeSheet} title={TITLES[shown]}>
      {shown === 'cv' && <CvEditor onDone={closeSheet} />}
      {shown === 'availability' && <AvailabilityEditor onDone={closeSheet} />}
      {shown === 'insights' && <Insights />}
      {shown === 'interview' && <InterviewPicker onDone={closeSheet} />}
    </PlatformSheet>
  );
}
