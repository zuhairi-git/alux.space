import React from 'react';

/** Examples as ruled rows. */
export function Samples({ children }: { children: React.ReactNode }) {
  return <ul className="ruled-list">{children}</ul>;
}

/** One example: its name and when to use it, then the thing itself. */
export function Sample({
  name,
  note,
  children,
}: {
  name: React.ReactNode;
  note?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <li className="grid gap-x-10 gap-y-5 pt-5 pb-9 xl:grid-cols-[17rem_minmax(0,1fr)]">
      <div>
        <h2 className="type-h4">{name}</h2>
        {note && <p className="type-ui-body mt-1 measure-lead text-quiet">{note}</p>}
      </div>
      <div className="min-w-0">{children}</div>
    </li>
  );
}

/** The heading of a part that follows the first one on a page. */
export function Part({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="pt-section">
      <h2 className="type-h2 mb-6">{title}</h2>
      {children}
    </section>
  );
}

/** A short text on a page, at reading size. */
export function Note({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`type-reading measure-reading space-y-3 ${className}`}>{children}</div>;
}
