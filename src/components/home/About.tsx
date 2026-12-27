import React from 'react';
import Image from 'next/image';
import type { HomeLocaleCopy } from '@/data/homeCopy';
import { marked } from '@/utils/marked';

/**
 * Ali, and what he does in one sentence. The photograph ends at his shoulder and his chest, so it
 * stands where a page can end as well: at the right edge of the window, in every language, and on a line.
 */
export default function About({ copy }: { copy: HomeLocaleCopy }) {
  return (
    <section id="about" aria-labelledby="about-title" className="home-about">
      <h2 id="about-title" className="home-sentence">
        {marked(copy.complexity)}
      </h2>
      <div className="home-portrait">
        <Image src="/images/me/ali.webp" alt={copy.name} width={800} height={800} sizes="(max-width: 767px) 100vw, 50rem" />
      </div>
    </section>
  );
}
