import React from 'react';
import Icon from '@/components/ui/Icon';

/** One titled part of the icon reference. */
export function IconPanel({
  title,
  text,
  icon,
  accent = false,
  children,
}: {
  title: string;
  text: string;
  icon: string;
  accent?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-[var(--card-border)] bg-[var(--card-from-bg)] p-5 max-sm:p-4 sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h2 className="type-ui-body font-semibold">{title}</h2>
          <p className="type-ui-body text-muted-foreground">{text}</p>
        </div>
        <Icon name={icon} tone={accent ? 'accent' : 'muted'} />
      </div>
      {children}
    </div>
  );
}

/** A sample over the prop that makes it. `inverse` puts the glyphs on the primary colour. */
export function IconSample({
  caption,
  title,
  inverse = false,
  children,
}: {
  caption: string;
  title?: string;
  inverse?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-[var(--card-border)] bg-[var(--background)] px-2 py-4 text-center">
      <div
        className={`mx-auto flex w-fit min-h-10 items-center justify-center gap-3 rounded-lg px-3 ${inverse ? 'bg-primary' : ''}`}
      >
        {children}
      </div>
      {title && <div className="mt-2 type-ui-body font-medium">{title}</div>}
      <div className={`type-ui-meta font-mono whitespace-nowrap text-muted-foreground ${title ? '' : 'mt-3'}`}>
        {caption}
      </div>
    </div>
  );
}
