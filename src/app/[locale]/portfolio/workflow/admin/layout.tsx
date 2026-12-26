import React from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Lanes Web Portal | Workflow Platform',
    description: 'Lanes on the web: the Workflow Platform portal for managing workspaces, people, automations and Copilot',
    robots: { index: false, follow: false },
};

/**
 * The portal is a full-page app. The site header, its footer and the note about
 * machine translation leave it out themselves; the two bars that float over
 * every page are switched off here.
 */
const PORTAL_CHROME_CSS = '#back-to-top, .mini-player { display: none !important; }';

export default function PortalLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen w-full font-sans">
            <style dangerouslySetInnerHTML={{ __html: PORTAL_CHROME_CSS }} />
            {children}
        </div>
    );
}
