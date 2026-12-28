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
 * Where on the slider's way each thing leaves the page, so that at every stop it has done what the step says:
 * first what interrupts goes, then what sells, then the choices nobody needs, then what only fills the page.
 * On the way to the last stop the order itself comes alive.
 */
const LEAVES = {
  cookies: 0.05, alert: 0.09, badge: 0.12,
  promo: 0.15, upsell: 0.175, aside: 0.19, more: 0.225,
  extras: [0.39, 0.42, 0.45, 0.475], chosen: 0.49,
  search: 0.67, nav: 0.71,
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

/** Something that is on the screen for no good reason. It gives up its room when it leaves, and takes it back when it returns. */
function Noise({ gone, kind, children }: { gone: boolean; kind: string; children: ReactNode }) {
  return (
    <div className={`noise noise-${kind}`} data-gone={gone || undefined}>
      <div>
        <div className="noise-in">{children}</div>
      </div>
    </div>
  );
}

/**
 * The order page of a shop with everything on it that such pages collect, and a slider that takes it away again,
 * until only the order is left. It is a page in a browser or one on a phone, and has a layout for each.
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
  const { screen: say, order, noise, steps } = words;
  const note = step < LAST ? words.notes[step] : words.done;

  return (
    <div ref={root} className="clarity" data-turning={turning || undefined} data-alive={past(LEAVES.alive) || undefined} style={{ '--clear': clear } as CSSProperties}>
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
            <Noise kind="alert" gone={past(LEAVES.alert)}>
              <b>!</b>
              <span>{noise.alert}</span>
              <i>×</i>
            </Noise>
            <div className="shop-bar">
              <span className="shop-mark" />
              <Noise kind="nav" gone={past(LEAVES.nav)}>
                {noise.nav.map((name) => <span key={name}>{name}</span>)}
              </Noise>
              <Noise kind="search" gone={past(LEAVES.search)}>
                <Sign of="search" />
                <span>{noise.search}</span>
              </Noise>
              <span className="shop-me" data-quiet={past(LEAVES.badge) || undefined}>
                <Sign of="bell" />
                <b>9+</b>
              </span>
              <span className="shop-me"><Sign of="person" /></span>
            </div>
          </div>
          <div className="shop-page">
            <div className="shop-order">
              <div className="shop-aside" aria-hidden="true" data-gone={past(LEAVES.aside) || undefined}>
                <Noise kind="promo" gone={past(LEAVES.promo)}>
                  <em>{noise.fresh}</em>
                  <strong>{noise.promo}</strong>
                </Noise>
                <Noise kind="upsell" gone={past(LEAVES.upsell)}>
                  <strong>{noise.upsell}</strong>
                </Noise>
              </div>
              <div className="shop-map" aria-hidden="true">
                <TownMap />
              </div>
              <div className="shop-main">
                <p className="shop-title">{say.title}</p>
                <p className="shop-body">{say.body}</p>
                <div className="shop-actions">
                  <span className="shop-action" data-chosen={past(LEAVES.chosen) || undefined}>
                    {say.action}
                    <Sign of="arrow" />
                  </span>
                  {noise.extras.map((extra, at) => (
                    <span key={extra} className="shop-extra" aria-hidden="true" data-gone={past(LEAVES.extras[at]) || undefined}>
                      {extra}
                    </span>
                  ))}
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
                  <strong><span>{order.total}</span><span>{order.sum}</span></strong>
                </div>
              </div>
            </div>
            <div aria-hidden="true">
              <Noise kind="more" gone={past(LEAVES.more)}>
                <b>{noise.more}</b>
                <div>
                  {(['vase', 'chair', 'clock'] as const).map((thing, at) => (
                    <span key={thing}><Picture of={thing} />{noise.others[at]}</span>
                  ))}
                </div>
              </Noise>
            </div>
          </div>
          <div className="shop-cookies" aria-hidden="true" data-gone={past(LEAVES.cookies) || undefined}>
            <span>{noise.cookies}</span>
            <b>{noise.accept}</b>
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
