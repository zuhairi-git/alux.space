'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import CopyName from '../../shared/CopyName';
import { Note, Part, Sample, Samples } from '../../shared/Samples';
import Usage from '../../shared/Usage';

const DURATIONS = [
  ['--duration-fast', '150ms', 'A change of colour.'],
  ['--duration-normal', '300ms', 'Something small that opens or closes.'],
  ['--duration-slow', '500ms', 'Something that arrives on the page.'],
  ['--duration-glacial', '1000ms', 'A picture that fades in. Rarely the right choice.'],
];

const EASINGS = [
  ['--ease-out', 'cubic-bezier(0.22, 1, 0.36, 1)', 'The highlighter, and everything that answers a pointer.'],
  ['--ease-standard', 'cubic-bezier(0.4, 0, 0.2, 1)', 'Something that moves from one place to another.'],
  ['--ease-gentle', 'cubic-bezier(0.16, 1, 0.3, 1)', 'Something large that comes to rest slowly.'],
];

/** Runs a bar across the row with the duration or the easing of a token. */
function Track({ duration, easing, there }: { duration: string; easing: string; there: boolean }) {
  return (
    <span aria-hidden="true" className="block h-5 w-full bg-fill">
      <span
        className="block h-full bg-foreground transition-[inline-size] motion-reduce:transition-none"
        style={{
          inlineSize: there ? '100%' : '1.25rem',
          transitionDuration: `var(${duration})`,
          transitionTimingFunction: `var(${easing})`,
        }}
      />
    </span>
  );
}

function Tokens({ tokens, kind }: { tokens: string[][]; kind: 'duration' | 'easing' }) {
  const [there, setThere] = useState(false);
  return (
    <>
      <Button variant="secondary" size="sm" className="mb-6" onClick={() => setThere(!there)}>
        Play
      </Button>
      <ul className="ruled-list">
        {tokens.map(([token, value, use]) => (
          <li key={token} className="grid items-center gap-x-8 gap-y-1 py-3 lg:grid-cols-[12rem_18rem_minmax(0,1fr)]">
            <CopyName name={token} />
            <span className="type-ui-data">{value}</span>
            <span className="grid gap-2">
              <Track
                there={there}
                duration={kind === 'duration' ? token : '--duration-glacial'}
                easing={kind === 'easing' ? token : '--ease-out'}
              />
              <span className="type-ui-body">{use}</span>
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}

export default function MotionSection() {
  const [marked, setMarked] = useState(false);
  const [filled, setFilled] = useState(false);

  return (
    <>
      <Samples>
        <Sample name="The sweep" note="250ms. The highlighter runs under a word that is pointed at, and stays under the current one.">
          <button type="button" aria-pressed={marked} onClick={() => setMarked(!marked)} className="type-h2 cursor-pointer text-start">
            <span className="mark-sweep">Press to mark</span>
          </button>
        </Sample>
        <Sample name="The filled row" note="350ms. A row fills while it opens.">
          <button
            type="button"
            aria-pressed={filled}
            onClick={() => setFilled(!filled)}
            className="mark-fill type-h2 rule-t rule-b block w-full cursor-pointer px-4 py-4 text-start"
          >
            Press to fill
          </button>
        </Sample>
        <Sample name="On arrival" note="500ms, once. Only the first marked phrase of a page.">
          <p className="type-body">
            Shown under{' '}
            <Link href="/design?s=highlighter" className="link">
              Highlighter
            </Link>
            .
          </p>
        </Sample>
      </Samples>

      <Part title="Durations">
        <Tokens tokens={DURATIONS} kind="duration" />
      </Part>
      <Part title="Easings">
        <Tokens tokens={EASINGS} kind="easing" />
      </Part>

      <Part title="What does not move">
        <Note className="mb-10">
          <p>
            Nothing rises, scales or glows under the pointer, nothing pulses, and text does not fade in while the page is
            scrolled.
          </p>
          <p>
            A visitor who has asked their system for less motion gets none: the highlighter appears at once and rows open
            at once. Every new transition needs <code>motion-reduce:transition-none</code>, or the same rule in CSS.
          </p>
        </Note>
        <Usage
          title="In JavaScript"
          code={`import { transition } from '@/design-system';

// framer-motion, only where CSS cannot do it. SmoothMotionProvider follows the
// visitor's motion setting.
<m.div animate={{ opacity: 1 }} transition={transition.enter} />`}
        />
      </Part>
    </>
  );
}
