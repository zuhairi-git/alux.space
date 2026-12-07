'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  INITIAL_MEMBERS,
  INITIAL_RULES,
  INITIAL_SETTINGS,
  INITIAL_WORKSPACES,
  type AccessRole,
  type Member,
  type PortalSettings,
  type Rule,
  type Workspace,
} from './data';
import { usePortalRoute } from './usePortalRoute';
import { useCopilot, type CopilotState } from './useCopilot';

export interface Toast {
  id: number;
  message: string;
  tone: 'success' | 'info';
  action?: { label: string; run: () => void };
}

type ToastInput = Omit<Toast, 'id' | 'tone'> & { tone?: Toast['tone'] };

interface PortalStore extends ReturnType<typeof usePortalRoute> {
  workspaces: Workspace[];
  members: Member[];
  rules: Rule[];
  reviewedLogs: ReadonlySet<string>;
  settings: PortalSettings;
  /** The workspace Copilot treats as "selected": the last one opened. */
  contextWorkspace: Workspace;
  signOff: (ids: string[]) => void;
  toggleRule: (id: string) => void;
  setAccess: (id: string, access: AccessRole) => void;
  inviteMember: (email: string, access: AccessRole) => void;
  remind: (ids: string[]) => void;
  markReviewed: (ids: string[]) => void;
  saveSettings: (next: PortalSettings) => void;
  toast: Toast | null;
  notify: (toast: ToastInput) => void;
  dismissToast: () => void;
  /** True between a keystroke in the search field and the filter applying. */
  searchPending: boolean;
  setSearchPending: (pending: boolean) => void;
  copilot: CopilotState;
  /** Where drawers and sheets are rendered, inside the portal's scope. */
  overlayHost: HTMLElement | null;
  setOverlayHost: (el: HTMLElement | null) => void;
  /** Count of open modal layers; the shell goes inert while it is above zero. */
  modalCount: number;
  /** Call when a modal opens. The returned release takes what to do once the page is usable again (return focus). */
  registerModal: () => (afterRelease?: () => void) => void;
}

const PortalContext = createContext<PortalStore | null>(null);

export function usePortal(): PortalStore {
  const store = useContext(PortalContext);
  if (!store) throw new Error('usePortal must be used inside <PortalProvider>');
  return store;
}

const plural = (count: number, one: string, many = `${one}s`) => `${count} ${count === 1 ? one : many}`;

