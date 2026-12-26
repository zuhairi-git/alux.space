import React from 'react';
import Image from 'next/image';
import type { HomeLocaleCopy } from '@/data/homeCopy';
import { marked } from '@/utils/marked';
import Passing from './Passing';

/** Stop 4. At the end of the jetty you meet Ali: he stands close to you, at the edge of the view. */
export default function About({ copy }: { copy: HomeLocaleCopy }) {
  return (
    <Passing
      name="about"
      marker={copy.name}
      beside={<Image src="/images/me/ali.webp" alt={copy.name} width={800} height={800} sizes="(max-width: 1023px) 110vw, 60vw" className="home-portrait" />}
      items={[
        <React.Fragment key="only">
          <p className="home-eyebrow">{copy.name}</p>
          <h2 className="home-said">{marked(copy.complexity)}</h2>
          <p className="home-line">{copy.about}</p>
        </React.Fragment>,
      ]}
    />
  );
}
