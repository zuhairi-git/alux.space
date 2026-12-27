import React from 'react';
import Link from 'next/link';
import ArrowLink from '@/components/ui/ArrowLink';
import { Sample, Samples } from '../../shared/Samples';
import Usage from '../../shared/Usage';

export default function LinksSection() {
  return (
    <>
      <Samples>
        <Sample name="ArrowLink" note="For every way onward that is not the one main action. Point at it, and the arrow takes a step.">
          <p className="type-h2">
            <ArrowLink href="/en/portfolio">See the work</ArrowLink>
          </p>
        </Sample>
        <Sample name="back" note="The arrow stands before the words and points the way you came.">
          <ArrowLink href="/design" back>
            All sections
          </ArrowLink>
        </Sample>
        <Sample name="In a text" note="The words as they are, with a hairline of the accent under them.">
          <p className="type-reading measure-reading">
            The colours of a world are described under{' '}
            <Link href="/design/colors" className="link">
              Colour
            </Link>
            , and the places they come from under{' '}
            <Link href="/design/worlds" className="link">
              Four worlds
            </Link>
            .
          </p>
        </Sample>
        <Sample name="A name in a list" note="The words of a menu, a row or a large title. The line runs under them when you point, and stays under the current one.">
          <ul className="type-h3 flex flex-wrap gap-x-8 gap-y-2">
            {['Portfolio', 'Articles', 'Podcast'].map((name, index) => (
              <li key={name}>
                <a href="#main-content" aria-current={index === 1 ? 'page' : undefined} className="inline-flex min-h-11 items-center">
                  <span className="mark-sweep">{name}</span>
                </a>
              </li>
            ))}
          </ul>
        </Sample>
      </Samples>
      <Usage
        code={`import { ArrowLink } from '@/design-system';

<ArrowLink href="/en/portfolio">See the work</ArrowLink>
<ArrowLink href="/design" back>All sections</ArrowLink>

<Link href="/design/colors" className="link">Colour</Link>
<Link href="/en/blog"><span className="mark-sweep">Articles</span></Link>`}
      />
    </>
  );
}
