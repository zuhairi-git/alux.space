'use client';

import React, { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { useDevice, useDeviceParam, writeDeviceParams } from '../../kit';
import {
  INTERVIEW_JOB,
  TAB_KEYS,
  coachReplies,
  initialApplications,
  initialNotices,
  initialProfile,
  type Application,
  type CoachReply,
  type InterviewSlot,
  type Job,
  type JobView,
  type Notice,
  type Profile,
  type SheetKey,
  type TabKey,
} from '../data';
import { coachTopic, scoreAll, type Match } from '../scoring';

/**
 * What the visitor has done in this session: saved, applied, edited, booked.
 *
 * It sits above the tabs, because a tab is unmounted when the visitor leaves
 * it, and an application sent from Jobs has to turn up in Home and in Alerts.
 * Nothing is persisted: a reload starts the prototype again.
 */

export interface ChatMessage extends CoachReply {
  id: number;
  role: 'user' | 'assistant';
}

export interface Prefs {
  matchAlerts: boolean;
  weeklyDigest: boolean;
  visible: boolean;
}

interface StrideValue {
  profile: Profile;
  /** Every job's match against the current profile. */
  matches: Record<string, Match>;
  saveProfile: (next: Profile, message: string) => void;

  saved: string[];
  /** `quiet` where the control itself shows the change, as in the job sheet. */
  toggleSaved: (job: Job, quiet?: boolean) => void;

  applications: Application[];
  /** Records the application. The confirmation comes when the sheet closes. */
  sendApplication: (job: Job) => void;
  confirmSent: (job: Job) => void;
  withdraw: (job: Job) => void;

  notices: Notice[];
  markRead: (id: string) => void;
  dismissNotice: (id: string) => void;
  clearNotices: () => void;

  interview: InterviewSlot | null;
  bookInterview: (slot: InterviewSlot) => void;

  messages: ChatMessage[];
  /** The reply still being typed out. */
  awaiting: ChatMessage | null;
  /** False when the question could not be sent. */
  ask: (text: string) => boolean;
  /** Ask from anywhere in the app, and go to the conversation. */
  askCoach: (text: string) => void;
  finishReply: () => void;
  resetChat: () => void;

  prefs: Prefs;
  setPref: (key: keyof Prefs, value: boolean) => void;
}

const StrideContext = createContext<StrideValue | null>(null);

export function useStride(): StrideValue {
  const value = useContext(StrideContext);
  if (!value) throw new Error('useStride must be used inside <StrideProvider>');
  return value;
}

const UNDO = 'Undo';

export function StrideProvider({ children }: { children: React.ReactNode }) {
  const { toast } = useDevice();
  const [profile, setProfile] = useState(initialProfile);
  const [saved, setSaved] = useState<string[]>(['harbour']);
  const [applications, setApplications] = useState(initialApplications);
  const [notices, setNotices] = useState(initialNotices);
  const [interview, setInterview] = useState<InterviewSlot | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [awaiting, setAwaiting] = useState<ChatMessage | null>(null);
  const [prefs, setPrefs] = useState<Prefs>({ matchAlerts: true, weeklyDigest: true, visible: true });
  const nextId = useRef(1);

  const matches = useMemo(() => scoreAll(profile), [profile]);

  const saveProfile = useCallback(
    (next: Profile, message: string) => {
      setProfile(next);
      toast(message, { tone: 'success' });
    },
    [toast]
  );

  const toggleSaved = useCallback(
    (job: Job, quiet = false) => {
      const was = saved.includes(job.id);
      setSaved(was ? saved.filter((id) => id !== job.id) : [...saved, job.id]);
      if (quiet) return;
      toast(was ? 'Removed from saved jobs' : 'Saved to your jobs', {
        tone: was ? 'info' : 'success',
        action: { label: UNDO, onPress: () => setSaved(saved) },
      });
    },
    [saved, toast]
  );

  const sendApplication = useCallback((job: Job) => {
    setApplications((list) => [{ jobId: job.id, status: 'Applied', when: 'Just now' }, ...list.filter((a) => a.jobId !== job.id)]);
    setNotices((list) => [
      { id: `sent-${job.id}`, kind: 'application', time: 'Just now', unread: true, jobId: job.id },
      ...list.filter((notice) => notice.id !== `sent-${job.id}`),
    ]);
  }, []);

  const confirmSent = useCallback(
    (job: Job) => {
      toast(`Application sent to ${job.company}`, {
        tone: 'success',
        action: {
          label: UNDO,
          onPress: () => {
            setApplications((list) => list.filter((a) => a.jobId !== job.id));
            setNotices((list) => list.filter((notice) => notice.id !== `sent-${job.id}`));
          },
        },
      });
    },
    [toast]
  );

  const withdraw = useCallback(
    (job: Job) => {
      // Everything the application brought with it goes too, and comes back together.
      const before = { applications, notices, interview };
      setApplications(applications.filter((a) => a.jobId !== job.id));
      setNotices(notices.filter((notice) => notice.jobId !== job.id || notice.kind === 'match'));
      if (job.id === INTERVIEW_JOB) setInterview(null);
      toast('Application withdrawn', {
        action: {
          label: UNDO,
          onPress: () => {
            setApplications(before.applications);
            setNotices(before.notices);
            setInterview(before.interview);
          },
        },
      });
    },
    [applications, notices, interview, toast]
  );

  const markRead = useCallback((id: string) => {
    setNotices((list) => (list.some((n) => n.id === id && n.unread) ? list.map((n) => (n.id === id ? { ...n, unread: false } : n)) : list));
  }, []);

  const dismissNotice = useCallback(
    (id: string) => {
      setNotices(notices.filter((notice) => notice.id !== id));
      toast('Alert dismissed', { action: { label: UNDO, onPress: () => setNotices(notices) } });
    },
    [notices, toast]
  );

  const clearNotices = useCallback(() => {
    setNotices([]);
    toast('All alerts cleared', { action: { label: UNDO, onPress: () => setNotices(notices) } });
  }, [notices, toast]);

  const bookInterview = useCallback(
    (slot: InterviewSlot) => {
      const before = interview;
      setInterview(slot);
      markRead('invite');
      toast(`Interview booked for ${slot.label}`, {
        tone: 'success',
        action: { label: UNDO, onPress: () => setInterview(before) },
      });
    },
    [interview, markRead, toast]
  );

  const ask = useCallback(
    (text: string) => {
      const question = text.trim();
      if (!question || awaiting) return false;
      // The one request a prototype can really fail at: there is no network to ask over.
      if (!navigator.onLine) {
        toast('You’re offline. Coach will answer once you’re back.', { tone: 'error' });
        return false;
      }
      const reply = coachReplies[coachTopic(question)];
      const id = nextId.current;
      nextId.current += 2;
      setMessages((list) => [...list, { id, role: 'user', text: question }]);
      setAwaiting({ id: id + 1, role: 'assistant', ...reply });
      return true;
    },
    [awaiting, toast]
  );

  const askCoach = useCallback(
    (text: string) => {
      if (ask(text)) writeDeviceParams({ tab: 'copilot', job: null, step: null, sheet: null });
    },
    [ask]
  );

  const finishReply = useCallback(() => {
    if (!awaiting) return;
    setMessages((list) => (list.some((message) => message.id === awaiting.id) ? list : [...list, awaiting]));
    setAwaiting(null);
  }, [awaiting]);

  const resetChat = useCallback(() => {
    setMessages([]);
    setAwaiting(null);
  }, []);

  const setPref = useCallback((key: keyof Prefs, value: boolean) => setPrefs((current) => ({ ...current, [key]: value })), []);

  const value = useMemo<StrideValue>(
    () => ({
      profile,
      matches,
      saveProfile,
      saved,
      toggleSaved,
      applications,
      sendApplication,
      confirmSent,
      withdraw,
      notices,
      markRead,
      dismissNotice,
      clearNotices,
      interview,
      bookInterview,
      messages,
      awaiting,
      ask,
      askCoach,
      finishReply,
      resetChat,
      prefs,
      setPref,
    }),
    [
      profile,
      matches,
      saveProfile,
      saved,
      toggleSaved,
      applications,
      sendApplication,
      confirmSent,
      withdraw,
      notices,
      markRead,
      dismissNotice,
      clearNotices,
      interview,
      bookInterview,
      messages,
      awaiting,
      ask,
      askCoach,
      finishReply,
      resetChat,
      prefs,
      setPref,
    ]
  );

  return <StrideContext.Provider value={value}>{children}</StrideContext.Provider>;
}

// ── Where things are ─────────────────────────────────────────────────────────

// The control that opened the sheet, so focus can go back to it when the sheet
// closes. The kit's sheet means to do this itself, but it notes the focused
// element only after its panel has taken focus, so it hands focus back to the
// closing panel. Remembered here, at the press, until the kit is corrected.
let opener: HTMLElement | null = null;

function rememberOpener() {
  const params = new URLSearchParams(window.location.search);
  // One sheet replacing another keeps the control behind them both.
  if (params.has('job') || params.has('sheet')) return;
  const active = document.activeElement;
  opener = active instanceof HTMLElement && active !== document.body ? active : null;
}

function restoreOpener() {
  const target = opener;
  opener = null;
  if (!target) return;
  // The kit's own hand-back lands on the closing panel a frame or two later,
  // at a moment that varies. So focus is put back on the opener for as long as
  // it is nowhere useful (the page, or the panel on its way out), and left
  // alone as soon as the visitor has moved it themselves.
  const until = performance.now() + 1200;
  const settle = () => {
    if (!target.isConnected) return;
    const active = document.activeElement;
    const adrift = !active || active === document.body || active.closest('.dk-sheet') !== null;
    if (active !== target && !adrift) return;
    // The app behind a sheet stays inert until the sheet lets go of it.
    if (active !== target && !target.closest('[inert]')) target.focus();
    if (performance.now() < until) requestAnimationFrame(settle);
  };
  requestAnimationFrame(settle);
}

/**
 * Navigation lives in the address, like the tab: a job or a sheet can be
 * linked to, and switching between iOS and Android keeps it open.
 * Opening one thing closes the others, so two sheets never stack.
 */
export function useNav() {
  const [tab, go] = useDeviceParam<TabKey>('tab', TAB_KEYS, 'dashboard');
  return useMemo(
    () => ({
      tab,
      go,
      openJob: (id: string, step: 'detail' | 'apply' = 'detail') => {
        rememberOpener();
        writeDeviceParams({ job: id, step: step === 'apply' ? 'apply' : null, sheet: null });
      },
      closeJob: () => {
        writeDeviceParams({ job: null, step: null });
        restoreOpener();
      },
      openSheet: (sheet: SheetKey) => {
        rememberOpener();
        writeDeviceParams({ sheet, job: null, step: null });
      },
      closeSheet: () => {
        writeDeviceParams({ sheet: null });
        restoreOpener();
      },
      showJobs: (view: JobView = 'matches') =>
        writeDeviceParams({ tab: 'jobs', view, filter: null, job: null, step: null, sheet: null }),
    }),
    [tab, go]
  );
}
