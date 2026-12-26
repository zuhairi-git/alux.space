import React from 'react';
import Image from 'next/image';
import type { Project, Prototype } from '@/content/schema';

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

/**
 * ProjectPreview — the running product as its cover: the desktop app behind a
 * phone, or the two phones side by side, on the project's own wash.
 * Styles: src/design-system/previews.css.
 */
export default function ProjectPreview({
  project,
  alt,
  className = '',
}: {
  project: Project;
  /** Names what is shown. Without it the preview is decoration. */
  alt?: string;
  className?: string;
}) {
  const shown = project.prototypes ?? [];
  const web = shown.find((prototype) => prototype.platform === 'web');
  const phones = shown.filter((prototype) => prototype.platform !== 'web').slice(0, web ? 1 : 2);

  return (
    // The apps are in English, so the picture keeps its left-to-right layout.
    <div
      dir="ltr"
      data-project={project.slug}
      {...(alt ? { role: 'img', 'aria-label': alt } : { 'aria-hidden': true })}
      className={`project-preview ${web ? 'project-preview--desk' : 'project-preview--pair'} ${className}`}
    >
      {web && <PrototypeShot id={web.id} platform="web" />}
      {phones.map((prototype) => (
        <PrototypeShot key={prototype.id} id={prototype.id} platform={prototype.platform} />
      ))}
    </div>
  );
}
