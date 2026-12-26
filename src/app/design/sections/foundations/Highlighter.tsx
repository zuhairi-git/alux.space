'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import Mark from '@/components/ui/Mark';
import { marked } from '@/utils/marked';
import { Note, Part, Sample, Samples } from '../../shared/Samples';
import Usage from '../../shared/Usage';
import WorldScope from '../../shared/WorldScope';

const SENTENCE = 'Most of a page is ink on paper. ==One phrase is marked==, and the reader sees it first.';

function OnArrival() {
  const [run, setRun] = useState(0);
  return (
    <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
      <p className="type-h2" key={run}>
        The stroke is <Mark animate>drawn once</Mark>
      </p>
      <Button variant="tertiary" size="sm" onClick={() => setRun(run + 1)}>
        Draw it again
      </Button>
    </div>
  );
}

function OpenRow() {
  const [open, setOpen] = useState(true);
  return (
    <div className="rule-t rule-b">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="mark-fill flex w-full cursor-pointer items-center justify-between gap-6 px-4 py-3 text-start"
      >
        <span className="type-h3">
          <span className={open ? '' : 'mark-sweep'}>The open row</span>
        </span>
        <Icon name={open ? 'horizontal_rule' : 'add'} size="lg" />
      </button>
      {open && <p className="type-body px-4 pt-3 pb-5">What is inside it stands on paper, under the filled row.</p>}
    </div>
  );
}

const CHOICES = ['Problem', 'Decision', 'Outcome'];

function CurrentWord() {
  const [current, setCurrent] = useState('Decision');
  return (
    <div className="flex flex-wrap gap-x-8 gap-y-2">
      {CHOICES.map((choice) => (
        <button
          key={choice}
          type="button"
          aria-pressed={choice === current}
          onClick={() => setCurrent(choice)}
          className="type-h4 min-h-11 cursor-pointer"
        >
          <span className="mark-sweep">{choice}</span>
        </button>
      ))}
    </div>
  );
}

export default function HighlighterSection() {
  return (
    <>
      <Samples>
        <Sample name="A phrase" note="The part of a sentence that has to be remembered. One in a paragraph at most.">
          <p className="type-statement max-w-[20ch]">{marked(SENTENCE)}</p>
        </Sample>
        <Sample name="On arrival" note="Only the first marked phrase of a page may draw itself.">
          <OnArrival />
        </Sample>
        <Sample name="Under the pointer" note="Every link, button and row title answers with the same stroke. Point at one, or reach it with the Tab key.">
          <p className="type-h3 flex flex-wrap gap-x-8 gap-y-2">
            <Link href="/design">
              <span className="mark-sweep">A name in a list</span>
            </Link>
            <Link href="/design" className="link">
              A link in a text
            </Link>
          </p>
        </Sample>
        <Sample name="The current item" note="It stays marked while it is the current, pressed or selected one. The mark follows the ARIA state, so the two always agree.">
          <CurrentWord />
        </Sample>
        <Sample name="The open row" note="A whole row is filled while it is open, or when it holds the decision.">
          <OpenRow />
        </Sample>
        <Sample name="Light and dark" note="The yellow is the same. On dark paper it covers the whole letter, because the text on it is black.">
          <div className="grid sm:grid-cols-2">
            {(['light', 'dark'] as const).map((appearance) => (
              <WorldScope key={appearance} world="original" appearance={appearance} className="bg-background p-6 text-foreground">
                <p className="type-h2 font-normal">
                  Paper, ink and <Mark>one yellow</Mark>
                </p>
              </WorldScope>
            ))}
          </div>
        </Sample>
        <Sample name="Right to left" note="In Arabic and Persian the stroke starts from the right.">
          <p lang="ar" dir="rtl" className="type-h2 font-normal">
            {marked('الصفحة حبر على ورق، و==عبارة واحدة مظللة==.')}
          </p>
        </Sample>
      </Samples>

      <Part title="When to mark">
        <Note className="mb-10">
          <p>
            Mark who, the outcome, the open row, the decision and the current item. If everything on a page is marked,
            nothing is.
          </p>
          <p>In a tool it also shows a value that was chosen: the part of a slider that is filled, a switch that is on.</p>
          <p>Do not use yellow for a background, a divider, an icon, a chart that has no main line, or to fill a gap.</p>
          <p>
            In a text that is translated, put the marks in the string: each language marks its own phrase. Use{' '}
            <code>stripMarks()</code> where the same string becomes a page title, a label or an alternative text.
          </p>
        </Note>
        <Usage
          code={`import Mark from '@/components/ui/Mark';
import { marked, stripMarks } from '@/utils/marked';

<p>I turned <Mark>11 roadmaps into one</Mark>.</p>
<p>{marked('I turned ==11 roadmaps into one==.')}</p>
<Heading level={1} size="statement">{marked(t.statement, { animate: true })}</Heading>

// A word that is marked under the pointer, and stays marked while it is current
<Link href={href} aria-current={current ? 'page' : undefined}>
  <span className="mark-sweep">{name}</span>
</Link>

// A row that is filled while it is open
<button className="mark-fill" aria-expanded={open}>…</button>`}
        />
      </Part>
    </>
  );
}
