import React from 'react';
import type { HomeLocaleCopy } from '@/data/homeCopy';
import { isRtl } from '@/i18n';

/** A heading at the start side, its ruled lines at the end side. */
function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rule-t-strong grid gap-x-6 gap-y-4 px-page pt-4 pb-12 lg:grid-cols-[minmax(0,42fr)_minmax(0,58fr)]">
      <h2 className="type-h2">{title}</h2>
      {children}
    </div>
  );
}

const row = 'grid gap-x-6 gap-y-1 py-4 first:pt-1 not-first:rule-t sm:grid-cols-2';

/** What Ali does, the tools he does it with, and the languages he works in. */
export default function Skills({ copy, locale }: { copy: HomeLocaleCopy; locale: string }) {
  const comma = isRtl(locale) ? '، ' : ', ';

  return (
    <section id="strengths-skills" className="pt-section">
      <Group title={copy.capabilitiesHeading}>
        <ul>
          {copy.capabilities.map((capability) => (
            <li key={capability.title} className={row}>
              <h3 className="type-h3">{capability.title}</h3>
              <p className="type-body">{capability.desc}</p>
            </li>
          ))}
        </ul>
      </Group>
      <Group title={copy.stackHeading}>
        <ul>
          {copy.stackGroups.map((group) => (
            <li key={group.label} className={row}>
              <h3 className="type-h3">{group.label}</h3>
              <p className="type-body">
                {group.items.map((tool, index) => (
                  <React.Fragment key={tool}>
                    {index > 0 && comma}
                    <bdi>{tool}</bdi>
                  </React.Fragment>
                ))}
              </p>
            </li>
          ))}
        </ul>
      </Group>
      <Group title={copy.spokenHeading}>
        <ul>
          {copy.spokenLanguages.map((language) => (
            <li key={language.code} className={row}>
              <h3 className="type-h3" lang={language.code}>
                {language.name}
              </h3>
              <p className="type-body">{language.level}</p>
            </li>
          ))}
        </ul>
      </Group>
    </section>
  );
}
