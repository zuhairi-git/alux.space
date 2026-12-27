import type { ReactNode } from 'react';
import ArrowLink from '@/components/ui/ArrowLink';

interface StatusPageProps {
  title: string;
  body: string;
  /** Where to go instead, the likeliest first. */
  links: { href: string; label: string }[];
  children?: ReactNode;
}

/** A page with nothing to show: what happened, where to go instead. */
export default function StatusPage({ title, body, links, children }: StatusPageProps) {
  return (
    <>
      {children}
      <main id="main-content" className="status-page">
        <div>
          <h1 className="type-display text-balance">{title}</h1>
          <p className="mt-6 type-lead measure-lead">{body}</p>
          <ul className="mt-8 flex flex-wrap gap-x-10 gap-y-3 type-lead">
            {links.map(({ href, label }) => (
              <li key={href}>
                <ArrowLink href={href}>{label}</ArrowLink>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </>
  );
}
