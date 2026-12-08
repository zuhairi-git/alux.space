'use client';

import BrandLoader from '@/components/ui/BrandLoader';
import React, { useEffect, useRef, useState } from 'react';
import { DeviceScreen, Glyph } from '../../kit';
import { mockResponses, suggestedPrompts } from '../data';

interface Message {
  id: number;
  role: 'user' | 'assistant';
  text: string;
  citations?: { source: string; snippet: string }[];
}

export function CopilotView() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [stream, setStream] = useState('');
  const end = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  // Stop a reply that is still being typed out when the visitor leaves the tab.
  useEffect(
    () => () => {
      if (timer.current) clearInterval(timer.current);
    },
    []
  );

  useEffect(() => {
    if (messages.length === 0) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    end.current?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'end' });
  }, [messages, typing, stream]);

  const send = (text: string) => {
    const question = text.trim();
    if (!question || typing) return;
    setMessages((list) => [...list, { id: Date.now(), role: 'user', text: question }]);
    setInput('');
    setTyping(true);
    setStream('');

    const reply = mockResponses[Math.floor(Math.random() * mockResponses.length)];
    const finish = () => {
      setMessages((list) => [...list, { id: Date.now() + 1, role: 'assistant', text: reply.text, citations: reply.citations }]);
      setTyping(false);
      setStream('');
    };

    // With reduced motion the reply arrives whole instead of letter by letter.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      timer.current = setTimeout(finish, 400);
      return;
    }
    let shown = 0;
    timer.current = setInterval(() => {
      shown += 2;
      setStream(reply.text.slice(0, shown));
      if (shown >= reply.text.length) {
        if (timer.current) clearInterval(timer.current);
        finish();
      }
    }, 20);
  };

  return (
    <DeviceScreen fixed>
      <div className="dk-chat-log" role="log" aria-live="polite" aria-label="Conversation with Copilot">
        {messages.length === 0 ? (
          <div className="flex min-h-full flex-col">
            <div className="flex flex-1 flex-col items-center justify-center gap-2 py-6 text-center">
              <span className="d-accent inline-flex">
                <Glyph name="auto_awesome" size={44} />
              </span>
              <h2 className="dt-title">Collaboration Copilot</h2>
              <p className="dt-callout d-fg2 max-w-[18rem]">
                Ask about workspaces, team activity, sprint status, or design reviews.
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
                <span className="d-sr">{message.role === 'user' ? 'You: ' : 'Copilot: '}</span>
                <p className="dk-bubble dt-body">{message.text}</p>
                {message.citations?.map((citation) => (
                  <div key={citation.source} className="dk-citation">
                    <span className="d-accent inline-flex">
                      <Glyph name="verified" size={16} />
                    </span>
                    <span className="min-w-0">
                      <span className="dt-footnote dt-strong block">{citation.source}</span>
                      <span className="dt-footnote d-fg2 block">{citation.snippet}</span>
                    </span>
                  </div>
                ))}
              </div>
            ))}
            {typing && (
              // The reply is announced once, when it is complete, not letter by letter.
              <div className="dk-chat-turn" data-role="assistant" aria-hidden="true">
                <p className="dk-bubble dt-body">{stream || <BrandLoader size="inline" />}</p>
              </div>
            )}
            {typing && <span className="d-sr">Copilot is replying</span>}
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
          placeholder="Ask about your team"
          aria-label="Message Copilot"
        />
        <button type="submit" className="dk-composer-send" aria-label="Send" disabled={!input.trim() || typing}>
          <Glyph name="arrow_upward" size={18} />
        </button>
      </form>
    </DeviceScreen>
  );
}
