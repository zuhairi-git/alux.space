import React from 'react';
import TrackedLink from '@/components/TrackedLink';
import { getButtonClassName } from '@/components/ui/button-classes';
import type { HomeLocaleCopy } from '@/data/homeCopy';
import { LINKEDIN_URL } from '@/data/links';

/**
 * The last stop: one question, on the sky of the closing shot. The picture itself belongs to
 * the footer, which stands on the water below (see "The closing shot" in space.css).
 */
export default function Closing({ copy, locale }: { copy: HomeLocaleCopy; locale: string }) {
  return (
    <section id="contact" data-marker={copy.stops.contact} aria-labelledby="contact-title" className="home-closing">
      <div className="home-question">
        <h2 id="contact-title" className="home-large">
          {copy.contactTitle}
        </h2>
        <TrackedLink href={LINKEDIN_URL} event={['cta_linkedin_click', 'home', locale]} className={getButtonClassName({ size: 'lg' })}>
          {copy.contactLinkedin}
        </TrackedLink>
      </div>
    </section>
  );
}
