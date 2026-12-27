'use client';

import React from 'react';
import { AudioMetadata } from '@/types/audio';
import AudioPage from '@/components/audio/AudioPage';
import Navigation from '@/components/Navigation';

interface AudioPageClientProps {
  audio: AudioMetadata;
}

const AudioPageClient: React.FC<AudioPageClientProps> = ({ audio }) => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main id="main-content" className="read-room">
        <AudioPage audio={audio} />
      </main>
    </div>
  );
};

export default AudioPageClient;
