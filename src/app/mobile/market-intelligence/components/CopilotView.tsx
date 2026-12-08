'use client';

import BrandLoader from '@/components/ui/BrandLoader';
import React, { useEffect, useRef, useState } from 'react';
import { DeviceScreen, Glyph, PlatformChip, useDevice } from '../../kit';
import { suggestedPrompts } from '../data';
import { Num } from './parts';
import { useMarket } from './store';

export function CopilotView() {
  const { toast } = useDevice();
  // The conversation and the reply in progress live in the store, so they are
  // still here after a look at another tab.
  const { messages, replying, send, stopReply, saveInsight } = useMarket();
  const [input, setInput] = useState('');
  const end = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (messages.length === 0) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    end.current?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'end' });
  }, [messages, replying]);

  const pending = replying?.reply ?? null;
  const stream = replying?.shown ?? '';
  const typing = pending !== null;
  const lastIsAnswer = !typing && messages.length > 0 && messages[messages.length - 1].role === 'assistant';

  return (
    <DeviceScreen fixed>
      <div className="dk-chat-log" role="log" aria-live="polite" aria-label="Conversation with Copilot">
        {messages.length === 0 && !typing ? (
          <div className="d-rise flex min-h-full flex-col">
            <div className="flex flex-1 flex-col items-center justify-center gap-2 py-6 text-center">
              <span className="d-tint inline-flex h-20 w-20 items-center justify-center rounded-full">
                <Glyph name="auto_awesome" size={36} />
              </span>
              <h2 className="dt-title mt-2">Market Copilot</h2>
              <p className="dt-callout d-fg2 max-w-[18rem]">
                Ask about markets, earnings, filings or macro trends. Every answer shows its sources.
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
                  <span className="dt-footnote d-fg2">{prompt.prompt}</span>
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
                {message.reply && (
                  <>
                    <p className="dt-caption d-fg2 flex items-center gap-2 ps-1">
                      <Glyph name="verified" size={14} />
                      <span>
                        <Num>{message.reply.confidence}%</Num> confidence · read <Num>{message.reply.documents}</Num> documents
                      </span>
                    </p>
                    {message.reply.citations.map((citation) => (
                      <div key={citation.source} className="dk-citation">
                        <span className="d-accent inline-flex">
                          <Glyph name="description" size={16} />
                        </span>
                        <span className="min-w-0">
                          <span className="dt-footnote dt-strong block">{citation.source}</span>
                          <span className="dt-footnote d-fg2 block">{citation.snippet}</span>
                        </span>
                      </div>
                    ))}
                  </>
                )}
              </div>
            ))}

            {typing && (
              // The reply is announced once, when it is complete, not letter by letter.
              <div className="dk-chat-turn" data-role="assistant" aria-hidden="true">
                <p className="dt-caption d-fg2 flex items-center gap-2 ps-1">
                  <BrandLoader size="inline" className="d-accent" />
                  Reading {pending.documents} documents…
                </p>
                <p className="dk-bubble dt-body">
                  {stream}
                  <span className="mi-caret" />
                </p>
              </div>
            )}
            {typing && <span className="d-sr">Copilot is replying</span>}

            {lastIsAnswer && (
              <div className="d-scroll-x gap-2 py-1.5">
                <PlatformChip
                  icon="bookmark"
                  onPress={() => {
                    saveInsight();
                    toast('Saved to your insights', { tone: 'success' });
                  }}
                >
                  Save
                </PlatformChip>
                <PlatformChip icon="share" onPress={() => toast('Link copied', { tone: 'success' })}>
                  Share
                </PlatformChip>
                <PlatformChip icon="add_comment" onPress={() => field.current?.focus()}>
                  Follow up
                </PlatformChip>
              </div>
            )}
            <div ref={end} />
          </div>
        )}
      </div>

      <form
        className="dk-composer"
        onSubmit={(event) => {
          event.preventDefault();
          if (typing) {
            stopReply();
            return;
          }
          send(input);
          setInput('');
        }}
      >
        <input
          ref={field}
          type="text"
          className="dk-composer-field dt-body"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Ask about markets"
          aria-label="Message Copilot"
        />
        {/* While a reply is arriving, the same button stops it. */}
        <button
          type="submit"
          className="dk-composer-send"
          aria-label={typing ? 'Stop the reply' : 'Send'}
          disabled={!typing && !input.trim()}
        >
          <Glyph name={typing ? 'stop' : 'arrow_upward'} size={18} />
        </button>
      </form>
    </DeviceScreen>
  );
}