export function PortalProvider({ children }: { children: React.ReactNode }) {
  const routing = usePortalRoute();
  const { route } = routing;

  const [workspaces, setWorkspaces] = useState<Workspace[]>(INITIAL_WORKSPACES);
  const [members, setMembers] = useState<Member[]>(INITIAL_MEMBERS);
  const [rules, setRules] = useState<Rule[]>(INITIAL_RULES);
  const [reviewedLogs, setReviewedLogs] = useState<ReadonlySet<string>>(() => new Set());
  const [settings, setSettings] = useState<PortalSettings>(INITIAL_SETTINGS);
  const [contextId, setContextId] = useState(INITIAL_WORKSPACES[0].id);
  const [toast, setToast] = useState<Toast | null>(null);
  const [searchPending, setSearchPending] = useState(false);
  const [overlayHost, setOverlayHost] = useState<HTMLElement | null>(null);
  const [modalCount, setModalCount] = useState(0);
  const toastId = useRef(0);

  useEffect(() => {
    if (route.detail?.startsWith('ws-')) setContextId(route.detail);
  }, [route.detail]);

  const contextWorkspace = workspaces.find((ws) => ws.id === contextId) ?? workspaces[0];

  const notify = useCallback((input: ToastInput) => {
    toastId.current += 1;
    setToast({ tone: 'success', ...input, id: toastId.current });
  }, []);
  const dismissToast = useCallback(() => setToast(null), []);

  const signOff = useCallback(
    (ids: string[]) => {
      const targets = workspaces.filter((ws) => ids.includes(ws.id) && ws.openReviews > 0);
      if (targets.length === 0) {
        notify({ tone: 'info', message: 'Nothing to sign off in the selected workspaces.' });
        return;
      }
      const before = workspaces;
      const reviews = targets.reduce((sum, ws) => sum + ws.openReviews, 0);
      setWorkspaces((current) =>
        current.map((ws) =>
          targets.some((target) => target.id === ws.id)
            ? { ...ws, openReviews: 0, health: ws.health === 'Needs review' ? 'On track' : ws.health }
            : ws
        )
      );
      notify({
        message:
          targets.length === 1
            ? `Signed off ${plural(reviews, 'review')} in ${targets[0].name}.`
            : `Signed off ${plural(reviews, 'review')} across ${targets.length} workspaces.`,
        action: { label: 'Undo', run: () => setWorkspaces(before) },
      });
    },
    [workspaces, notify]
  );

  const toggleRule = useCallback(
    (id: string) => {
      const rule = rules.find((item) => item.id === id);
      if (!rule || rule.locked) return;
      setRules((current) => current.map((item) => (item.id === id ? { ...item, enabled: !item.enabled } : item)));
      notify({ message: `${rule.name} is ${rule.enabled ? 'paused' : 'on'}.` });
    },
    [rules, notify]
  );

  const setAccess = useCallback(
    (id: string, access: AccessRole) => {
      const member = members.find((item) => item.id === id);
      if (!member || member.access === access) return;
      setMembers((current) => current.map((item) => (item.id === id ? { ...item, access } : item)));
      notify({ message: `${member.name} now has ${access} access.` });
    },
    [members, notify]
  );

  const inviteMember = useCallback(
    (email: string, access: AccessRole) => {
      const local = email.split('@')[0];
      const name = local
        .split(/[._-]+/)
        .filter(Boolean)
        .map((part) => part[0].toUpperCase() + part.slice(1))
        .join(' ');
      setMembers((current) => [
        ...current,
        {
          id: `usr-${local.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${current.length}`,
          name,
          email,
          title: 'Pending invitation',
          workspace: 'Not assigned yet',
          access,
          presence: 'Invited',
          lastActiveMin: Number.MAX_SAFE_INTEGER,
        },
      ]);
      notify({ message: `Invitation sent to ${email}.` });
    },
    [notify]
  );

  const remind = useCallback(
    (ids: string[]) => {
      const names = members.filter((member) => ids.includes(member.id)).map((member) => member.name);
      if (names.length === 0) return;
      notify({
        message: names.length === 1 ? `Review reminder sent to ${names[0]}.` : `Review reminder sent to ${names.length} people.`,
      });
    },
    [members, notify]
  );

  const markReviewed = useCallback(
    (ids: string[]) => {
      const before = reviewedLogs;
      const fresh = ids.filter((id) => !before.has(id));
      if (fresh.length === 0) {
        notify({ tone: 'info', message: 'Those entries are already marked as reviewed.' });
        return;
      }
      setReviewedLogs(new Set([...before, ...fresh]));
      notify({
        message: `Marked ${plural(fresh.length, 'entry', 'entries')} as reviewed.`,
        action: { label: 'Undo', run: () => setReviewedLogs(before) },
      });
    },
    [reviewedLogs, notify]
  );

  const saveSettings = useCallback(
    (next: PortalSettings) => {
      setSettings(next);
      notify({ message: 'Settings saved.' });
    },
    [notify]
  );

  const afterModal = useRef<(() => void) | null>(null);
  const registerModal = useCallback(() => {
    setModalCount((count) => count + 1);
    return (afterRelease?: () => void) => {
      afterModal.current = afterRelease ?? null;
      setModalCount((count) => Math.max(0, count - 1));
    };
  }, []);
  // Runs after the commit that made the page interactive again, so the
  // element that opened the modal can take focus back.
  useEffect(() => {
    if (modalCount > 0 || !afterModal.current) return;
    const run = afterModal.current;
    afterModal.current = null;
    run();
  }, [modalCount]);

  const copilot = useCopilot({ workspaces, contextWorkspace, embedded: route.embedded });

  const store = useMemo<PortalStore>(
    () => ({
      ...routing,
      workspaces,
      members,
      rules,
      reviewedLogs,
      settings,
      contextWorkspace,
      signOff,
      toggleRule,
      setAccess,
      inviteMember,
      remind,
      markReviewed,
      saveSettings,
      toast,
      notify,
      dismissToast,
      searchPending,
      setSearchPending,
      copilot,
      overlayHost,
      setOverlayHost,
      modalCount,
      registerModal,
    }),
    [
      routing,
      workspaces,
      members,
      rules,
      reviewedLogs,
      settings,
      contextWorkspace,
      signOff,
      toggleRule,
      setAccess,
      inviteMember,
      remind,
      markReviewed,
      saveSettings,
      toast,
      notify,
      dismissToast,
      searchPending,
      copilot,
      overlayHost,
      modalCount,
      registerModal,
    ]
  );

  return <PortalContext.Provider value={store}>{children}</PortalContext.Provider>;
}

export { plural };
