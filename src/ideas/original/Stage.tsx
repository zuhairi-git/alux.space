'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { useMotionLevel } from '@/design-system/space/motion';
import type { StageProps } from '../types';
import { Picture, Sign, TownMap } from './drawings';
import './clarity.css';

type Screen = 'web' | 'mobile';

/** How long one screen takes to become the other. The same as in clarity.css. */
const TURNING = 420;
/** Where the screen counts as clear. */
const CLEAR = 0.97;
/** The slider has five stops, one for each step of the work, and rests on one of them. */
const STOPS = [0, 1, 2, 3, 4] as const;
const LAST = 4;
/**
 * Where on the slider's way each thing goes to its place. Nothing is dismissed, for all of it matters to someone:
 * first every message goes to what it is about, then one action leads and the others wait behind one button, then
 * the offers become one line and the search a sign. On the way to the last stop the order itself comes alive.
 */
const MOVES = {
  driver: 0.07, paid: 0.12, home: 0.17, bell: 0.21,
  extras: [0.33, 0.37, 0.41, 0.45], chosen: 0.47,
  promo: 0.57, upsell: 0.61, aside: 0.62, more: 0.66, offers: 0.68, search: 0.71,
  alive: 0.89,
} as const;

/**
 * Until someone takes the slider it shows what it does by itself: a wait, then from stop to stop with a rest
 * at each, a longer rest at the last, and the way back. All in seconds.
 */
const SHOW = { wait: 2, move: 1.2, rest: 1.1, end: 3.2, back: 1.2 };
const SHOW_LONG = SHOW.wait + LAST * (SHOW.move + SHOW.rest) + SHOW.end + SHOW.back;
/** From 0 to 1, soft at both ends. */
const soft = (t: number) => t * t * (3 - 2 * t);
/** Where the slider is so many seconds into its show, from 0 to 1. */
function showAt(seconds: number): number {
  let t = seconds - SHOW.wait;
  if (t <= 0) return 0;
  const one = SHOW.move + SHOW.rest;
  if (t < LAST * one) return (Math.floor(t / one) + soft(Math.min(1, (t % one) / SHOW.move))) / LAST;
  t -= LAST * one + SHOW.end;
  return t <= 0 ? 1 : 1 - soft(Math.min(1, t / SHOW.back));
}
/** How long the slider takes to come to rest on a stop, in milliseconds. */
const SETTLING = 260;

/** Something that folds away once it is somewhere else, or unfolds where it belongs. Folded, it takes no room. */
function Fold({ gone, kind, children }: { gone: boolean; kind: string; children: ReactNode }) {
  return (
    <div className={`fold fold-${kind}`} data-gone={gone || undefined}>
      <div>
        <div className="fold-in">{children}</div>
      </div>
    </div>
  );
}

/**
 * The order page of a shop on which everything is equally loud, and a slider that gives each thing its place, until
 * the order leads and the rest is where one would look for it. It is a page in a browser or one on a phone, and has a
 * layout for each.
 */
