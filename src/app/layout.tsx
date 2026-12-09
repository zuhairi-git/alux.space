import type { Metadata } from "next";
import Script from "next/script";
import {
  Plus_Jakarta_Sans,
  Inter,
  JetBrains_Mono,
  IBM_Plex_Sans_Arabic,
  Bangers,
  Rubik,
  Space_Mono,
  Lalezar,
  Oxanium,
  Titillium_Web,
  Reem_Kufi,
  Space_Grotesk,
  IBM_Plex_Mono,
} from "next/font/google";
import "./globals.css";
import "./no-glow.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { LanguageProvider } from "@/context/LanguageContext";
import { AudioPlayerProvider } from "@/context/AudioPlayerContext";
import BackToTop from "@/components/ui/BackToTop";
import ScrollState from "@/components/ui/ScrollState";
import TranslationBadge from "@/components/ui/TranslationBadge";
import CommandMenu from "@/components/ui/CommandMenu";
import GlobalMiniPlayer from "@/components/ui/GlobalMiniPlayer";
import Footer from "@/components/Footer";
import SkipLinks from "@/components/ui/SkipLinks";
import { i18n, getLocaleConfig } from '../i18n';
import { AnalyticsProvider } from "../../seo/AnalyticsProvider";
import SmoothMotionProvider from "@/components/SmoothMotionProvider";
import WorldAtmosphere from "@/components/worlds/WorldAtmosphere";
import WorldLayer from "@/components/worlds/WorldLayer";
import { worldBootstrapScript } from "@/worlds/bootstrap";
import { structuredDataGenerator } from "../../seo/structured-data";

// Self-hosted Font Awesome kit (Duotone Thin) — see public/fa-kit-60396e54cd-web
const fontAwesomeBase = '/fa-kit-60396e54cd-web/css';

// Typefaces. Roles (display / text / mono / arabic) are assigned in
// src/design-system/tokens.css, which refers to these families by name; the
// `variable` here only exposes each face for debugging and one-off use.
// `subsets` chooses what is preloaded, not what is available: latin-ext (names
// and loanwords beyond basic Latin) still loads on demand through unicode-range.

// Display: headings from 18px up.
const displayFace = Plus_Jakarta_Sans({
  variable: "--face-jakarta",
  subsets: ["latin"],
  display: 'swap',
});

// Text: body and UI. The optical-size axis gives small captions and large
// headings different drawings of the same letters.
const textFace = Inter({
  variable: "--face-inter",
  subsets: ["latin"],
  axes: ["opsz"],
  display: 'swap',
});

// Arabic: static weights only, and 700 is the heaviest it has. Not preloaded,
// so English and Finnish pages don't pay for it.
const arabicFace = IBM_Plex_Sans_Arabic({
  variable: "--face-plex-arabic",
  weight: ['400', '500', '600', '700'],
  subsets: ["arabic"],
  display: 'swap',
  preload: false,
});

// Mono: code, data and the kicker. Never above the fold on its own.
const monoFace = JetBrains_Mono({
  variable: "--face-jetbrains-mono",
  subsets: ["latin", "latin-ext"],
  display: 'swap',
  preload: false,
});

// World faces (ALUX Worlds). None is preloaded: a face is only downloaded
// when a world that uses it is active, previewed in the World Explorer, or
// being prepared for a transition (src/worlds/assets.ts). The families are
// assigned to roles in src/design-system/worlds/<world>.css.
// next/font needs literal options at each call (no shared spread object).
const bangers = Bangers({ display: 'swap', preload: false, weight: '400', subsets: ['latin'], variable: '--face-bangers' });
const rubik = Rubik({ display: 'swap', preload: false, subsets: ['latin', 'arabic'], variable: '--face-rubik' });
const spaceMono = Space_Mono({ display: 'swap', preload: false, weight: ['400', '700'], subsets: ['latin'], variable: '--face-space-mono' });
const lalezar = Lalezar({ display: 'swap', preload: false, weight: '400', subsets: ['arabic'], variable: '--face-lalezar' });
const oxanium = Oxanium({ display: 'swap', preload: false, subsets: ['latin'], variable: '--face-oxanium' });
const titillium = Titillium_Web({ display: 'swap', preload: false, weight: ['400', '600', '700'], subsets: ['latin'], variable: '--face-titillium' });
const reemKufi = Reem_Kufi({ display: 'swap', preload: false, subsets: ['arabic'], variable: '--face-reem-kufi' });
const spaceGrotesk = Space_Grotesk({ display: 'swap', preload: false, subsets: ['latin'], variable: '--face-space-grotesk' });
const plexMono = IBM_Plex_Mono({ display: 'swap', preload: false, weight: ['400', '500'], subsets: ['latin'], variable: '--face-plex-mono' });
const worldFaceVariables = [bangers, rubik, spaceMono, lalezar, oxanium, titillium, reemKufi, spaceGrotesk, plexMono]
  .map((face) => face.variable)
  .join(' ');

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://alux.space';

