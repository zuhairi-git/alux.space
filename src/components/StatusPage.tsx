import Link from 'next/link';
import type { ReactNode } from 'react';
import { fitTitle } from '@/utils/title-size';

interface StatusPageProps {
  title: string;
  body: string;
  /** Where to go instead, the likeliest first. */
  links: { href: string; label: string }[];
  children?: ReactNode;
}

/** A page with nothing to show: what happened, and where to go instead. */
export default function StatusPage({ title, body, links, children }: StatusPageProps) {
  return (
    <>
      {children}
      <main id="main-content" className="flex min-h-[70vh] flex-col justify-center gap-y-8 px-page py-16">
        <div className="@container">
          <h1 className="type-title -ms-[0.04em]" style={fitTitle(title)}>
            {title}
          </h1>
        </div>
        <p className="type-lead measure-lead text-[var(--foreground)]">{body}</p>
        <ul className="ruled-list rule-b -mx-page mt-4">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link href={href} className="flex min-h-18 items-center px-page py-3 type-h2">
                <span className="mark-sweep">{label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
