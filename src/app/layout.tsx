import type { Metadata } from "next";
import Script from "next/script";
import {
  Hedvig_Letters_Serif,
  Schibsted_Grotesk,
  Markazi_Text,
  Vazirmatn,
  Tajawal,
  IBM_Plex_Mono,
  Bangers,
  Rubik,
  Space_Mono,
  Lalezar,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";
import "./no-glow.css";
// Font Awesome Duotone Thin, cut to the icons in use by `npm run icons`.
import "./icons/icons.css";
import "./fonts/ibm-plex-sans.css";
// Estedad, for Persian.
import "./fonts/estedad.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { LanguageProvider } from "@/context/LanguageContext";
import { AudioPlayerProvider } from "@/context/AudioPlayerContext";
import BackToTop from "@/components/ui/BackToTop";
import ScrollState from "@/components/ui/ScrollState";
import CommandMenu from "@/components/ui/CommandMenu";
import GlobalMiniPlayer from "@/components/ui/GlobalMiniPlayer";
import Footer from "@/components/Footer";
import SkipLinks from "@/components/ui/SkipLinks";
import { i18n, getLocaleConfig } from '../i18n';
import { AnalyticsProvider } from "../../seo/AnalyticsProvider";
import SmoothMotionProvider from "@/components/SmoothMotionProvider";
import WorldLayer from "@/components/worlds/WorldLayer";
import { worldBootstrapScript } from "@/worlds/bootstrap";
import { cornersScript } from '@/worlds/corners-script';
import { motionScript } from "@/design-system/space/motion-script";
import { structuredDataGenerator, toJsonLd } from "../../seo/structured-data";
import { seoConfig } from "../../seo/config";

// Typefaces. Two families carry the default world: Hedvig Letters Serif for
// what is set large, Schibsted Grotesk for what you read. Roles are
// assigned in src/design-system/tokens.css, which refers to the families by
// name; the `variable` here only exposes each face for debugging and one-off
// use. `subsets` chooses what is preloaded, not what is available: latin-ext
// (names and loanwords beyond basic Latin) still loads on demand through
// unicode-range. Only these two are preloaded: they set the first screen.
const displayFace = Hedvig_Letters_Serif({
  variable: "--face-hedvig",
  weight: '400',
  subsets: ["latin"],
  display: 'swap',
});
const textFace = Schibsted_Grotesk({
  variable: "--face-schibsted",
  subsets: ["latin"],
  display: 'swap',
});

// Arabic: Tajawal for titles and text. It has no چ ژ گ ک ی, so Persian is set in
// Estedad (fonts/estedad.css). Not preloaded, so the six Latin languages don't pay for them.
const arabicFace = Tajawal({
  variable: "--face-tajawal",
  weight: ['400', '500', '700'],
  subsets: ["arabic"],
  display: 'swap',
  preload: false,
});
// Behind the Latin faces: an Arabic or Persian word in a page of another language.
const fallbackDisplayFace = Markazi_Text({
  variable: "--face-markazi",
  weight: '400',
  subsets: ["arabic"],
  display: 'swap',
  preload: false,
});
const fallbackFace = Vazirmatn({
  variable: "--face-vazirmatn",
  subsets: ["arabic"],
  display: 'swap',
  preload: false,
});

// Code and data only. Never above the fold on its own.
const monoFace = IBM_Plex_Mono({
  variable: "--face-plex-mono",
  weight: ['400', '600'],
  subsets: ["latin"],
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
const spaceGrotesk = Space_Grotesk({ display: 'swap', preload: false, subsets: ['latin'], variable: '--face-space-grotesk' });
const worldFaceVariables = [bangers, rubik, spaceMono, lalezar, spaceGrotesk]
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
    default: seoConfig.siteTitle,
    template: '%s | Ali Al-Zuhairi',
  },
  description: seoConfig.siteDescription,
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
  // Who the site is about and the site itself, on every page. Pages add their
  // own block (profile, article) that refers back to these by @id.
  const siteGraph = toJsonLd(structuredDataGenerator.generateSiteGraph());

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
        {/* Blocking script: how much may move, as <html data-motion="full|light|still">.
            Layouts depend on it, so it has to be there before the first paint. */}
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
        {/* Blocking script: how round the corners are, as --corners on <html>. */}
        <script dangerouslySetInnerHTML={{ __html: cornersScript }} />
        {/* The same answer for what reads the older names: window.__ALUX_DISABLE_ANIM
            (SmoothMotionProvider) and data-reduce-motion (the stylesheets). */}
        <script dangerouslySetInnerHTML={{ __html: `(function(){try{var d=document.documentElement,w=window,r=d.getAttribute("data-motion")==="still";if(w.innerWidth<=768)d.setAttribute("data-mobile-device","");if(r)d.setAttribute("data-reduce-motion","");w.__ALUX_DISABLE_ANIM=r}catch(e){}})()` }} />
        {/* Additional favicon meta tags for better browser support */}
        <link rel="icon" type="image/x-icon" href="/favicon.ico?v=2" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon.png?v=2" />
        <link rel="apple-touch-icon" href="/favicon.png?v=2" />
        <meta name="msapplication-TileImage" content="/favicon.png?v=2" />
        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: siteGraph }}
        />
      </head>
      <body className={`${displayFace.variable} ${textFace.variable} ${arabicFace.variable} ${fallbackDisplayFace.variable} ${fallbackFace.variable} ${monoFace.variable} ${worldFaceVariables}`}>
        <ThemeProvider>
          <LanguageProvider>
            <AudioPlayerProvider>
              <AnalyticsProvider>
                <SmoothMotionProvider>
                  <SkipLinks />
                  {children}
                  <CommandMenu />
                  <GlobalMiniPlayer />
                  <BackToTop />
                  <ScrollState />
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
