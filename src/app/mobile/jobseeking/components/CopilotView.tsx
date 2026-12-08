'use client';

import BrandLoader from '@/components/ui/BrandLoader';
import React, { useEffect, useRef, useState } from 'react';
import { DeviceScreen, Glyph, PlatformButton } from '../../kit';
import { COACH_NAME, StrideMark } from '../app';
import { jobById, suggestedPrompts } from '../data';
import { MatchRing } from './parts';
import { useNav, useStride, type ChatMessage } from './store';

/** A reply's lines. A numbered answer is easier to follow as separate paragraphs. */
function Lines({ text }: { text: string }) {
  return (
    <div className="dk-bubble dt-body flex flex-col gap-1.5">
      {text.split('\n').map((line, index) => (
        <p key={index}>{line}</p>
      ))}
    </div>
  );
}

/** What an answer rests on, and the one thing to do next. */
function Attachments({ message }: { message: ChatMessage }) {
  const { openJob, openSheet } = useNav();
  const { matches } = useStride();
  const { action } = message;
  return (
    <>
      {message.jobs?.map((id) => {
        const job = jobById(id);
        if (!job) return null;
        return (
          <button key={id} type="button" className="dk-citation d-press w-full items-center border-0 text-start" onClick={() => openJob(id)}>
            <MatchRing value={matches[id].total} size={40} />
            <span className="min-w-0 flex-1">
              <span className="dt-footnote dt-strong d-fg block">{job.title}</span>
              <span className="dt-footnote d-fg2 block">
                {job.company} · {job.wage}
              </span>
            </span>
            <span className="d-fg2 inline-flex">
              <Glyph name="chevron_right" size={13} />
            </span>
          </button>
        );
      })}
      {action && (
        <PlatformButton variant="tinted" icon="arrow_forward" iconEnd onPress={() => openSheet(action.sheet)}>
          {action.label}
        </PlatformButton>
      )}
    </>
  );
}

export function CopilotView() {
  // The conversation is kept above the tabs, so it is still here on return.
  const { messages, awaiting, ask, finishReply } = useStride();
  const [input, setInput] = useState('');
  const [stream, setStream] = useState('');
  const end = useRef<HTMLDivElement>(null);
  const typing = awaiting !== null;

  // Type the waiting reply out. The timer stops when the visitor leaves the
  // tab; the reply is still waiting, and starts again, when they come back.
  useEffect(() => {
    if (!awaiting) return;
    setStream('');
    // With reduced motion the reply arrives whole instead of letter by letter.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const timer = setTimeout(finishReply, 400);
      return () => clearTimeout(timer);
    }
    let shown = 0;
    const timer = setInterval(() => {
      shown += 3;
      setStream(awaiting.text.slice(0, shown));
      if (shown >= awaiting.text.length) {
        clearInterval(timer);
        finishReply();
      }
    }, 20);
    return () => clearInterval(timer);
  }, [awaiting, finishReply]);

  useEffect(() => {
    if (messages.length === 0) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    end.current?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'end' });
  }, [messages, typing, stream]);

  const send = (text: string) => {
    // The question stays in the field if it could not be sent.
    if (ask(text)) setInput('');
  };

  return (
    <DeviceScreen fixed>
      <div className="dk-chat-log" role="log" aria-live="polite" aria-label={`Conversation with ${COACH_NAME}`}>
        {messages.length === 0 ? (
          <div className="flex min-h-full flex-col">
            <div className="flex flex-1 flex-col items-center justify-center gap-2 py-6 text-center">
              <StrideMark size={52} />
              <h2 className="dt-title mt-2">Hi, I’m your career coach</h2>
              <p className="dt-callout d-fg2 max-w-[19rem]">
                Ask about jobs that fit your week, your CV, or an interview you want to practise for.
              </p>
            </div>
            <h3 className="dk-list-header dt-section pb-2">Suggested</h3>
            <div className="grid grid-cols-2 gap-3">
              {suggestedPrompts.map((prompt) => (
                <button
                  key={prompt.label}
                  type="button"
                  onClick={() => send(prompt.prompt)}
                  className="d-card flex flex-col items-start gap-2 p-3 text-start"
                >
                  <span className="d-accent inline-flex">
                    <Glyph name={prompt.icon} size={20} />
                  </span>
                  <span className="dt-callout dt-strong">{prompt.label}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {messages.map((message) => (
              <div key={message.id} className="dk-chat-turn" data-role={message.role}>
                <span className="d-sr">{message.role === 'user' ? 'You: ' : `${COACH_NAME}: `}</span>
                <Lines text={message.text} />
                {message.role === 'assistant' && <Attachments message={message} />}
              </div>
            ))}
            {typing && (
              // The reply is announced once, when it is complete, not letter by letter.
              <div className="dk-chat-turn" data-role="assistant" aria-hidden="true">
                {stream ? <Lines text={stream} /> : <BrandLoader size="inline" />}
              </div>
            )}
            {typing && <span className="d-sr">{COACH_NAME} is replying</span>}
            <div ref={end} />
          </div>
        )}
      </div>

      <form
        className="dk-composer"
        onSubmit={(event) => {
          event.preventDefault();
          send(input);
        }}
      >
        <input
          type="text"
          className="dk-composer-field dt-body"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder={`Ask ${COACH_NAME}`}
          aria-label={`Message ${COACH_NAME}`}
        />
        <button type="submit" className="dk-composer-send" aria-label="Send" disabled={!input.trim() || typing}>
          <Glyph name="arrow_upward" size={18} />
        </button>
      </form>
    </DeviceScreen>
  );
}
