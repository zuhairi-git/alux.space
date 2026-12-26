import React from 'react';

/** Kicker, heading and an optional line of support: the top of a Home section. */
export default function SectionHead({
  kicker,
  title,
  subtitle,
  action,
}: {
  kicker: string;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 md:mb-10">
      <div className="max-w-2xl space-y-2.5">
        <p className="editorial-kicker">{kicker}</p>
        <h2 className="type-h2">{title}</h2>
        {subtitle && <p className="type-body text-[var(--muted-foreground)] measure-reading">{subtitle}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
