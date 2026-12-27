import type { Metadata } from 'next';
import DesignShell from './DesignShell';

/**
 * The design system is open to every visitor, but it is a reference and not
 * one of the texts of the site: it has no language prefix and stays out of
 * search results (here and in src/app/robots.ts).
 */
export const metadata: Metadata = {
  title: 'Design system',
  description: 'How alux.space is made: five worlds, one light in each, and the parts every page is built from.',
  robots: { index: false, follow: false },
};

export default function DesignLayout({ children }: { children: React.ReactNode }) {
  return <DesignShell>{children}</DesignShell>;
}
