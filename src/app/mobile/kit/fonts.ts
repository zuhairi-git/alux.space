import { Roboto_Flex } from 'next/font/google';

/**
 * Android prototypes are set in Roboto Flex (REDESIGN_STRATEGY.md §3.3 C,
 * decision D4). It is applied by the Android route layouts only, so iOS
 * routes and the rest of the site never download it. iOS prototypes use the
 * system face on Apple hardware and fall back to the site's text face.
 */
export const androidFace = Roboto_Flex({
  variable: '--face-roboto-flex',
  subsets: ['latin'],
  axes: ['opsz'],
  display: 'swap',
});
