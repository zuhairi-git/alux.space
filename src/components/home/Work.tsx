'use client';

import { useRef } from 'react';
import Link from 'next/link';
import ArrowLink from '@/components/ui/ArrowLink';
import type { HomeLocaleCopy } from '@/data/homeCopy';
import { ease } from '@/design-system/space/camera';
import { clearPlace } from '@/design-system/space/place';
import Scene from '@/design-system/space/Scene';
import { Stop, useWalkStep } from '@/design-system/space/walk';
import { useAnalyticsTracking } from '../../../seo/AnalyticsProvider';
import { approach } from './approach';
import { LOOK, MOMENT, plans } from './plans';

export type WorkEntry = { slug: string; title: string; line: string; href: string };

/** Stop 2. You are outside and look up: the works stand on the sky, line by line. */
export default function Work({
  copy,
  entries,
  marker,
  action,
  all,
}: {
  copy: HomeLocaleCopy['work'];
  entries: readonly WorkEntry[];
  marker: string;
  /** What each line leads to. */
  action: string;
  all: { label: string; href: string };
}) {
  const { trackEvent } = useAnalyticsTracking();
  const heading = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLDivElement>(null);
  const lines = useRef<(HTMLElement | null)[]>([]);

  useWalkStep((position, mode, direction) => {
    const pin = field.current;
    if (position === null || mode === 'flow' || !pin || !heading.current) {
      clearPlace(heading.current, ...lines.current);
      pin?.style.removeProperty('--near');
      return;
    }
    const { read, until } = plans[mode].stops.work;
    const look = LOOK.work[mode];
    const leaving = ease(until + 2, until + 34, position);
    const near = Math.min(ease(read - 46, read - 18, position), 1 - ease(until, until + 20, position));
    pin.style.setProperty('--near', near.toFixed(3));
    approach(heading.current, pin, {
      scale: 1 + leaving * 0.12,
      opacity: near,
      look,
      direction,
    });
    // The lines come out of the haze one after another, each from further away than the last.
    lines.current.forEach((line, index) => {
      const arriving = 1 - ease(read - 62 + index * 6, read - 22 + index * 4, position);
      const passing = ease(until + index * 3, until + 32 + index * 3, position);
      approach(line, pin, {
        scale: 1 / (1 + arriving * (1.5 + index * 0.35) - passing * 0.4),
        look,
        direction,
        opacity: Math.min(ease(read - 54 + index * 6, read - 28 + index * 4, position), 1 - ease(0.1, 0.75, passing)),
      });
    });
  });

  return (
    <Stop
      name="work"
      id="work"
      marker={marker}
      className="home-work"
      scene={
        <div className="stop-scene">
          <Scene camera={{ x: 0, y: 0, z: 2, tilt: LOOK.work.wide, pan: 0.06, story: MOMENT.work }} />
        </div>
      }
    >
      <div className="stop-field" ref={field}>
        <div className="stop-heading" ref={heading} data-fit="heading">
          <p className="home-eyebrow">{copy.eyebrow}</p>
          <h2 className="home-title">{copy.title}</h2>
          <p className="home-line">{copy.line}</p>
        </div>
        <ol className="home-index" data-fit="panel">
          {entries.map(({ slug, title, line, href }, index) => (
            <li
              key={slug}
              ref={(element) => {
                lines.current[index] = element;
              }}
            >
              <Link href={href} className="home-index-line" onClick={() => trackEvent('portfolio_click', 'home', slug)}>
                <span className="home-number" aria-hidden="true">
                  {index + 1}
                </span>
                <h3>
                  <bdi>{title}</bdi>
                </h3>
                <p>{line}</p>
                <span className="home-index-action">
                  {action}
                  <svg className="quiet-link__arrow" viewBox="0 0 29 14" aria-hidden="true">
                    <path d="M0 7h27.5M21.5 1l6 6-6 6" />
                  </svg>
                </span>
              </Link>
            </li>
          ))}
          <li
            className="home-all"
            ref={(element) => {
              lines.current[entries.length] = element;
            }}
          >
            <ArrowLink href={all.href}>{all.label}</ArrowLink>
          </li>
        </ol>
      </div>
    </Stop>
  );
}
