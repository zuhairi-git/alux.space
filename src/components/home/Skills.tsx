import React from 'react';
import { HOME_TOOLS, type HomeLocaleCopy } from '@/data/homeCopy';
import Passing from './Passing';

/** Stop 5. You look up again, and what Ali does comes out of the haze, one thing at a time, with the tools he does it with. */
export default function Skills({ copy }: { copy: HomeLocaleCopy }) {
  return (
    <Passing
      name="skills"
      marker={copy.capabilitiesHeading}
      heading={<h2 className="home-eyebrow">{copy.capabilitiesHeading}</h2>}
      items={copy.capabilities.map(({ title, desc }, index) => (
        <React.Fragment key={title}>
          <h3 className="home-skill">{title}</h3>
          <p className="home-line">{desc}</p>
          {HOME_TOOLS[index].length > 0 && (
            <p className="home-with">
              <span className="sr-only">{copy.stackHeading}: </span>
              <bdi dir="ltr">{HOME_TOOLS[index].join(', ')}</bdi>
            </p>
          )}
        </React.Fragment>
      ))}
    />
  );
}
