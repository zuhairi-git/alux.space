import localFont from 'next/font/local';

/**
 * Android prototypes are set in Roboto Flex (REDESIGN_STRATEGY.md §3.3 C,
 * decision D4). It is applied by the Android route layouts only, so iOS
 * routes and the rest of the site never download it. iOS prototypes use the
 * system face on Apple hardware and fall back to the site's text face.
 *
 * The file is kept in the repo (Latin subset, weight and optical-size axes)
 * instead of loaded through next/font/google: Google's file name for Roboto
 * Flex is over 220 characters, and Turbopack keeps that name when it writes
 * the font to .next/static/media, which runs past the Windows path limit and
 * fails every Android route.
 */
export const androidFace = localFont({
  src: './fonts/roboto-flex-latin.woff2',
  variable: '--face-roboto-flex',
  weight: '100 1000',
  style: 'normal',
  display: 'swap',
});
