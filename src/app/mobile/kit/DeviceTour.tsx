'use client';

import React, { useEffect, useState } from 'react';
import { Glyph, useDevice } from './DeviceApp';
import { PlatformButton } from './PlatformControl';
import { PlatformList, PlatformListRow } from './PlatformList';
import { PlatformSheet } from './PlatformSheet';

/** Sent by the studio's Tour button, and by an app's own "Replay tour" row. */
export const REPLAY_TOUR_EVENT = 'alux:replay-mobile-intro';

export function replayTour() {
  window.dispatchEvent(new CustomEvent(REPLAY_TOUR_EVENT));
}

export interface DeviceTourContent {
  name: string;
  tagline: string;
  /** The app's mark, drawn at 56px. */
  mark: React.ReactNode;
  features: { icon: string; label: string; desc: string }[];
  tips: { icon: string; title: string; body: string }[];
  /** The heading above the tips. Defaults to "Try asking Copilot". */
  tipsTitle?: string;
}

const seenKey = (app: string) => `alux:device-tour:${app}`;

/**
 * The tour never stands between the visitor and the app.
 *
 * The app is usable from the first frame. A first-time visitor gets a small
 * prompt above the tab bar offering the tour; taking it or dismissing it is
 * remembered on this device, so it is offered once. The tour itself is a
 * sheet, and can be reopened from the studio or from the app's settings.
 * Inside a case-study stage there is no prompt: the page around it explains.
 */
export function DeviceTour({ app, content }: { app: string; content: DeviceTourContent }) {
  const { presentation } = useDevice();
  const [open, setOpen] = useState(false);
  const [prompt, setPrompt] = useState(false);

  const remember = () => {
    try {
      window.localStorage.setItem(seenKey(app), 'seen');
    } catch {
      // Not remembered; the prompt returns next visit.
    }
    setPrompt(false);
  };

  useEffect(() => {
    if (presentation === 'embed') return;
    try {
      if (window.localStorage.getItem(seenKey(app)) !== 'seen') setPrompt(true);
    } catch {
      setPrompt(true);
    }
  }, [app, presentation]);

  useEffect(() => {
    const onReplay = () => {
      setPrompt(false);
      setOpen(true);
    };
    window.addEventListener(REPLAY_TOUR_EVENT, onReplay);
    return () => window.removeEventListener(REPLAY_TOUR_EVENT, onReplay);
  }, []);

  return (
    <>
      {prompt && !open && (
        <div className="dk-tour-prompt" role="region" aria-label="Tour">
          <p className="dt-callout flex-1 min-w-0">New here? Take a one-minute tour.</p>
          <PlatformButton
            variant="tinted"
            onPress={() => {
              remember();
              setOpen(true);
            }}
          >
            Tour
          </PlatformButton>
          <PlatformButton variant="plain" label="Dismiss the tour prompt" onPress={remember}>
            <Glyph name="close" size={16} />
          </PlatformButton>
        </div>
      )}

      <PlatformSheet open={open} onClose={() => setOpen(false)} title={`Welcome to ${content.name}`}>
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-4">
            <span className="flex-none">{content.mark}</span>
            <p className="dt-callout d-fg2">{content.tagline}</p>
          </div>

          <PlatformList header="What's inside">
            {content.features.map((feature) => (
              <PlatformListRow
                key={feature.label}
                leading={
                  <span className="d-tint d-tile flex items-center justify-center w-9 h-9">
                    <Glyph name={feature.icon} size={18} />
                  </span>
                }
                title={feature.label}
                subtitle={feature.desc}
                wrap
              />
            ))}
          </PlatformList>

          <PlatformList header={content.tipsTitle ?? 'Try asking Copilot'}>
            {content.tips.map((tip) => (
              <PlatformListRow
                key={tip.title}
                leading={
                  <span className="d-accent flex items-center justify-center w-9 h-9">
                    <Glyph name={tip.icon} size={20} />
                  </span>
                }
                title={tip.title}
                subtitle={tip.body}
                wrap
              />
            ))}
          </PlatformList>

          <PlatformButton size="lg" block onPress={() => setOpen(false)}>
            Start exploring
          </PlatformButton>
        </div>
      </PlatformSheet>
    </>
  );
}
