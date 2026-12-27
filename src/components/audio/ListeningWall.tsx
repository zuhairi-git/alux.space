'use client';

import React from 'react';
import Hung from '@/components/blog/Hung';
import StudioPlayer from '@/components/ui/StudioPlayer';
import type { AudioItem } from '@/content/schema';
import { audioTrack } from './AudioRow';
import Wave from './Wave';
import '@/components/blog/room.css';
import './audio.css';

/**
 * The first view of the audio pages: words on one side, the cover of an episode on the other,
 * and under both the recording itself, with its player. `mirrored` puts the cover at the start.
 */
export default function ListeningWall({ audio, mirrored = false, children }: { audio: AudioItem; mirrored?: boolean; children: React.ReactNode }) {
  return (
    <div className={`audio-wall ${mirrored ? 'audio-wall--mirrored' : ''}`}>
      <div className="audio-words">{children}</div>
      <div className="audio-cover">
        <Hung key={audio.id} src={audio.coverImage || '/images/main.jpg'} ratio="5 / 4" sizes="(max-width: 1023px) 92vw, 40vw" priority />
      </div>
      <div className="audio-sound">
        <Wave src={audio.filePath} />
        <StudioPlayer track={audioTrack(audio)} />
      </div>
    </div>
  );
}
