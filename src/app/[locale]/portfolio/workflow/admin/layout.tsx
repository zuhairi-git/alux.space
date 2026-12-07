import React from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Lanes Web Portal | Workflow Platform',
    description: 'Lanes on the web: the Workflow Platform portal for managing workspaces, people, automations and Copilot',
    robots: { index: false, follow: false },
};

/**
 * The portal is a full-page app, so the site's own chrome is switched off here.
 *
 * The back-to-top button and the machine-translation badge float over every
 * page from the root layout and have no id or class of their own, so they are
 * matched as fixed-position children of <body>. (The badge sat on top of the
 * portal's bottom navigation in fi and ar; the portal's content is English.)
 * The site's "Skip to footer" link is hidden too: this page has no footer.
 */
const PORTAL_CHROME_CSS = `
footer, #back-to-top, .translation-badge-container, nav.main-nav { display: none !important; }
body > button.fixed.rounded-full, body > div.fixed.bottom-6.z-50 { display: none !important; }
nav[aria-label="Skip navigation links"] li:nth-child(3) { display: none; }
`;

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
