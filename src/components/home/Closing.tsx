import React from 'react';
import TrackedLink from '@/components/TrackedLink';
import { getButtonClassName } from '@/components/ui/button-classes';
import type { HomeLocaleCopy } from '@/data/homeCopy';
import { LINKEDIN_URL } from '@/data/links';

/** One question, right above the footer. */
export default function Closing({ copy, locale }: { copy: HomeLocaleCopy; locale: string }) {
  return (
    <section id="contact" aria-labelledby="contact-title" className="home-section home-closing">
      <h2 id="contact-title" className="home-sentence">
        {copy.contactTitle}
      </h2>
      <TrackedLink href={LINKEDIN_URL} event={['cta_linkedin_click', 'home', locale]} className={getButtonClassName({ size: 'lg' })}>
        {copy.contactLinkedin}
      </TrackedLink>
    </section>
  );
}
