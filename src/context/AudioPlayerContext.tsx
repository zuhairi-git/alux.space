'use client';

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

export interface GlobalAudioTrack {
  id: string;
  title: string;
  subtitle?: string;
  src: string;
  slug?: string;
  durationLabel?: string;
}

interface AudioPlayerContextValue {
  currentTrack: GlobalAudioTrack | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  playbackRate: number;
  playTrack: (track: GlobalAudioTrack) => void;
  togglePlay: () => void;
  seekTo: (seconds: number) => void;
  skipBy: (deltaSeconds: number) => void;
  cyclePlaybackRate: () => void;
  dismissTrack: () => void;
}

const AudioPlayerContext = createContext<AudioPlayerContextValue | undefined>(undefined);

const RATES = [1, 1.25, 1.5, 2] as const;

export function AudioPlayerProvider({ children }: { children: React.ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [currentTrack, setCurrentTrack] = useState<GlobalAudioTrack | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState<number>(1);

  useEffect(() => {
    const el = new Audio();
    el.preload = 'metadata';
    audioRef.current = el;

    const onTimeUpdate = () => setCurrentTime(el.currentTime || 0);
    const onLoadedMetadata = () => setDuration(Number.isFinite(el.duration) ? el.duration : 0);
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    const onEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };

    el.addEventListener('timeupdate', onTimeUpdate);
    el.addEventListener('loadedmetadata', onLoadedMetadata);
    el.addEventListener('play', onPlay);
    el.addEventListener('pause', onPause);
    el.addEventListener('ended', onEnded);

    return () => {
      el.pause();
      el.removeEventListener('timeupdate', onTimeUpdate);
      el.removeEventListener('loadedmetadata', onLoadedMetadata);
      el.removeEventListener('play', onPlay);
      el.removeEventListener('pause', onPause);
      el.removeEventListener('ended', onEnded);
    };
  }, []);

  const playTrack = useCallback((track: GlobalAudioTrack) => {
    const el = audioRef.current;
    if (!el) return;

    if (currentTrack?.src === track.src) {
      if (el.paused) {
        el.play().catch(() => setIsPlaying(false));
      } else {
        el.pause();
      }
      return;
    }

    setCurrentTrack(track);
    setCurrentTime(0);
    setDuration(0);
    el.src = track.src;
    el.playbackRate = playbackRate;
    el.play().catch(() => setIsPlaying(false));
  }, [currentTrack?.src, playbackRate]);

  const togglePlay = useCallback(() => {
    const el = audioRef.current;
    if (!el || !currentTrack) return;
    if (el.paused) {
      el.play().catch(() => setIsPlaying(false));
    } else {
      el.pause();
    }
  }, [currentTrack]);

  const seekTo = useCallback((seconds: number) => {
    const el = audioRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(seconds, el.duration || seconds));
    el.currentTime = clamped;
    setCurrentTime(clamped);
  }, []);

  const skipBy = useCallback((deltaSeconds: number) => {
    const el = audioRef.current;
    if (!el) return;
    const next = Math.max(0, Math.min((el.currentTime || 0) + deltaSeconds, el.duration || 0));
    el.currentTime = next;
    setCurrentTime(next);
  }, []);

  const cyclePlaybackRate = useCallback(() => {
    const el = audioRef.current;
    const idx = RATES.indexOf(playbackRate as (typeof RATES)[number]);
    const next = RATES[(idx + 1) % RATES.length];
    setPlaybackRate(next);
    if (el) el.playbackRate = next;
  }, [playbackRate]);

  const dismissTrack = useCallback(() => {
    const el = audioRef.current;
    if (el) {
      el.pause();
      el.removeAttribute('src');
      el.load();
    }
    setIsPlaying(false);
    setCurrentTrack(null);
    setCurrentTime(0);
    setDuration(0);
  }, []);

  return (
    <AudioPlayerContext.Provider
      value={{
        currentTrack,
        isPlaying,
        currentTime,
        duration,
        playbackRate,
        playTrack,
        togglePlay,
        seekTo,
        skipBy,
        cyclePlaybackRate,
        dismissTrack,
      }}
    >
      {children}
    </AudioPlayerContext.Provider>
  );
}

export function useGlobalAudio() {
  const ctx = useContext(AudioPlayerContext);
  if (!ctx) {
    throw new Error('useGlobalAudio must be used within AudioPlayerProvider');
  }
  return ctx;
}
