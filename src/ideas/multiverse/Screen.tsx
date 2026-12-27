import { memo } from 'react';
import type { Sample } from '../types';
import Clock from './Clock';

type Props = { sample: Sample; lang?: string; flow: 'ltr' | 'rtl' };

const roles = ['title', 'body', 'action'] as const;
const split = (text: string) => text.split(/\s+/).filter(Boolean);

/**
 * The screen, three times. `plan` is laid out by the browser and never seen; useSeam reads where
 * everything ended up and puts the parts of the other two, structure and look, in exactly those places.
 */
function Screen({ sample, lang, flow }: Props) {
  return (
    <div className="seam-screen" aria-hidden="true" lang={lang}>
      <div className="plan" dir={flow}>
        <div className="plan-panel" data-plan="panel">
          <div className="plan-bar">
            <i data-plan="mark" />
            <i data-plan="menu" />
          </div>
          <div className="plan-picture" data-plan="picture"><i data-plan="clock" /></div>
          <div className="plan-text" data-plan="plate">
            <i data-plan="queue" />
            {roles.map((role) => (
              <div key={role} className={`plan-${role} say-${role}`} data-plan={role} dir="auto">
                {split(sample[role]).map((word, index) => (
                  <span key={index}>
                    {index > 0 && ' '}
                    <span className="plan-word"><i />{word}</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      <Layer kind="look" sample={sample} flow={flow} />
      <Layer kind="bones" sample={sample} flow={flow} />
    </div>
  );
}

/** Everything in a layer is placed by hand from the left, whatever the script; only the words have a direction. */
function Layer({ kind, sample, flow }: { kind: 'look' | 'bones'; sample: Sample; flow: Props['flow'] }) {
  return (
    <div className={`layer ${kind}`} dir="ltr">
      <div className="panel" data-part="panel" />
      <div className="picture" data-part="picture">
        {kind === 'bones' && (
          <svg className="cross" viewBox="0 0 10 10" preserveAspectRatio="none"><path d="M0 0L10 10M10 0L0 10" /></svg>
        )}
        <div className="clock" data-part="clock"><Clock bare={kind === 'bones'} /></div>
      </div>
      <div className="plate" data-part="plate" />
      <svg className="mark" data-part="mark" viewBox="-12 -12 24 24"><path d="M-1-8A8 8 0 0 0-1 8Z" /><path d="M1-4A8 8 0 0 1 1 12Z" /></svg>
      <div className="menu" data-part="menu"><i /><i /></div>
      <div className="queue" data-part="queue" dir={flow}><i /><i /><i /><i /><i /></div>
      {roles.map((role) => <div key={role} className={role} data-part={role} />)}
      {roles.map((role) => split(sample[role]).map((word, index) => (
        <span key={`${role}${index}`} className={`word say-${role}`} data-role={role} dir="auto"><i />{word}</span>
      )))}
    </div>
  );
}

export default memo(Screen);
