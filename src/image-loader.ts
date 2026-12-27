/**
 * Where next/image finds an image at a given width.
 *
 * The site is a static export, so there is no image server. After a build,
 * scripts/optimize-images.js writes a WebP of every picture under /public at
 * each width in next.config.js, to /_img/<path>-<width>.webp. This loader
 * returns those addresses. In development the original file is served.
 */
export default function imageLoader({
  src,
  width,
  quality,
}: {
  src: string;
  width: number;
  quality?: number;
}): string {
  if (src.startsWith('https://images.unsplash.com/') || src.startsWith('https://plus.unsplash.com/')) {
    const url = new URL(src);
    url.searchParams.set('w', String(width));
    url.searchParams.set('q', String(quality ?? 75));
    url.searchParams.set('auto', 'format');
    return url.href;
  }

  const raster = /^\/(?!\/).+\.(?:jpe?g|png|webp)$/i.test(src);
  if (!raster) return src;
  if (process.env.NODE_ENV !== 'production') return `${src}?w=${width}`;
  return `/_img${src}-${width}.webp`;
}
