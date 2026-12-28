'use client';

import React from 'react';
import words from '@/ideas/words/en';
import enCatalog from '@/locales/en/common.json';
import { WORLDS } from '@/worlds/registry';
import type { WorldId } from '@/worlds/types';
import { Part, Terms } from '../../shared/Samples';
import Usage from '../../shared/Usage';
import WorldIdea from '../../shared/WorldIdea';

/** What a visitor understands after playing. */
const MEANING: Record<WorldId, string> = {
  original: 'A screen on which everything shouts is put in order, one step of the work at a time. Nothing is dismissed: each thing finds its place.',
  nebula: 'Many voices find an order when you ask them better questions, and the order leads to one decision.',
  multiverse: 'One thought can wear any look. That is what a design system is for.',
  trisolaris: 'People, business and technology pull on every product. A product owner keeps them in balance.',
};

export default function IdeasSection() {
  return (
    <>
      <WorldIdea />

      <Part title="Four worlds, four ideas">
        <Terms
          terms={WORLDS.map(({ id }) => ({
            name: words[id].title,
            text: `${enCatalog.worlds[id].name}. ${MEANING[id]}`,
          }))}
        />
      </Part>

      <Part title="Rules">
        <Terms
          terms={[
            { name: 'The graphic is the content', text: 'It says something about the work. A drawing that only fills the space behind words is left out.' },
            { name: 'You do something, and it answers', text: 'One thing to pull, ask, drag or balance. You understand it with your hands before you read about it.' },
            { name: 'Drawn in code', text: 'No picture is loaded. The drawing is sharp at any size and takes the colours of the world, by day and by night.' },
            { name: 'It rests', text: 'Nothing is drawn while nothing moves, or while it is off the screen.' },
            { name: 'For every hand', text: 'It works with a mouse, a finger, a pen and the keyboard, and it says in words what has happened.' },
            { name: 'Without motion', text: 'It shows the result at once and leaves out the way there.' },
          ]}
        />
        <Usage
          code={`import Idea from '@/ideas/Idea';
import Sketch from '@/ideas/Sketch';
import { ideaWords } from '@/ideas/words';

// On the server, so a page only gets its own language
<Idea words={ideaWords(locale)} direction={1} />   // -1 on a page that runs from right to left

// The finished idea, small and silent. It fills its box
<Sketch />                      // the current world
<Sketch world="trisolaris" />   // or another one, inside data-world="trisolaris"

/* src/ideas/<world>/index.ts */
export { default as Stage } from './Stage';   // the one you play with
export { sketch } from './sketch';            // the small one`}
        />
      </Part>
    </>
  );
}
