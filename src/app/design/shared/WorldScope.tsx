import React from 'react';
import { LOCALE_CONFIG, type Locale } from '@/i18n';
import { legacyThemeClass } from '@/worlds/store';
import type { ResolvedAppearance, WorldId } from '@/worlds/types';

export type DivProps = Omit<React.HTMLAttributes<HTMLDivElement>, 'dir' | 'lang'>;

/**
 * A world scoped to one element, as the World Explorer previews it
 * (src/components/worlds/WorldExplorer.tsx): inside, the world's tokens and
 * component rules apply, whatever world the page itself is in.
 */
export default function WorldScope({
  world,
  appearance,
  locale,
  className = '',
  children,
  ...rest
}: DivProps & { world: WorldId; appearance: ResolvedAppearance; locale?: Locale }) {
  const config = locale ? LOCALE_CONFIG[locale] : null;
  return (
    <div
      {...rest}
      className={`world-scope theme-${legacyThemeClass({ world, resolved: appearance })} ${className}`}
      data-world={world}
      data-appearance={appearance}
      lang={config?.htmlLang}
      dir={config?.dir}
    >
      {children}
    </div>
  );
}
