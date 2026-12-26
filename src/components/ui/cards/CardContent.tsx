import React from 'react';

interface CardContentProps {
  title: string;
  subtitle?: string;
  location?: string;
  date?: string;
  children?: React.ReactNode;
}

/** CardContent — a title with its date on the same line, what or where it was, then the text. */
export default function CardContent({ title, subtitle, location, date, children }: CardContentProps) {
  return (
    <>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h4 className="type-h3">{title}</h4>
        {date && <span className="type-body-sm text-[var(--muted-foreground)]">{date}</span>}
      </div>
      {(location || subtitle) && <p className="type-body-sm text-[var(--muted-foreground)]">{location || subtitle}</p>}
      {children && <div className="mt-3 type-body">{children}</div>}
    </>
  );
}
