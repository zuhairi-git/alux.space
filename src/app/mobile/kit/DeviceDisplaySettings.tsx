'use client';

import React from 'react';
import { useDevice } from './DeviceApp';
import { PlatformSegmented } from './PlatformControl';
import type { DeviceScheme, DeviceTextSize } from './state';

const SCHEME_OPTIONS: { value: DeviceScheme; label: string }[] = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];

const TEXT_OPTIONS: { value: DeviceTextSize; label: string }[] = [
  { value: 'default', label: 'Default' },
  { value: 'large', label: 'Large' },
  { value: 'xlarge', label: 'Larger' },
];

/**
 * The display settings every app offers in its profile: light or dark, and
 * the text size. Written once so the three apps cannot drift apart on it.
 */
export function DeviceDisplaySettings() {
  const { os, scheme, setScheme, textSize, setTextSize } = useDevice();
  return (
    <section className="flex flex-col gap-5" aria-label="Display">
      <div>
        <h3 className="dk-list-header dt-section">Appearance</h3>
        <PlatformSegmented options={SCHEME_OPTIONS} value={scheme} onChange={setScheme} label="Appearance" />
      </div>
      <div>
        <h3 className="dk-list-header dt-section">{os === 'ios' ? 'Text size' : 'Font size'}</h3>
        <PlatformSegmented options={TEXT_OPTIONS} value={textSize} onChange={setTextSize} label={os === 'ios' ? 'Text size' : 'Font size'} />
        <p className="dk-list-footer dt-footnote">
          Starts from your browser’s text size. Navigation bars keep their size; everything else grows.
        </p>
      </div>
    </section>
  );
}
