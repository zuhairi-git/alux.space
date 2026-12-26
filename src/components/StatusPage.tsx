import Link from 'next/link';
import type { ReactNode } from 'react';
import { getButtonClassName } from '@/components/ui/button-classes';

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
      <main id="main-content" className="container mx-auto flex min-h-[70vh] max-w-2xl flex-col justify-center gap-5 px-4 py-32">
        <h1 className="type-h1 text-[var(--foreground)]">{title}</h1>
        <p className="type-body text-[var(--muted-foreground)] measure-lead">{body}</p>
        <div className="flex flex-wrap gap-3 pt-2">
          {links.map(({ href, label }, index) => (
            <Link key={href} href={href} className={getButtonClassName({ variant: index === 0 ? 'primary' : 'outline' })}>
              {label}
            </Link>
          ))}
        </div>
      </main>
    </>
  );
}
