'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Button, Heading, Icon, Input } from '@/design-system';
import { Drawer } from './Drawer';
import { useMediaQuery } from './hooks';
import { cx } from './parts';
import { usePortal } from './store';
import { QUICK_PROMPTS, type CopilotMessage } from './useCopilot';

/**
 * Copilot — one conversation, two placements.
 *
 * At the wide tier it is a panel docked beside the page (a complementary
 * landmark; the page stays usable). Below that it opens over the page in the
 * shared Drawer: a side panel from the medium tier, a full-height sheet on
 * compact, with focus trapped inside and returned to the Copilot button.
 */

function Message({ message }: { message: CopilotMessage }) {
  const mine = message.role === 'user';
  return (
    <motion.li
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={cx('flex max-w-[92%] flex-col gap-2', mine ? 'self-end' : 'self-start')}
    >
      <span className="sr-only">{mine ? 'You asked:' : 'Copilot answered:'}</span>
      <p
        className={cx(
          'rounded-2xl px-3.5 py-2.5 type-ui-body',
          mine
            ? 'rounded-ee-md bg-[var(--project-accent)] text-[var(--project-accent-contrast)]'
            : 'rounded-es-md border border-[var(--border-subtle)] bg-[var(--surface-2)] text-[var(--foreground)]'
        )}
      >
        {message.text}
      </p>
      {message.sources && (
        <ul aria-label="Sources" className="flex flex-wrap gap-1.5">
          {message.sources.map((source) => (
            <li
              key={source}
              className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] px-2 py-0.5 type-ui-meta text-[var(--muted-foreground)]"
            >
              <Icon name="description" size="xs" />
              <span>{source}</span>
            </li>
          ))}
        </ul>
      )}
    </motion.li>
  );
}

function Thinking() {
  return (
    <li className="flex items-center gap-1.5 self-start rounded-2xl rounded-es-md border border-[var(--border-subtle)] bg-[var(--surface-2)] px-3.5 py-3">
      <span className="sr-only">Copilot is writing an answer</span>
      {[0, 1, 2].map((dot) => (
        <span
          key={dot}
          aria-hidden="true"
          className="size-1.5 animate-pulse rounded-full bg-[var(--muted-foreground)]"
          style={{ animationDelay: `${dot * 160}ms` }}
        />
      ))}
    </li>
  );
}

export function CopilotBody({ focusOnMount = false }: { focusOnMount?: boolean }) {
  const { copilot, contextWorkspace } = usePortal();
  const { messages, thinking, send } = copilot;
  const [draft, setDraft] = useState('');
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  // With a keyboard at hand, opening Copilot puts the caret in the message
  // field. On touch that would raise the on-screen keyboard over the answer.
  const finePointer = useMediaQuery('(pointer: fine)');
  const wantFocus = useRef(focusOnMount);

  useEffect(() => {
    if (wantFocus.current && finePointer) inputRef.current?.focus({ preventScroll: true });
    wantFocus.current = false;
  }, [finePointer]);

  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [messages.length, thinking]);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!draft.trim() || thinking) return;
    send(draft);
    setDraft('');
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div
        ref={logRef}
        role="log"
        aria-label="Conversation with Copilot"
        tabIndex={0}
        className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto overscroll-contain px-4 py-4"
      >
        <p className="inline-flex items-center gap-1.5 self-start rounded-full bg-[var(--lanes-tint)] px-2.5 py-1 type-ui-meta text-[var(--foreground)]">
          <Icon name="workspaces" size="xs" className="text-[var(--primary)]" />
          <span>Selected workspace: {contextWorkspace.name}</span>
        </p>
        <ul className="flex flex-col gap-4">
          {messages.map((message) => (
            <Message key={message.id} message={message} />
          ))}
          {thinking && <Thinking />}
        </ul>
      </div>

      <div className="flex flex-col gap-2 border-t border-[var(--border-subtle)] px-4 py-3">
        <p id="lanes-copilot-prompts" className="type-ui-label text-[var(--muted-foreground)]">
          Suggested prompts
        </p>
        <ul aria-labelledby="lanes-copilot-prompts" className="flex flex-col gap-1.5">
          {QUICK_PROMPTS.map((prompt) => (
            <li key={prompt}>
              <Button
                type="button"
                variant="tertiary"
                size="sm"
                disabled={thinking}
                onClick={() => send(prompt)}
                className="h-auto! min-h-11 w-full justify-start! rounded-xl! border border-[var(--border-strong)] px-3! py-2 text-left text-[var(--foreground)]! sm:min-h-9 rtl:text-right"
              >
                <span className="whitespace-normal">{prompt}</span>
              </Button>
            </li>
          ))}
        </ul>
      </div>

      <form
        onSubmit={submit}
        className="flex items-start gap-2 border-t border-[var(--border-subtle)] px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
      >
        <Input
          ref={inputRef}
          data-autofocus={focusOnMount && finePointer ? true : undefined}
          type="text"
          className="min-w-0 flex-1"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Ask about your workspaces"
          aria-label="Message Copilot"
          autoComplete="off"
          enterKeyHint="send"
        />
        <Button type="submit" variant="primary" size="md" aria-label="Send message" disabled={!draft.trim() || thinking} className="w-11 px-0! md:w-10">
          <Icon name="send" size="sm" className="rtl-mirror" />
        </Button>
      </form>
    </div>
  );
}

/** The docked panel for the wide tier. `undecided` renders it by CSS alone until the client knows the viewport. */
export function CopilotDock({ undecided }: { undecided: boolean }) {
  const { copilot } = usePortal();
  // Opened by default on first paint: leave focus where it is. Opened by the
  // user later: the panel mounts decided, and takes focus.
  const [focusOnMount] = useState(!undecided);
  return (
    <aside
      id="lanes-copilot"
      aria-labelledby="lanes-copilot-title"
      className={cx(
        'lanes-dock sticky top-14 h-[calc(100dvh-3.5rem)] w-[22.5rem] shrink-0 flex-col border-s border-[var(--border-subtle)] bg-[var(--surface-1)]',
        undecided ? 'hidden 2xl:flex' : 'flex'
      )}
    >
      <header className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-4 py-3">
        <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-[var(--lanes-tint)] text-[var(--primary)]">
          <Icon name="auto_awesome" size="sm" />
        </span>
        <div className="min-w-0 flex-1">
          <Heading level={2} size="ui-heading" id="lanes-copilot-title">
            Copilot
          </Heading>
          <p className="type-ui-label font-normal text-[var(--muted-foreground)]">Answers cite their sources</p>
        </div>
        <Button type="button" variant="icon" size="sm" aria-label="Close Copilot" onClick={() => copilot.setOpen(false)} className="-me-1">
          <Icon name="close" size="sm" />
        </Button>
      </header>
      <CopilotBody focusOnMount={focusOnMount} />
    </aside>
  );
}

export function CopilotSheet({ fallbackFocus }: { fallbackFocus: React.RefObject<HTMLElement | null> }) {
  const { copilot } = usePortal();
  return (
    <Drawer
      open={!copilot.docked && copilot.open === true}
      onClose={() => copilot.setOpen(false)}
      title="Copilot"
      subtitle="Answers cite their sources"
      icon="auto_awesome"
      fallbackFocus={fallbackFocus}
      bare
    >
      <CopilotBody focusOnMount />
    </Drawer>
  );
}
