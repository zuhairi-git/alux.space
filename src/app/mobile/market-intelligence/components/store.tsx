'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { writeDeviceParams, useDeviceParam } from '../../kit';
import {
  TAB_KEYS,
  TICKERS,
  copilotReplies,
  initialPriceAlerts,
  initialWatchlist,
  marketAlerts,
  type CopilotReply,
  type PriceAlert,
  type TabKey,
} from '../data';

/**
 * What the screens share. A watchlist edited on Markets shows on Home, a
 * price alert set from a ticker shows under Alerts, and a question asked from
 * anywhere arrives in Copilot with its context.
 */

export interface ChatMessage {
  id: number;
  role: 'user' | 'assistant';
  text: string;
  reply?: CopilotReply;
}

interface MarketStore {
  tab: TabKey;
  go: (tab: TabKey) => void;

  /** The ticker whose sheet is open, kept in the address so it can be linked to. */
  ticker: string | null;
  openTicker: (ticker: string) => void;
  closeTicker: () => void;

  watchlist: string[];
  toggleWatch: (ticker: string) => boolean;

  priceAlerts: PriceAlert[];
  addPriceAlert: (alert: Omit<PriceAlert, 'id' | 'enabled'>) => number;
  removePriceAlert: (id: number) => void;
  setPriceAlertEnabled: (id: number, enabled: boolean) => void;

  /** Market alerts the visitor has cleared. */
  dismissed: number[];
  dismissAlert: (id: number) => void;
  restoreAlerts: (ids?: number[]) => void;

  messages: ChatMessage[];
  /** The reply being written, if one is: what it will be, and how much has arrived. */
  replying: { reply: CopilotReply; shown: string } | null;
  /** Put a question to Copilot. Ignored while a reply is still arriving. */
  send: (question: string) => void;
  /** Cut the reply short where it stands. */
  stopReply: () => void;
  clearMessages: () => void;
  savedInsights: number;
  saveInsight: () => void;

  /** Open Copilot and ask this. */
  ask: (prompt: string) => void;
}

/** Picks the reply that fits the question, or the next one in turn. */
function replyFor(question: string, turn: number): CopilotReply {
  const text = question.toLowerCase();
  if (/(fed|rate|macro|inflation)/.test(text)) return copilotReplies[1];
  if (/(nvda|nvidia|analyst|rating|upgrade)/.test(text)) return copilotReplies[2];
  if (/(aapl|apple|earnings|filing)/.test(text)) return copilotReplies[0];
  return copilotReplies[turn % copilotReplies.length];
}

const StoreContext = createContext<MarketStore | null>(null);

export function useMarket(): MarketStore {
  const store = useContext(StoreContext);
  if (!store) throw new Error('useMarket must be used inside <MarketProvider>');
  return store;
}

const TICKER_VALUES: readonly string[] = [...TICKERS, 'none'];

