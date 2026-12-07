'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { Workspace } from './data';
import { useMediaQuery, usePrefersReducedMotion } from './hooks';

export interface CopilotMessage {
  id: number;
  role: 'ai' | 'user';
  text: string;
  sources?: string[];
}

export interface CopilotState {
  /** null until the client decides: docked at the wide tier, closed below it. */
  open: boolean | null;
  /** True when the panel sits beside the page (wide tier) rather than over it. */
  docked: boolean;
  setOpen: (open: boolean) => void;
  messages: CopilotMessage[];
  thinking: boolean;
  send: (prompt: string) => void;
  /** Open the panel and ask in one step (used by "Ask Copilot" actions). */
  ask: (prompt: string) => void;
}

/** The wide tier (REDESIGN_STRATEGY.md §4.1): room for a panel beside the page. */
const WIDE_QUERY = '(min-width: 1440px)';

export const QUICK_PROMPTS = [
  'Identify the top sprint blockers and risks',
  'Summarise the selected workspace',
  'Which workspaces are most active?',
];

const GREETING: CopilotMessage = {
  id: 0,
  role: 'ai',
  text: 'Good morning, Noor. Design System v3 has 3 reviews waiting, Product Roadmap has 2, and QA Testing Sprint is at risk on the SAML blocker.',
  sources: ['Sprint dashboard', 'Workspace metrics'],
};

function answer(prompt: string, workspaces: Workspace[], selected: Workspace): Pick<CopilotMessage, 'text' | 'sources'> {
  const text = prompt.toLowerCase();
  const atRisk = workspaces.filter((ws) => ws.health === 'At risk');
  const average = Math.round(workspaces.reduce((sum, ws) => sum + ws.velocity, 0) / workspaces.length);

  if (text.includes('risk') || text.includes('blocker')) {
    if (atRisk.length === 0) {
      return { text: 'No workspace is at risk right now. Average velocity is ' + average + '%.', sources: ['Sprint dashboard'] };
    }
    const first = atRisk[0];
    return {
      text: `${first.name} is at risk at ${first.velocity}% velocity. ${first.summary} Recommended next step: stage an escalation to the identity team.`,
      sources: [first.name, 'Sprint dashboard'],
    };
  }

  if (text.includes('selected') || text.includes('summar') || text.includes('status')) {
    const named = workspaces.find((ws) => text.includes(ws.name.toLowerCase())) ?? selected;
    return {
      text: `${named.name}: led by ${named.lead}, ${named.health.toLowerCase()}, velocity ${named.velocity}%, ${named.openReviews} open ${named.openReviews === 1 ? 'review' : 'reviews'}. ${named.summary}`,
      sources: [named.name, 'Workspace metrics'],
    };
  }

  const ranked = [...workspaces].sort((a, b) => b.velocity - a.velocity).slice(0, 3);
  return {
    text: `Across ${workspaces.length} workspaces, velocity averages ${average}%. Most active: ${ranked
      .map((ws) => `${ws.name} (${ws.velocity}%)`)
      .join(', ')}.`,
    sources: ['Workspace metrics', 'Activity feed'],
  };
}

export function useCopilot({
  workspaces,
  contextWorkspace,
  embedded,
}: {
  workspaces: Workspace[];
  contextWorkspace: Workspace;
  embedded: boolean;
}): CopilotState {
  const docked = useMediaQuery(WIDE_QUERY);
  const reduced = usePrefersReducedMotion();
  const [open, setOpenState] = useState<boolean | null>(null);
  const [messages, setMessages] = useState<CopilotMessage[]>([GREETING]);
  const [thinking, setThinking] = useState(false);
  const nextId = useRef(1);
  const timer = useRef<number | undefined>(undefined);
  const latest = useRef({ workspaces, contextWorkspace });
  latest.current = { workspaces, contextWorkspace };

  // Resolve the default once the viewport is known, and close the panel when
  // the window shrinks below the wide tier (a docked panel must not turn into
  // a modal sheet under the user).
  const wasDocked = useRef<boolean | null>(null);
  useEffect(() => {
    // Read the query directly: during hydration `docked` is still the server's `false`.
    const isDocked = window.matchMedia(WIDE_QUERY).matches;
    const isEmbedded = new URLSearchParams(window.location.search).get('embed') === '1';
    setOpenState((current) => {
      if (current === null) return isDocked && !isEmbedded;
      if (wasDocked.current === true && !isDocked) return false;
      return current;
    });
    wasDocked.current = isDocked;
  }, [docked, embedded]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const setOpen = useCallback((next: boolean) => setOpenState(next), []);

  const send = useCallback(
    (prompt: string) => {
      const text = prompt.trim();
      if (!text) return;
      setMessages((current) => [...current, { id: nextId.current++, role: 'user', text }]);
      setThinking(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(
        () => {
          const reply = answer(text, latest.current.workspaces, latest.current.contextWorkspace);
          setMessages((current) => [...current, { id: nextId.current++, role: 'ai', ...reply }]);
          setThinking(false);
        },
        reduced ? 0 : 700
      );
    },
    [reduced]
  );

  const ask = useCallback(
    (prompt: string) => {
      setOpenState(true);
      send(prompt);
    },
    [send]
  );

  return useMemo(
    () => ({ open, docked, setOpen, messages, thinking, send, ask }),
    [open, docked, setOpen, messages, thinking, send, ask]
  );
}
