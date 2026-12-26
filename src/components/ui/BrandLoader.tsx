import type { ReactNode } from 'react';
import AluxMark, { AluxWordmark } from './AluxMark';

export type BrandLoaderSize = 'inline' | 'sm' | 'md' | 'lg' | 'xl';
export type BrandLoaderTone = 'primary' | 'accent' | 'foreground';

interface BrandLoaderProps {
  label?: string;
  size?: BrandLoaderSize;
  tone?: BrandLoaderTone;
  /** Add the ALUX letters under the mark (splash and redirect screens). */
  wordmark?: boolean;
  className?: string;
}

/**
 * The ALUX loader: the animated mark (it assembles, then ripples and
 * catches the light) at any size, from a button's icon slot to a splash
 * screen. Styles: src/design-system/loader.css; worlds tune the motion.
 */
export default function BrandLoader({
  label,
  size = 'md',
  tone = 'primary',
  wordmark = false,
  className = '',
}: BrandLoaderProps) {
  return (
    <span
      className={`alux-loader alux-loader--${size} alux-loader--${tone} ${className}`.trim()}
      role={label ? 'status' : undefined}
      aria-hidden={label ? undefined : true}
    >
      <AluxMark className="alux-brand-loader alux-loader__mark" sheen={size !== 'inline'} />
      {wordmark && <AluxWordmark className="alux-loader__word" />}
      {label && <span className="sr-only">{label}</span>}
    </span>
  );
}

export function BrandedLoadingRegion({ children, label }: { children: ReactNode; label: string }) {
  return (
    <div className="alux-loading-region grid">
      <div aria-hidden="true" className="[grid-area:1/1] opacity-20">
        {children}
      </div>
      <BrandLoader label={label} className="relative self-center justify-self-center [grid-area:1/1]" />
    </div>
  );
}
