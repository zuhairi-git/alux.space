import React from 'react';
import Image from 'next/image';
import { Note, Part, Terms } from '../../shared/Samples';
import { SAMPLE_PICTURE } from '../components/sample-picture';

export default function PicturesSection() {
  return (
    <>
      <div className="guide-hanging">
        <Image {...SAMPLE_PICTURE} alt={SAMPLE_PICTURE.alt} className="block w-full" />
        <Note>
          <p>
            The picture a page opens with is large and plain: a rectangle with nothing around it, and corners as round as the visitor chose. It
            stands under the title or beside it.
          </p>
        </Note>
      </div>

      <Part title="A hairline">
        <div className="guide-hanging">
          <div className="guide-frame">
            <Image {...SAMPLE_PICTURE} alt={SAMPLE_PICTURE.alt} className="block w-full" />
          </div>
          <Note>
            <p>
              Pictures inside a text or a list have one thin line around them, so a pale picture has an edge. No rounded
              box, no shadow, no grey ground behind it.
            </p>
          </Note>
        </div>
      </Part>

      <Part title="Rules">
        <Terms
          terms={[
            { name: 'It shows the work', text: 'A screen, a photograph or a drawing that says something the words do not. No picture is there for the mood alone.' },
            { name: 'In the flow of the page', text: 'It has a place of its own. Nothing is written over it, and it does not move when you scroll.' },
            { name: 'Seen whole', text: 'A screenshot or a drawing keeps its shape. Only a photograph may be cut.' },
            { name: 'Said in words', text: 'It has an alt text, or an empty one when the words beside it say the same.' },
          ]}
        />
      </Part>
    </>
  );
}
