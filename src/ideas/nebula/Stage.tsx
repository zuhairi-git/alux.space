'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { LiveRegion } from '@/components/ui/LiveRegion';
import { useMotionLevel } from '@/design-system/space/motion';
import type { StageProps } from '../types';
import { useVoices } from './useVoices';
import { LARGEST, SIZES } from './voices';
import './voices.css';

/** How long the dots need until the last one stands still. */
const ARRIVED = 2000;
const share = (size: number) => ({ '--share': size / LARGEST }) as CSSProperties;

/** Three hundred voices, and four questions that put them in order. The words are in the page; the canvas has only the dots. */
export default function Stage({ words, direction }: StageProps<'nebula'>) {
  const [question, setQuestion] = useState(0);
  const [pointed, setPointed] = useState<number | null>(null);
  const [news, setNews] = useState('');
  const canvas = useRef<HTMLCanvasElement>(null);
  const still = useMotionLevel() === 'still';
  useVoices(canvas, question, pointed, direction);

  const because = words.because.replace('{{count}}', String(LARGEST));
  // What each answer looks like, for someone who does not see the dots. The site writes its figures in Latin digits everywhere.
  const told = [
    words.hint,
    `${words.themes.join('. ')}.`,
    `${words.themes.map((theme, index) => `${theme}: ${SIZES[index]}`).join('. ')}.`,
    `${words.answer} ${because}`,
  ];
  const [asked, setAsked] = useState(0);
  const message = told[question];
  useEffect(() => {
    if (!asked) return;
    const timer = setTimeout(() => setNews(message), still ? 0 : ARRIVED);
    return () => clearTimeout(timer);
  }, [asked, message, still]);

  const ask = (index: number) => {
    setAsked((times) => times + 1);
    setPointed(null);
    setNews('');
    setQuestion(index);
  };
  const point = (theme: number) => ({
    onPointerEnter: (event: React.PointerEvent) => event.pointerType === 'mouse' && setPointed(theme),
    onPointerLeave: () => setPointed(null),
  });

  return (
    <div className="voices">
      <div className="voices-top">
        <div className="voices-ask" role="group" aria-label={words.ask}>
          {words.questions.map((text, index) => (
            <button key={text} type="button" aria-pressed={index === question} onClick={() => ask(index)}>
              <span className="mark-sweep">{text}</span>
            </button>
          ))}
        </div>
        <p className="voices-note">{words.note}</p>
      </div>
      <div className="voices-field">
        <canvas ref={canvas} className="idea-canvas" aria-hidden="true" />
        <p className="voices-view" data-shown={question === 0 || undefined}>
          <span className="sr-only">{words.hint}</span>
        </p>
        <ul className="voices-view voices-themes" data-shown={question === 1 || undefined}>
          {words.themes.map((theme, index) => (
            <li key={theme} style={share(SIZES[index])} {...point(index)}>
              <span data-slot="cluster" />
              <span data-words>{theme}</span>
            </li>
          ))}
        </ul>
        <ol className="voices-view voices-ranks" data-shown={question === 2 || undefined}>
          {words.themes.map((theme, index) => (
            <li key={theme} style={share(SIZES[index])} {...point(index)}>
              <span data-words>{theme}</span>
              <span className="voices-bar">
                <span data-slot="row" />
                <span className="voices-count">{SIZES[index]}</span>
              </span>
            </li>
          ))}
        </ol>
        <div className="voices-view voices-answer" data-shown={question === 3 || undefined}>
          <span data-slot="ring" />
          <div data-words>
            <p className="voices-said">{words.answer}</p>
            <p className="voices-because">{because}</p>
          </div>
          <span data-slot="queue" />
        </div>
      </div>
      <LiveRegion message={news} />
    </div>
  );
}
