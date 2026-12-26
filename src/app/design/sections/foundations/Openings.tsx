'use client';

import React from 'react';
import Image from 'next/image';
import DoorMark from '@/components/worlds/DoorMark';
import { useWorld } from '@/context/WorldContext';
import Picture from '@/design-system/space/Picture';
import enCatalog from '@/locales/en/common.json';
import { doors } from '@/scenery/doors';
import { WORLDS } from '@/worlds/registry';
import { Note, Part, Terms } from '../../shared/Samples';
import Usage from '../../shared/Usage';
import WideView from '../../shared/WideView';
import { SAMPLE_PICTURE } from '../components/sample-picture';

export default function OpeningsSection() {
  const { world } = useWorld();
  return (
    <>
      <Note>
        <p>
          The large one above is the opening of this page. You see through it into the world you are in, live: change the
          world or the light, and the view changes. When you scroll it comes a little nearer.
        </p>
      </Note>

      <Part title="Five outlines">
        <ul className="guide-elevations">
          {WORLDS.map(({ id }) => (
            <li key={id}>
              <svg viewBox="80 0 640 850" aria-hidden="true">
                <path d={doors[id].path} fill="var(--sc-wall-lit)" stroke="currentColor" strokeWidth="5" />
                <path d={`M${doors[id].leaf.hinge} 440h14`} stroke="var(--primary)" strokeWidth="14" />
                <path d="M80 790H720" stroke="currentColor" strokeWidth="3" opacity=".5" />
              </svg>
              <span className="type-h4">{enCatalog.worlds[id].name}</span>
            </li>
          ))}
        </ul>
        <Note className="mt-10">
          <p>
            A door is one line on a board of 800 by 850, with its sill at 790. The scene, the wall of doors, the small mark in
            the header and every opening on a page are cut with it.
          </p>
        </Note>
      </Part>

      <Part title="A low, wide window">
        <WideView className="mt-0!" />
        <Note className="mt-10">
          <p>For the pause between two chapters of a long page. Nothing stands on it and nothing has to be read there.</p>
        </Note>
      </Part>

      <Part title="A thin frame">
        <div className="guide-hanging">
          <div className="guide-frame">
            <Image {...SAMPLE_PICTURE} alt={SAMPLE_PICTURE.alt} className="block w-full" />
          </div>
          <Note>
            <p>
              A photograph or a screen hangs on the wall like a picture: a narrow painted frame, and a soft shadow that falls
              away from the light. No rounded box, no grey ground behind it.
            </p>
          </Note>
        </div>
      </Part>

      <Part title="Pictures with a name">
        <ul className="guide-named-pictures">
          <li>
            <span className="guide-frame">
              <Picture name="end" className="guide-named-picture" />
            </span>
            <h3 className="type-h4">end</h3>
            <p className="type-body text-quiet">The last view of every page, behind the footer.</p>
          </li>
          <li>
            <span className="guide-frame">
              <Picture name="room" className="guide-named-picture" />
            </span>
            <h3 className="type-h4">room</h3>
            <p className="type-body text-quiet">The wall of a room with daylight on it, behind long text on Home.</p>
          </li>
          <li>
            <span>
              <DoorMark world={world} className="guide-named-mark" />
            </span>
            <h3 className="type-h4">The mark</h3>
            <p className="type-body text-quiet">The door of the world in its smallest size, left ajar.</p>
          </li>
        </ul>
      </Part>

      <Part title="Rules">
        <Terms
          terms={[
            { name: 'One to a page', text: 'The opening is at the top, and it is the only spectacular thing. A second one takes the eye away from the first.' },
            { name: 'Never needed to read the page', text: 'Everything in it is decoration and hidden from screen readers. What matters is said in words.' },
            { name: 'It is lit', text: 'Light falls from it on the wall and the floor. The light has the colour of the world, and there is less of it at night.' },
            { name: 'It mirrors', text: 'On a page that reads from right to left the opening, the view and the shadow turn round together.' },
          ]}
        />
        <Usage
          code={`import Opening from '@/design-system/space/Opening';
import Picture from '@/design-system/space/Picture';

// --unit is one unit of the wall; its parent is isolation: isolate, so the light stays behind the words
<span className="lit-door" style={{ '--w': 520, '--h': 660 }} aria-hidden="true">
  <Opening />                 // the current world
  <Opening world="hextech" /> // or another one, inside data-world="hextech"
</span>

<Picture name="end" className="my-view" />`}
        />
      </Part>
    </>
  );
}
