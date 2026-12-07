'use client';

import React, { useRef, useState } from 'react';
import {
  Glyph,
  PlatformButton,
  PlatformChip,
  PlatformField,
  PlatformList,
  PlatformListRow,
  PlatformSegmented,
  PlatformSheet,
  useDevice,
} from '../../kit';
import type { QuickActionKey } from '../data';
import { Avatar, IconTile } from './parts';

const TITLES: Record<QuickActionKey, string> = {
  'new-doc': 'New document',
  'join-room': 'Join live session',
  schedule: 'Schedule meeting',
  analytics: 'Platform analytics',
};

/** What a sheet shows once its action has gone through. */
function Done({
  icon,
  title,
  children,
  action,
  onClose,
}: {
  icon: string;
  title: string;
  children: React.ReactNode;
  action: string;
  onClose: () => void;
}) {
  return (
    <div className="flex flex-col items-center gap-3 py-4 text-center" role="status">
      <span className="d-accent d-pop inline-flex">
        <Glyph name={icon} size={48} />
      </span>
      <h3 className="dt-title">{title}</h3>
      <p className="dt-callout d-fg2">{children}</p>
      <div className="mt-2 w-full">
        <PlatformButton size="lg" block onPress={onClose}>
          {action}
        </PlatformButton>
      </div>
    </div>
  );
}

function Group({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div role="group" aria-label={label} className="flex flex-col gap-2">
      <span className="dk-list-header dt-section" aria-hidden="true">
        {label}
      </span>
      {children}
    </div>
  );
}

const DOC_TYPES = ['Document', 'Meeting notes', 'Design brief', 'Sprint plan', 'Retrospective'];

function NewDoc({ onClose }: { onClose: () => void }) {
  const [title, setTitle] = useState('');
  const [type, setType] = useState(DOC_TYPES[0]);
  const [created, setCreated] = useState(false);

  if (created) {
    return (
      <Done icon="check_circle" title="Document created" action="Open document" onClose={onClose}>
        <span className="dt-strong d-fg">{title || 'Untitled document'}</span> has been added to Design System v3.
      </Done>
    );
  }
  return (
    <div className="flex flex-col gap-5">
      <PlatformField label="Document title" value={title} onChange={setTitle} placeholder="Untitled document" />
      <Group label="Type">
        <div className="flex flex-wrap gap-x-2 gap-y-3">
          {DOC_TYPES.map((option) => (
            <PlatformChip key={option} selected={type === option} onPress={() => setType(option)}>
              {option}
            </PlatformChip>
          ))}
        </div>
      </Group>
      <PlatformList header="Workspace">
        <PlatformListRow leading={<IconTile icon="palette" size={32} />} title="Design System v3" subtitle="8 members" />
      </PlatformList>
      <PlatformButton size="lg" block onPress={() => setCreated(true)}>
        Create document
      </PlatformButton>
    </div>
  );
}

const ROOMS = [
  { name: 'Design Review — DS v3', host: 'Sara K.', participants: 4, live: true },
  { name: 'Sprint Planning Q2', host: 'James L.', participants: 7, live: false },
  { name: 'UX Research Debrief', host: 'Mia R.', participants: 3, live: true },
];

// Room codes look like WF-2024-XK9.
const ROOM_CODE = /^[A-Z]{2}-\d{4}-[A-Z0-9]{3}$/i;

function JoinRoom({ onClose }: { onClose: () => void }) {
  const { toast } = useDevice();
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | undefined>();
  const [joined, setJoined] = useState<string | null>(null);
  const [muted, setMuted] = useState(false);

  const joinByCode = () => {
    if (!ROOM_CODE.test(code.trim())) {
      setError('That code is not in the right form. It looks like WF-2024-XK9.');
      return;
    }
    setJoined(`Room ${code.trim().toUpperCase()}`);
  };

  if (joined) {
    return (
      <div className="flex flex-col items-center gap-3 py-4 text-center" role="status">
        <span className="d-good d-pop inline-flex">
          <Glyph name="groups" size={48} />
        </span>
        <h3 className="dt-title">You’re live</h3>
        <p className="dt-callout d-fg2">
          You’ve joined <span className="dt-strong d-fg">{joined}</span>. Your microphone is {muted ? 'muted' : 'on'}.
        </p>
        <div className="mt-2 grid w-full grid-cols-2 gap-3">
          <PlatformButton size="lg" variant="gray" icon={muted ? 'mic_off' : 'microphone'} onPress={() => setMuted(!muted)}>
            {muted ? 'Unmute' : 'Mute'}
          </PlatformButton>
          <PlatformButton
            size="lg"
            onPress={() => {
              toast(`Joined ${joined}`, { tone: 'success' });
              onClose();
            }}
          >
            Enter room
          </PlatformButton>
        </div>
      </div>
    );
  }
  return (
    <div className="flex flex-col gap-5">
      <PlatformList header="Active rooms">
        {ROOMS.map((room) => (
          <PlatformListRow
            key={room.name}
            leading={<IconTile icon={room.live ? 'videocam' : 'schedule'} size={36} />}
            title={room.name}
            subtitle={`${room.host} · ${room.participants} participants`}
            trailing={
              <span className={`d-badge dt-caption ${room.live ? 'd-good' : 'd-warn'}`}>{room.live ? 'Live' : 'Soon'}</span>
            }
            chevron={false}
            onPress={() => setJoined(room.name)}
          />
        ))}
      </PlatformList>
      <PlatformField
        label="Room code"
        value={code}
        onChange={(next) => {
          setCode(next);
          if (error) setError(undefined);
        }}
        placeholder="e.g. WF-2024-XK9"
        error={error}
        hint="Or join with a code someone sent you."
        trailing={
          code.trim() ? (
            <PlatformButton variant="tinted" onPress={joinByCode}>
              Join
            </PlatformButton>
          ) : undefined
        }
      />
    </div>
  );
}

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'] as const;
const DAY_OPTIONS = DAYS.map((day) => ({ value: day, label: day }));
const TIMES = ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00'];
const INVITEES = ['Sara K.', 'James L.', 'Mia C.'];

