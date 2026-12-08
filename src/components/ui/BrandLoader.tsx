import type { ReactNode } from 'react';
import BrandLogo, { BrandLogoGlyph, type BrandLogoSize, type BrandLogoTone } from './BrandLogo';

interface BrandLoaderProps {
  label?: string;
  size?: BrandLogoSize | 'inline';
  tone?: BrandLogoTone;
  className?: string;
}

export default function BrandLoader({
  label,
  size = 'md',
  tone = 'primary',
  className = '',
}: BrandLoaderProps) {
  return (
    <span className={`inline-grid place-items-center ${className}`} role={label ? 'status' : undefined} aria-hidden={label ? undefined : true}>
      {size === 'inline' ? (
        <BrandLogoGlyph className="alux-brand-loader size-[var(--button-icon-size,1em)]" />
      ) : (
        <BrandLogo className="alux-brand-loader" size={size} tone={tone} />
      )}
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
