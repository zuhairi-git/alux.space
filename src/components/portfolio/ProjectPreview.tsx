import React from 'react';
import Image from 'next/image';
import type { Prototype } from '@/content/schema';

/**
 * A photograph of a running prototype, in the visitor's appearance.
 *
 * Both appearances are in the page and CSS shows one, so the switch is
 * instant; the hidden one is lazy and never downloaded. The files come from
 * scripts/capture-previews.js.
 */
export function PrototypeShot({
  id,
  platform,
  alt = '',
  className = '',
}: {
  id: string;
  platform: Prototype['platform'];
  alt?: string;
  className?: string;
}) {
  const phone = platform !== 'web';
  return (
    <span className={`prototype-shot prototype-shot--${platform} ${className}`.trim()}>
      {(['light', 'dark'] as const).map((appearance) => (
        <Image
          key={appearance}
          src={`/images/previews/${id}-${appearance}.webp`}
          alt={alt}
          width={phone ? 392 : 1280}
          height={800}
          sizes={phone ? '220px' : '(max-width: 640px) 90vw, 560px'}
          loading="lazy"
          className={`prototype-shot__image prototype-shot__image--${appearance}`}
        />
      ))}
    </span>
  );
}