function Schedule({ onClose }: { onClose: () => void }) {
  const [title, setTitle] = useState('');
  const [day, setDay] = useState<(typeof DAYS)[number]>('Wed');
  const [time, setTime] = useState('10:00');
  const [scheduled, setScheduled] = useState(false);

  if (scheduled) {
    return (
      <Done icon="event_available" title="Meeting scheduled" action="View calendar" onClose={onClose}>
        <span className="dt-strong d-fg">{title || 'Team meeting'}</span> on {day} at {time}. Invites sent to your team.
      </Done>
    );
  }
  return (
    <div className="flex flex-col gap-5">
      <PlatformField label="Meeting title" value={title} onChange={setTitle} placeholder="e.g. Sprint review" />
      <Group label="Day">
        <PlatformSegmented options={DAY_OPTIONS} value={day} onChange={setDay} label="Day" />
      </Group>
      <Group label="Time">
        <div className="flex flex-wrap gap-x-2 gap-y-3">
          {TIMES.map((option) => (
            <PlatformChip key={option} selected={time === option} onPress={() => setTime(option)}>
              <span className="dt-num">{option}</span>
            </PlatformChip>
          ))}
        </div>
      </Group>
      <Group label="Invite">
        <div className="flex items-center gap-3">
          <span className="flex -space-x-2 rtl:space-x-reverse">
            {INVITEES.map((name) => (
              <Avatar key={name} name={name} />
            ))}
          </span>
          <span className="dt-callout d-fg2">Sara, James, Mia and 3 more</span>
        </div>
      </Group>
      <PlatformButton size="lg" block onPress={() => setScheduled(true)}>
        Schedule meeting
      </PlatformButton>
    </div>
  );
}

const STATS = [
  { label: 'Active workspaces', value: '12', change: '+2' },
  { label: 'Docs created', value: '48', change: '+14' },
  { label: 'Copilot queries', value: '183', change: '+31%' },
  { label: 'Team velocity', value: '87%', change: '+5%' },
];
const WEEK = [
  { day: 'M', name: 'Monday', value: 40 },
  { day: 'T', name: 'Tuesday', value: 65 },
  { day: 'W', name: 'Wednesday', value: 52 },
  { day: 'T', name: 'Thursday', value: 78 },
  { day: 'F', name: 'Friday', value: 91 },
  { day: 'S', name: 'Saturday', value: 83 },
  { day: 'S', name: 'Sunday', value: 95 },
];

function Analytics() {
  return (
    <div className="flex flex-col gap-4">
      <p className="dt-footnote d-fg2">This week · Updated just now</p>
      <div className="grid grid-cols-2 gap-3">
        {STATS.map((stat) => (
          <div key={stat.label} className="d-card flex flex-col gap-1 p-3">
            <span className="d-badge d-good dt-caption dt-num self-end">{stat.change}</span>
            <span className="dt-metric">{stat.value}</span>
            <span className="dt-footnote d-fg2">{stat.label}</span>
          </div>
        ))}
      </div>
      <div className="d-card flex flex-col gap-3 p-4">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="dt-headline">Weekly activity</h3>
          <span className="dt-footnote d-fg2">Engagement score</span>
        </div>
        <div
          className="flex h-20 items-end gap-2"
          role="img"
          aria-label={`Engagement score by day: ${WEEK.map((d) => `${d.name} ${d.value}`).join(', ')}.`}
        >
          {WEEK.map((d, i) => (
            <span
              key={d.name}
              className="flex-1 rounded-t-md"
              style={{
                blockSize: `${d.value}%`,
                background: i === WEEK.length - 1 ? 'var(--d-accent-fill)' : 'var(--d-accent-tint)',
              }}
            />
          ))}
        </div>
        <div className="flex gap-2" aria-hidden="true">
          {WEEK.map((d) => (
            <span key={d.name} className="dt-caption d-fg2 flex-1 text-center">
              {d.day}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/** The sheet behind each of Home's four quick actions. */
export function QuickActionSheet({ action, onClose }: { action: QuickActionKey | null; onClose: () => void }) {
  // Keep the last action while the sheet slides away, so its title and
  // content do not vanish mid-animation.
  const last = useRef<QuickActionKey>('new-doc');
  if (action) last.current = action;
  const shown = action ?? last.current;

  return (
    <PlatformSheet open={action !== null} onClose={onClose} title={TITLES[shown]}>
      {shown === 'new-doc' && <NewDoc onClose={onClose} />}
      {shown === 'join-room' && <JoinRoom onClose={onClose} />}
      {shown === 'schedule' && <Schedule onClose={onClose} />}
      {shown === 'analytics' && <Analytics />}
    </PlatformSheet>
  );
}
