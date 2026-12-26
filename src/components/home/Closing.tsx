import React from 'react';
import TrackedLink from '@/components/TrackedLink';
import type { HomeLocaleCopy } from '@/data/homeCopy';
import { LINKEDIN_URL } from '@/data/links';

/** The last question, answered by the way to get in touch. */
export default function Closing({ copy, locale }: { copy: HomeLocaleCopy; locale: string }) {
  return (
    <section className="px-page pt-section pb-12 lg:pb-16">
      <h2 className="type-display font-normal text-pretty">
        {copy.contactTitle}{' '}
        <TrackedLink
          href={LINKEDIN_URL}
          event={['cta_linkedin_click', 'home', locale]}
          className="mark font-semibold underline decoration-[0.05em] underline-offset-[0.12em]"
        >
          {copy.contactLinkedin}
        </TrackedLink>
      </h2>
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6 pt-12 type-lead lg:pt-16">
        <p className="max-w-[32em]">{copy.contactBody}</p>
        <TrackedLink href="/design" event={['cta_design_system', 'home', locale]} className="link">
          {copy.contactDesignSystem}
        </TrackedLink>
      </div>
    </section>
  );
}
