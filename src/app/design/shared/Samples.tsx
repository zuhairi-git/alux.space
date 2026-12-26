import React from 'react';

/** Something shown in the light: a wall behind it and a board under it. */
export function Shelf({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`guide-shelf ${className}`}>{children}</div>;
}

/** Examples of one thing. The first stands on the bench, the others follow beside their names. */
export function Samples({ children }: { children: React.ReactNode }) {
  return <ul className="guide-samples">{children}</ul>;
}

/** One example: its name and when to use it, and the thing itself. */
export function Sample({ name, note, children }: { name: React.ReactNode; note?: React.ReactNode; children: React.ReactNode }) {
  return (
    <li>
      <div className="guide-samples__words">
        <h2 className="type-h4">{name}</h2>
        {note && <p className="type-ui-body mt-1 text-quiet">{note}</p>}
      </div>
      <div className="guide-samples__thing">{children}</div>
    </li>
  );
}

/** The heading of a part that follows the first one on a page. */
export function Part({ title, id, children }: { title: string; id?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="guide-part">
      <h2 className="type-h1">{title}</h2>
      {children}
    </section>
  );
}

/** Rules, facts or names with their explanation: words on the wall, no lines between them. */
export function Terms({ terms }: { terms: readonly { name: React.ReactNode; text: React.ReactNode }[] }) {
  return (
    <dl className="guide-terms">
      {terms.map(({ name, text }, index) => (
        <div key={index}>
          <dt className="type-h4">{name}</dt>
          <dd className="type-body">{text}</dd>
        </div>
      ))}
    </dl>
  );
}

/** A short text on a page, at reading size. */
export function Note({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`type-reading measure-reading space-y-4 ${className}`}>{children}</div>;
}
