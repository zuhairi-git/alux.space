'use client';

import { useState, type MouseEvent } from 'react';
import Image from 'next/image';
import Icon from '@/components/ui/Icon';

interface CaseVideoProps {
  /** Address of the video on YouTube, ending in its id. */
  href: string;
  /** First picture of the video, as a path under /public. */
  poster: string;
  /** What the play button says to a screen reader. */
  label: string;
}

/**
 * The video of a study, playing in a phone. Nothing is asked of YouTube until the visitor
 * presses play, and without JavaScript the picture is a link to the video.
 */
export default function CaseVideo({ href, poster, label }: CaseVideoProps) {
  const [playing, setPlaying] = useState(false);

  const play = (event: MouseEvent) => {
    // A new tab, if that is what was asked for.
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setPlaying(true);
  };

  return (
    <div className="case-video">
      {playing ? (
        <iframe
          ref={(element) => element?.focus()}
          src={`https://www.youtube-nocookie.com/embed/${href.split('/').pop()}?autoplay=1&playsinline=1&rel=0`}
          title={label}
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} onClick={play}>
          <Image src={poster} alt="" fill sizes="20rem" priority />
          <span className="case-video-play" aria-hidden="true">
            <Icon name="play_arrow" size="lg" />
          </span>
        </a>
      )}
    </div>
  );
}
