import React from 'react';
import { HOME_TOOLS, type HomeLocaleCopy } from '@/data/homeCopy';

/** What Ali does, and the tools he does it with. */
export default function Skills({ copy }: { copy: HomeLocaleCopy }) {
  return (
    <section id="skills" aria-labelledby="skills-title" className="home-section home-skills">
      <h2 id="skills-title" className="home-title">
        {copy.capabilitiesHeading}
      </h2>
      <ul>
        {copy.capabilities.map(({ title, desc }, index) => (
          <li key={title}>
            <h3 className="home-role">{title}</h3>
            <p className="home-deed">{desc}</p>
            {HOME_TOOLS[index].length > 0 && (
              <p className="home-quiet">
                <span className="sr-only">{copy.stackHeading}: </span>
                <bdi dir="ltr">{HOME_TOOLS[index].join(', ')}</bdi>
              </p>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
