'use client';

import React, { useRef } from 'react';
import Hung from '@/components/blog/Hung';
import StudioPlayer from '@/components/ui/StudioPlayer';
import type { AudioItem } from '@/content/schema';
import Picture from '@/design-system/space/Picture';
import { audioTrack } from './AudioRow';
import Wave from './Wave';
import '@/components/blog/room.css';
import './audio.css';

/**
 * The wall of the listening room: words on one side, the cover of an episode in the light on
 * the other, and under both the recording itself, with its player. `mirrored` hangs the cover
 * at the start.
 */
export default function ListeningWall({ audio, mirrored = false, children }: { audio: AudioItem; mirrored?: boolean; children: React.ReactNode }) {
  const light = useRef<HTMLSpanElement>(null);
  return (
    <div className={`audio-wall ${mirrored ? 'audio-wall--mirrored' : ''}`} data-under-header="">
      <Picture name="room" className="audio-backdrop" />
      <div className="audio-words">{children}</div>
      <div className="audio-cover">
        <span ref={light} className="audio-light" aria-hidden="true" />
        <Hung key={audio.id} src={audio.coverImage || '/images/main.jpg'} ratio="5 / 4" sizes="(max-width: 1023px) 92vw, 40vw" priority />
      </div>
      <div className="audio-sound">
        <Wave src={audio.filePath} light={light} />
        <StudioPlayer track={audioTrack(audio)} />
      </div>
    </div>
  );
}