export function MarketProvider({ children }: { children: React.ReactNode }) {
  // The tab and the open ticker live in the address: a link opens on them, and
  // switching between iOS and Android in the studio keeps them.
  const [tab, go] = useDeviceParam<TabKey>('tab', TAB_KEYS, 'dashboard');
  const [tickerParam] = useDeviceParam<string>('ticker', TICKER_VALUES, 'none');
  const ticker = tickerParam === 'none' ? null : tickerParam;

  const [watchlist, setWatchlist] = useState<string[]>(initialWatchlist);
  const [priceAlerts, setPriceAlerts] = useState<PriceAlert[]>(initialPriceAlerts);
  const [dismissed, setDismissed] = useState<number[]>([]);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [savedInsights, setSavedInsights] = useState(34);
  const [replying, setReplying] = useState<{ reply: CopilotReply; shown: string } | null>(null);
  const nextId = useRef(100);
  // The reply in progress. It is written here rather than in the Copilot
  // screen, so it keeps arriving if the visitor looks at another tab meanwhile.
  const live = useRef<{ reply: CopilotReply; shown: number } | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const turn = useRef(0);

  const openTicker = useCallback((next: string) => writeDeviceParams({ ticker: next }), []);
  const closeTicker = useCallback(() => writeDeviceParams({ ticker: null }), []);

  const toggleWatch = useCallback(
    (symbol: string) => {
      const watching = watchlist.includes(symbol);
      setWatchlist(watching ? watchlist.filter((item) => item !== symbol) : [...watchlist, symbol]);
      return !watching;
    },
    [watchlist]
  );

  const addPriceAlert = useCallback((alert: Omit<PriceAlert, 'id' | 'enabled'>) => {
    const id = nextId.current++;
    setPriceAlerts((list) => [...list, { ...alert, id, enabled: true }]);
    return id;
  }, []);
  const removePriceAlert = useCallback((id: number) => setPriceAlerts((list) => list.filter((item) => item.id !== id)), []);
  const setPriceAlertEnabled = useCallback(
    (id: number, enabled: boolean) => setPriceAlerts((list) => list.map((item) => (item.id === id ? { ...item, enabled } : item))),
    []
  );

  const dismissAlert = useCallback((id: number) => setDismissed((list) => (list.includes(id) ? list : [...list, id])), []);
  const restoreAlerts = useCallback(
    (ids?: number[]) => setDismissed((list) => (ids ? list.filter((id) => !ids.includes(id)) : [])),
    []
  );

  const addMessage = useCallback((message: Omit<ChatMessage, 'id'>) => {
    const id = nextId.current++;
    setMessages((list) => [...list, { ...message, id }]);
  }, []);

  /** End the reply where it stands: whole, or cut short by the visitor. */
  const finishReply = useCallback(
    (cut: boolean) => {
      const current = live.current;
      if (!current) return;
      if (timer.current) clearInterval(timer.current);
      timer.current = null;
      live.current = null;
      const text = cut ? `${current.reply.text.slice(0, current.shown).trimEnd()}…` : current.reply.text;
      // A reply that was cut short makes no claim to confidence or sources.
      addMessage({ role: 'assistant', text, reply: cut ? undefined : current.reply });
      setReplying(null);
    },
    [addMessage]
  );

  const send = useCallback(
    (text: string) => {
      const question = text.trim();
      if (!question || live.current) return;
      addMessage({ role: 'user', text: question });

      const reply = replyFor(question, turn.current++);
      live.current = { reply, shown: 0 };
      setReplying({ reply, shown: '' });

      // With reduced motion the reply arrives whole instead of letter by letter.
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        timer.current = setTimeout(() => finishReply(false), 400);
        return;
      }
      timer.current = setInterval(() => {
        const current = live.current;
        if (!current) return;
        current.shown += 2;
        setReplying({ reply, shown: reply.text.slice(0, current.shown) });
        if (current.shown >= reply.text.length) finishReply(false);
      }, 22);
    },
    [addMessage, finishReply]
  );

  const stopReply = useCallback(() => finishReply(true), [finishReply]);

  const clearMessages = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
    live.current = null;
    setReplying(null);
    setMessages([]);
  }, []);
  const saveInsight = useCallback(() => setSavedInsights((count) => count + 1), []);

  // The app is going away: stop writing.
  useEffect(
    () => () => {
      if (timer.current) clearInterval(timer.current);
    },
    []
  );

  const ask = useCallback(
    (prompt: string) => {
      // One write: the sheet closes and Copilot opens together.
      writeDeviceParams({ ticker: null, tab: 'copilot' });
      send(prompt);
    },
    [send]
  );

  const store = useMemo<MarketStore>(
    () => ({
      tab,
      go,
      ticker,
      openTicker,
      closeTicker,
      watchlist,
      toggleWatch,
      priceAlerts,
      addPriceAlert,
      removePriceAlert,
      setPriceAlertEnabled,
      dismissed,
      dismissAlert,
      restoreAlerts,
      messages,
      replying,
      send,
      stopReply,
      clearMessages,
      savedInsights,
      saveInsight,
      ask,
    }),
    [
      tab,
      go,
      ticker,
      openTicker,
      closeTicker,
      watchlist,
      toggleWatch,
      priceAlerts,
      addPriceAlert,
      removePriceAlert,
      setPriceAlertEnabled,
      dismissed,
      dismissAlert,
      restoreAlerts,
      messages,
      replying,
      send,
      stopReply,
      clearMessages,
      savedInsights,
      saveInsight,
      ask,
    ]
  );

  return <StoreContext.Provider value={store}>{children}</StoreContext.Provider>;
}

/** Urgent market alerts that have not been cleared: the number on the tab. */
export const urgentCount = (dismissed: number[]) =>
  marketAlerts.filter((alert) => alert.priority === 'critical' && !dismissed.includes(alert.id)).length;
