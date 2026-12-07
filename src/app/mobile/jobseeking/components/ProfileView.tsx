'use client';

import React from 'react';
import {
  DeviceDisplaySettings,
  DeviceScreen,
  Glyph,
  PlatformButton,
  PlatformList,
  PlatformListRow,
  PlatformSwitch,
  replayTour,
} from '../../kit';
import { APP_NAME, COACH_NAME, user } from '../app';
import { experience, insights } from '../data';
import { profileStrength } from '../scoring';
import { Avatar, Ring, SectionHeader, StatTile, WeekStrip, describeAvailability } from './parts';
import { useNav, useStride, type Prefs } from './store';

const SWITCHES: { key: keyof Prefs; title: string; subtitle: string }[] = [
  { key: 'matchAlerts', title: 'New match alerts', subtitle: 'When a job scores 85% or more' },
  { key: 'weeklyDigest', title: 'Weekly summary', subtitle: 'Views, replies and your average match' },
  { key: 'visible', title: 'Visible to employers', subtitle: 'Let local employers find your profile' },
];

export function ProfileView() {
  const { openSheet, showJobs } = useNav();
  const { profile, matches, saved, applications, prefs, setPref } = useStride();
  const strength = profileStrength(profile);
  const scores = Object.values(matches).map((match) => match.total);
  const average = Math.round(scores.reduce((sum, value) => sum + value, 0) / scores.length);

  return (
    <DeviceScreen>
      <div className="d-rise flex flex-col gap-6">
        {/* The portrait sits inside the ring: the profile and how strong it is, as one thing. */}
        <div className="flex flex-col items-center gap-1 py-2 text-center">
          <Ring value={strength.total} size={104} label={`Profile strength ${strength.total}%, ${strength.label.toLowerCase()}`}>
            <Avatar name={user.name} size={80} />
          </Ring>
          <h2 className="dt-title mt-2">{user.name}</h2>
          <p className="dt-callout d-accent">{user.role}</p>
          <p className="dt-footnote d-fg2 dt-num">
            Profile strength {strength.total}% · {strength.label}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <StatTile value={saved.length} label="Jobs saved" onPress={() => showJobs('saved')} />
          <StatTile value={applications.length} label="Applications" onPress={() => showJobs('applied')} />
          <StatTile value={`${average}%`} label="Average match" onPress={() => openSheet('insights')} />
        </div>

        {strength.next.length > 0 && (
          <section className="d-card flex flex-col gap-3 p-4">
            <div className="flex items-center gap-2">
              <span className="d-accent inline-flex">
                <Glyph name="auto_awesome" size={18} />
              </span>
              <h2 className="dt-headline">Raise your strength</h2>
            </div>
            <ul className="flex flex-col gap-2">
              {strength.next.map((step) => (
                <li key={step.label} className="flex items-baseline justify-between gap-3">
                  <span className="dt-callout">{step.label}</span>
                  <span className="d-badge d-good dt-caption dt-num">+{step.points}</span>
                </li>
              ))}
            </ul>
            <PlatformButton variant="tinted" block onPress={() => openSheet('cv')}>
              Update CV
            </PlatformButton>
          </section>
        )}

        <section className="flex flex-col gap-2">
          <SectionHeader title="CV" action="Edit CV" onAction={() => openSheet('cv')} />
          <div className="d-card flex flex-col gap-3 p-4">
            <p className="dt-callout">{profile.bio}</p>
            {profile.bioPolished && (
              <p className="dt-footnote d-accent flex items-center gap-1.5">
                <Glyph name="auto_awesome" size={13} />
                Polished by {COACH_NAME}
              </p>
            )}
            <ul className="flex flex-wrap gap-2" aria-label="Skills">
              {profile.skills.length > 0 ? (
                profile.skills.map((skill) => (
                  <li key={skill} className="d-badge d-accent dt-caption">
                    {skill}
                  </li>
                ))
              ) : (
                <li className="dt-footnote d-fg2">No skills added yet.</li>
              )}
            </ul>
            <ul className="flex flex-col gap-1">
              {experience.map((item) => (
                <li key={item.role} className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <span className="dt-callout">
                    <span className="dt-strong">{item.role}</span>, {item.place}
                  </span>
                  <span className="dt-footnote d-fg2">{item.duration}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="flex flex-col gap-2">
          <SectionHeader title="Availability" action="Edit hours" onAction={() => openSheet('availability')} />
          <div className="d-card flex flex-col gap-3 p-4">
            <WeekStrip availability={profile.availability} />
            <p className="dt-callout d-fg2">{describeAvailability(profile.availability)}</p>
          </div>
        </section>

        <section className="flex flex-col gap-2">
          <SectionHeader title="Insights" action="Details" onAction={() => openSheet('insights')} />
          <div className="grid grid-cols-3 gap-3">
            <StatTile value={insights.week.views.value} label="Profile views" />
            <StatTile value={applications.length} label="Applications" />
            <StatTile value={insights.week.interviews.value} label="Interviews" />
          </div>
        </section>

        <section className="flex flex-col gap-5">
          <h2 className="dt-headline">Settings</h2>
          <PlatformList header="Alerts and privacy">
            {SWITCHES.map((item) => (
              <PlatformListRow
                key={item.key}
                title={item.title}
                subtitle={item.subtitle}
                wrap
                trailing={<PlatformSwitch checked={prefs[item.key]} onChange={(on) => setPref(item.key, on)} label={item.title} />}
              />
            ))}
          </PlatformList>

          <DeviceDisplaySettings />

          <PlatformList header="Help" footer={`${APP_NAME} 2.4 · Signed in as ${user.email}`}>
            <PlatformListRow
              leading={
                <span className="d-accent inline-flex">
                  <Glyph name="refresh" size={20} />
                </span>
              }
              title="Replay the tour"
              onPress={replayTour}
            />
          </PlatformList>
        </section>
      </div>
    </DeviceScreen>
  );
}
