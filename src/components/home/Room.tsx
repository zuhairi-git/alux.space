import React from 'react';
import Image from 'next/image';
import type { HomeLocaleCopy } from '@/data/homeCopy';
import Picture from '@/design-system/space/Picture';
import { marked } from '@/utils/marked';
import Testimonials from './Testimonials';
import Writing from './Writing';

/**
 * Stop 4. Indoors again: the wall comes down over the view, with the daylight of a window on
 * it. Everything about Ali hangs on this one wall, from his portrait to what he writes.
 */
export default function Room({ copy, locale }: { copy: HomeLocaleCopy; locale: string }) {
  return (
    <section id="about" data-marker={copy.stops.room} data-indoors="" aria-labelledby="about-title" className="home-room">
      <Picture name="room" className="home-room-wall" />

      <div className="home-self">
        <div className="home-self-words">
          <p className="home-eyebrow">{copy.name}</p>
          <h2 id="about-title" className="home-large">
            {marked(copy.complexity)}
          </h2>
          <div className="home-about">
            {copy.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <h3 className="home-label">{copy.spokenHeading}</h3>
          <ul className="home-tongues">
            {copy.spokenLanguages.map(({ code, name, level }) => (
              <li key={code}>
                <span lang={code} className="home-tongue">
                  {name}
                </span>{' '}
                <span>{level}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="home-photo">
          <Image src="/images/me/ali.webp" alt={copy.name} width={800} height={800} sizes="(max-width: 1023px) 88vw, 36vw" />
        </div>
      </div>

      <div className="home-chapter home-skills">
        <h3 className="home-heading">{copy.capabilitiesHeading}</h3>
        <ul>
          {copy.capabilities.map(({ title, desc }) => (
            <li key={title}>
              <h4>{title}</h4>
              <p>{desc}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="home-chapter home-tools">
        <h3 className="home-heading">{copy.stackHeading}</h3>
        <dl>
          {copy.stackGroups.map(({ label, items }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>
                {items.map((item) => (
                  <span key={item} dir="ltr">
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <Testimonials locale={locale} />
      <Writing copy={copy} locale={locale} />
    </section>
  );
}
