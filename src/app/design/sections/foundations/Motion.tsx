'use client';

import React, { useState } from 'react';
import Button from '@/components/ui/Button';
import Toggle from '@/components/ui/Toggle';
import { setMotionPreference, useMotionLevel, type MotionLevel } from '@/design-system/space/motion';
import CopyName from '../../shared/CopyName';
import { Shelf, Note, Part, Terms } from '../../shared/Samples';
import Usage from '../../shared/Usage';

const LEVELS: { level: MotionLevel; name: string; text: string }[] = [
  { level: 'full', name: 'Full', text: 'Scenes follow the scroll, layer by layer. The view leans a little with the mouse, a lamp pulses and mist drifts.' },
  { level: 'light', name: 'Light', text: 'The same walk with fewer layers. A slow device steps down to this level by itself.' },
  { level: 'still', name: 'Still', text: 'Nothing moves. Every page is laid out again without the walk, with all its words and pictures in order.' },
];

const DURATIONS = [
  { token: '--duration-fast', use: 'A change of colour.' },
  { token: '--duration-normal', use: 'Something small that opens or closes.' },
  { token: '--duration-slow', use: 'Something that arrives.' },
  { token: '--duration-glacial', use: 'A picture that fades in.' },
];

const EASINGS = [
  { token: '--ease-out', use: 'Answers to a pointer: quick at first, then calm.' },
  { token: '--ease-standard', use: 'From one place to another.' },
  { token: '--ease-gentle', use: 'Something large that comes to rest.' },
];

/** A lantern on a wire. It goes to the other end with the duration and the easing of a token. */
function Lantern({ token, use, there, easing }: { token: string; use: string; there: boolean; easing?: boolean }) {
  return (
    <li>
      <span
        className="guide-lantern"
        data-there={there || undefined}
        style={{
          transitionDuration: `var(${easing ? '--duration-glacial' : token})`,
          transitionTimingFunction: `var(${easing ? token : '--ease-standard'})`,
        }}
        aria-hidden="true"
      />
      <CopyName name={token} />
      <span className="type-ui-body text-quiet">{use}</span>
    </li>
  );
}

export default function MotionSection() {
  const level = useMotionLevel();
  const [there, setThere] = useState(false);

  return (
    <>
      <div className="guide-levels">
        <ol>
          {LEVELS.map(({ level: id, name, text }) => (
            <li key={id} data-now={id === level || undefined}>
              <h2 className="type-h2">{name}</h2>
              <p className="type-body mt-2">{text}</p>
              {id === level && <p className="type-ui-label mt-3 text-[var(--primary)]">This is what you have now</p>}
            </li>
          ))}
        </ol>
        <Toggle label="Motion" checked={level !== 'still'} onChange={setMotionPreference} />
      </div>
      <Note className="mt-10">
        <p>
          The switch is in the header of every page. Without a choice the site follows the setting of your device. Your answer
          is kept on this device and is there before the first paint.
        </p>
      </Note>

      <Part title="Time">
        <Shelf className="guide-wires">
          <ul>
            {DURATIONS.map((duration) => (
              <Lantern key={duration.token} there={there} {...duration} />
            ))}
          </ul>
          <ul>
            {EASINGS.map((easing) => (
              <Lantern key={easing.token} there={there} easing {...easing} />
            ))}
          </ul>
          <Button variant="secondary" className="justify-self-start" onClick={() => setThere(!there)} disabled={level === 'still'}>
            {there ? 'Send them back' : 'Send the lanterns'}
          </Button>
        </Shelf>
      </Part>

      <Part title="What moves">
        <Terms
          terms={[
            { name: 'You do', text: 'Scrolling is the walk. It stays the browser’s own: the page only reads where you are and never takes the wheel from you.' },
            { name: 'The door', text: 'It gives a little when you reach for it, and opens before you walk through.' },
            { name: 'A line, under a word', text: 'It runs along the baseline when you point at a link, and stays under the page you are on.' },
            { name: 'The opening of a page', text: 'It comes a little nearer while you scroll away from it.' },
            { name: 'Air, water and light', text: 'Very slowly, by themselves, and only while you can see them.' },
            { name: 'Never the words', text: 'Text does not fly in, fade in on scroll or wait for anything. It is there when the page is there.' },
          ]}
        />
        <Usage
          code={`/* Movement exists only where the visitor has it. Only transform and opacity. */
html:is([data-motion='full'], [data-motion='light']) .lamp { animation: pulse 2.6s infinite alternate; }

// In React
const level = useMotionLevel();                 // 'full', 'light' or 'still'
useScrollProgress(ref, (progress) => {          // null at the still level
  ref.current.style.transform = progress ? \`scale(\${1 + progress * 0.1})\` : '';
});`}
        />
      </Part>
    </>
  );
}