/**
 * Locale-neutral document defaults.
 *
 * This layout sits above the [locale] segment and therefore has no access to
 * the active locale — anything language-specific (title, description, OG,
 * canonical, hreflang) belongs in src/app/[locale]/layout.tsx or the individual
 * pages, which do know it. Deliberately no `alternates.canonical` here: a
 * canonical set on the root layout is inherited by every page that doesn't
 * override it, which would point unrelated pages at the homepage.
 */
export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: 'Ali Al-Zuhairi - Product Owner & Design Leader',
    template: '%s | Ali Al-Zuhairi',
  },
  description:
    'Product Owner and Design Leader with expertise in UX design, agile methodologies, and creative innovation. Based in Helsinki, Finland.',
  authors: [{ name: 'Ali Al-Zuhairi', url: baseUrl }],
  creator: 'Ali Al-Zuhairi',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico?v=2', sizes: 'any' },
      { url: '/favicon.png?v=2', type: 'image/png' },
    ],
    apple: '/favicon.png?v=2',
    shortcut: '/favicon.ico?v=2',
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
};

/**
 * Pre-paint locale bootstrap.
 *
 * Static export means there is no middleware and no request-time render, so the
 * <html> element below can't be given lang/dir from the route. `next build`
 * bakes the correct values into every emitted file (scripts/inject-html-lang.js);
 * this script covers `next dev` and any client-side navigation, and runs before
 * first paint so an RTL locale never flashes LTR.
 */
const localeDirectionMap = Object.fromEntries(
  i18n.locales.map((locale) => {
    const config = getLocaleConfig(locale);
    return [locale, [config.htmlLang, config.dir]];
  })
);

const localeBootstrapScript = `(function(){try{var m=${JSON.stringify(
  localeDirectionMap
)},s=location.pathname.split("/").filter(Boolean)[0],c=m[s]||m[${JSON.stringify(
  i18n.defaultLocale
)}];var d=document.documentElement;d.setAttribute("lang",c[0]);d.setAttribute("dir",c[1]);}catch(e){}})()`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = structuredDataGenerator.generatePageStructuredData({
    url: 'https://alux.space',
    pageType: 'homepage'
  });

  return (
    // lang/dir are intentionally not set here — see localeBootstrapScript above.
    // suppressHydrationWarning keeps React quiet about the attributes the build
    // step and the bootstrap script write onto this element.
    <html suppressHydrationWarning>
      <head>
        {/* Blocking script: resolve locale from the URL and set lang/dir BEFORE
            first paint, so RTL locales never flash left-to-right. */}
        <script dangerouslySetInnerHTML={{ __html: localeBootstrapScript }} />
        {/* Blocking script: resolve the world and appearance (with the one-time
            migration from the old `theme` key) and write them onto <html>
            BEFORE first paint — no flash of the wrong world. See
            src/worlds/bootstrap.ts. */}
        <script dangerouslySetInnerHTML={{ __html: worldBootstrapScript() }} />
        {/* Blocking script: detect mobile + reduced-motion BEFORE first paint.
            Sets window.__ALUX_DISABLE_ANIM which SmoothMotionProvider reads
            via useSyncExternalStore — zero-gap, no flicker.
            Note: mobile animations are now ENABLED — only prefers-reduced-motion disables them. */}
        <script dangerouslySetInnerHTML={{ __html: `(function(){try{var d=document.documentElement,w=window,m=w.innerWidth<=768,r=w.matchMedia("(prefers-reduced-motion:reduce)").matches;if(m)d.setAttribute("data-mobile-device","");if(r)d.setAttribute("data-reduce-motion","");w.__ALUX_DISABLE_ANIM=r}catch(e){}})()` }} />
        <link href={`${fontAwesomeBase}/fontawesome.css`} rel="stylesheet" />
        <link href={`${fontAwesomeBase}/duotone-thin.min.css`} rel="stylesheet" />
        {/* Additional favicon meta tags for better browser support */}
        <link rel="icon" type="image/x-icon" href="/favicon.ico?v=2" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon.png?v=2" />
        <link rel="apple-touch-icon" href="/favicon.png?v=2" />
        <meta name="msapplication-TileImage" content="/favicon.png?v=2" />
        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData)
          }}
        />
      </head>
      <body className={`${displayFace.variable} ${textFace.variable} ${arabicFace.variable} ${monoFace.variable} ${worldFaceVariables}`}>
        <ThemeProvider>
          <LanguageProvider>
            <AudioPlayerProvider>
              <AnalyticsProvider>
                <SmoothMotionProvider>
                  <SkipLinks />
                  <WorldAtmosphere />
                  {children}
                  <CommandMenu />
                  <GlobalMiniPlayer />
                  <BackToTop />
                  <ScrollState />
                  <TranslationBadge />
                  <Footer />
                  <WorldLayer />
                </SmoothMotionProvider>
              </AnalyticsProvider>
            </AudioPlayerProvider>
          </LanguageProvider>
        </ThemeProvider>
        {/* MaxiPulse analytics: page views on load and on every client-side navigation. */}
        <Script
          src="https://maxipulse.vercel.app/script.js"
          data-website-id="alux-space"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