export default function Stage({ words, direction }: StageProps<'original'>) {
  // A wide page starts with the page in a browser, a narrow one with the phone.
  const [screen, setScreen] = useState<Screen>(() => (window.matchMedia('(min-width: 48rem)').matches ? 'web' : 'mobile'));
  /** While one screen becomes the other what is on it is away. */
  const [turning, setTurning] = useState(false);
  const [percent, setPercent] = useState(0);
  /** Once a visitor has taken the slider it is theirs: it shows nothing by itself any more, and asks for nothing. */
  const [taken, setTaken] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  /** How far the show has come, in seconds: it goes on from there when it had to start again. */
  const shown = useRef(0);
  const level = useMotionLevel();
  useEffect(() => {
    const element = root.current;
    if (taken || level === 'still' || !element) return;
    let [frame, last, seen] = [0, 0, false];
    const tick = (now: number) => {
      frame = 0;
      // Away from the screen the show waits where it is.
      if (!seen || document.hidden) return void (last = 0);
      shown.current = (shown.current + (last ? Math.min((now - last) / 1000, 0.05) : 0)) % SHOW_LONG;
      last = now;
      setPercent(Math.round(showAt(shown.current) * 1000) / 10);
      frame = requestAnimationFrame(tick);
    };
    const wake = () => {
      frame ||= requestAnimationFrame(tick);
    };
    const watch = new IntersectionObserver((entries) => {
      seen = entries[entries.length - 1].isIntersecting;
      if (seen) wake();
    }, { threshold: 0.35 });
    watch.observe(element);
    document.addEventListener('visibilitychange', wake);
    return () => {
      cancelAnimationFrame(frame);
      watch.disconnect();
      document.removeEventListener('visibilitychange', wake);
    };
  }, [taken, level]);
  useEffect(() => {
    if (!turning) return;
    const timer = window.setTimeout(() => setTurning(false), TURNING);
    return () => window.clearTimeout(timer);
  }, [turning, screen]);

  /** The slider on its way to rest, once it has been let go. */
  const settling = useRef(0);
  /** The stop it is on its way to, so that a second key press goes on from there. */
  const goal = useRef<number | null>(null);
  useEffect(() => () => cancelAnimationFrame(settling.current), []);
  const take = () => {
    cancelAnimationFrame(settling.current);
    goal.current = null;
    setTaken(true);
  };
  const settle = (from: number, stop: number) => {
    const to = (stop / LAST) * 100;
    if (level === 'still') return setPercent(to);
    goal.current = stop;
    const start = performance.now();
    const move = (now: number) => {
      const done = Math.min(1, Math.max(0, now - start) / SETTLING);
      setPercent(from + (to - from) * soft(done));
      if (done < 1) settling.current = requestAnimationFrame(move);
      else goal.current = null;
    };
    settling.current = requestAnimationFrame(move);
  };

  const clear = percent / 100;
  const past = (place: number) => clear >= place;
  const step = Math.round(clear * LAST);
  const { screen: say, order, news, around, steps } = words;
  const note = step < LAST ? words.notes[step] : words.done;

  return (
    <div ref={root} className="clarity" data-turning={turning || undefined} data-alive={past(MOVES.alive) || undefined} style={{ '--clear': clear } as CSSProperties}>
      <div className="clarity-frames" role="group" aria-label={words.choose}>
        {(['web', 'mobile'] as const).map((one) => (
          <button
            key={one}
            type="button"
            aria-pressed={one === screen}
            onClick={() => {
              if (one === screen) return;
              setScreen(one);
              setTurning(true);
            }}
          >
            <Sign of={one} />
            {words.frames[one]}
          </button>
        ))}
      </div>
      <div className="clarity-frame" data-frame={screen}>
        <div className="clarity-chrome" aria-hidden="true"><i /><i /><i /></div>
        <div className="clarity-screen">
          {/* Everything but what the page has to say is decoration here: a screen reader gets the three lines that matter. */}
          <div aria-hidden="true">
            <Fold kind="driver" gone={past(MOVES.driver)}>
              <b>!</b>
              <span>{news.driver}</span>
            </Fold>
            <Fold kind="paid" gone={past(MOVES.paid)}>
              <Sign of="check" />
              <span>{news.paid}</span>
              <span>{order.sum}</span>
            </Fold>
            <div className="shop-bar">
              <span className="shop-mark" />
              <span className="shop-nav">
                {around.nav.map((name) => <span key={name}>{name}</span>)}
              </span>
              <span className="shop-search" data-small={past(MOVES.search) || undefined}>
                <Sign of="search" />
                <span>{around.search}</span>
              </span>
              {/* The three messages stay in the bell, wherever else they are. It only stops shouting. */}
              <span className="shop-me" data-calm={past(MOVES.bell) || undefined}>
                <Sign of="bell" />
                <b>{news.count}</b>
              </span>
              <span className="shop-me"><Sign of="person" /></span>
            </div>
          </div>
          <div className="shop-page">
            <div className="shop-order">
              <div className="shop-aside" aria-hidden="true" data-gone={past(MOVES.aside) || undefined}>
                <Fold kind="promo" gone={past(MOVES.promo)}>
                  <em>{around.fresh}</em>
                  <strong>{around.promo}</strong>
                </Fold>
                <Fold kind="upsell" gone={past(MOVES.upsell)}>
                  <strong>{around.upsell}</strong>
                </Fold>
              </div>
              <div className="shop-map" aria-hidden="true">
                <TownMap />
                <span className="map-chip" data-here={past(MOVES.driver) || undefined}>
                  <i />
                  {past(MOVES.alive) ? news.next : news.driver}
                </span>
              </div>
              <div className="shop-main">
                <p className="shop-title">{say.title}</p>
                <p className="shop-body">{say.body}</p>
                <div className="shop-actions">
                  <span className="shop-action" data-chosen={past(MOVES.chosen) || undefined}>
                    {say.action}
                    <Sign of="arrow" />
                  </span>
                  <span className="shop-extra shop-home" aria-hidden="true" data-gone={!past(MOVES.home) || undefined}>
                    {news.home}
                  </span>
                  {around.extras.map((extra, at) => (
                    <span key={extra} className="shop-extra" aria-hidden="true" data-gone={past(MOVES.extras[at]) || undefined}>
                      {extra}
                    </span>
                  ))}
                  <span className="shop-extra shop-rest" aria-hidden="true" data-gone={!past(MOVES.chosen) || undefined}>
                    <Sign of="dots" />
                  </span>
                </div>
                <div className="shop-things" aria-hidden="true">
                  <b>{order.heading}</b>
                  {(['lamp', 'cup'] as const).map((thing, at) => (
                    <span key={thing}>
                      <Picture of={thing} />
                      <span>{order.things[at]}</span>
                      <span>{order.prices[at]}</span>
                    </span>
                  ))}
                  <strong>
                    <span>{order.total}</span>
                    <em data-here={past(MOVES.paid) || undefined}><Sign of="check" />{news.paid}</em>
                    <span>{order.sum}</span>
                  </strong>
                </div>
              </div>
            </div>
            <div aria-hidden="true">
              <Fold kind="more" gone={past(MOVES.more)}>
                <b>{around.more}</b>
                <div>
                  {(['vase', 'chair', 'clock'] as const).map((thing, at) => (
                    <span key={thing}><Picture of={thing} />{around.others[at]}</span>
                  ))}
                </div>
              </Fold>
              <Fold kind="offers" gone={!past(MOVES.offers)}>
                <span>{around.offers}</span>
                <Sign of="next" />
              </Fold>
            </div>
          </div>
          <div className="shop-asks" aria-hidden="true" data-gone={past(MOVES.home) || undefined}>
            <span>{news.home}</span>
            <b>{news.answer}</b>
          </div>
        </div>
      </div>
      <div className="clarity-slider">
        <div className="clarity-track">
          {/* The stops. A dot, its name and the knob that rests on it have the same middle. */}
          <span className="clarity-stops" aria-hidden="true">
            {STOPS.map((at) => (
              <span key={at} style={{ '--at': at / LAST } as CSSProperties} data-now={at === step || undefined} data-past={at / LAST <= clear || undefined}>
                <i />
                <b>{steps[at]}</b>
              </span>
            ))}
          </span>
          <input
            className="clarity-range"
            type="range"
            min={0}
            max={100}
            step="any"
            value={percent}
            aria-label={words.slider}
            aria-valuetext={clear >= CLEAR ? words.to : `${steps[step]}: ${note}`}
            onPointerDown={take}
            onPointerUp={(event) => {
              const from = Number(event.currentTarget.value);
              settle(from, Math.round((from / 100) * LAST));
            }}
            // The arrow keys go from stop to stop.
            onKeyDown={(event) => {
              const way = { ArrowUp: 1, ArrowDown: -1, ArrowRight: direction, ArrowLeft: -direction }[event.key];
              if (!way) return;
              event.preventDefault();
              const at = goal.current ?? step;
              take();
              settle(percent, Math.min(LAST, Math.max(0, at + way)));
            }}
            onChange={(event) => {
              take();
              setPercent(Number(event.target.value));
            }}
          />
          {/* The knob. It says that it can be dragged and beckons, until it has been. */}
          <span className="clarity-knob" aria-hidden="true" data-taken={taken || undefined}>
            <span>
              <svg viewBox="0 0 8 12"><path d="M6 2 2 6l4 4" /></svg>
              <b>{words.drag}</b>
              <i />
              <svg viewBox="0 0 8 12"><path d="M2 2l4 4-4 4" /></svg>
            </span>
          </span>
        </div>
      </div>
      <p key={step} className="clarity-note" aria-hidden="true">{note}</p>
      <p className="sr-only" role="status">{clear >= CLEAR ? words.done : ''}</p>
    </div>
  );
}
