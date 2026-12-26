#!/usr/bin/env node
/**
 * Adds font preload links to the exported HTML when Next.js left them out.
 *
 * Why this exists: Next records which fonts to preload by looking for
 * "/next-font-loader/index.js?" in each module's request path. On Windows the
 * path uses backslashes, the test never matches, and the font manifest comes
 * out empty, so a build made on Windows ships no <link rel="preload" as="font">
 * and first paint shows fallback type. A build made on Linux (CI) has the
 * links already, and this script leaves those pages alone.
 *
 * What it preloads: the files next/font marked for preloading, which it names
 * `*.p.woff2`. Those are Hedvig Letters Serif and Schibsted Grotesk; every other
 * face is set to `preload: false` in src/app/layout.tsx and is not touched.
 *
 * Runs after `next build`, from scripts/run-build.js.
 */
const fs = require('fs');
const path = require('path');

const OUT = path.resolve(__dirname, '..', 'out');
const MEDIA = path.join(OUT, '_next', 'static', 'media');

function htmlFiles(dir) {
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== '_next') files.push(...htmlFiles(full));
    } else if (entry.name.endsWith('.html')) {
      files.push(full);
    }
  }
  return files;
}

function main() {
  if (!fs.existsSync(OUT)) {
    console.error('[inject-font-preloads] out/ not found — run `next build` first.');
    process.exit(1);
  }

  const fonts = fs.existsSync(MEDIA)
    ? fs.readdirSync(MEDIA).filter((file) => /\.p\.woff2$/.test(file)).sort()
    : [];
  if (fonts.length === 0) {
    console.log('[inject-font-preloads] no preloadable fonts found; nothing to do.');
    return;
  }

  const links = fonts
    .map(
      (file) =>
        `<link rel="preload" href="/_next/static/media/${file}" as="font" crossorigin="" type="font/woff2"/>`
    )
    .join('');

  let updated = 0;
  let already = 0;
  const pages = htmlFiles(OUT);

  for (const file of pages) {
    const html = fs.readFileSync(file, 'utf8');
    if (/<link[^>]+as="font"/.test(html)) {
      already += 1;
      continue;
    }
    // Before the first stylesheet, so the fonts are requested as early as the CSS.
    const anchor = html.indexOf('<link rel="stylesheet"');
    if (anchor === -1) continue;
    fs.writeFileSync(file, html.slice(0, anchor) + links + html.slice(anchor), 'utf8');
    updated += 1;
  }

  console.log(
    `[inject-font-preloads] ${updated}/${pages.length} files updated, ${already} already had preloads (${fonts.length} fonts)`
  );
}

main();
