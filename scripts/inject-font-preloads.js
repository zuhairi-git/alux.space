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
 * Arabic and Persian pages also get the face they are read in. next/font cannot preload by
 * language, and the page is laid out again when these arrive late: everything below the title moved.
 *
 * Runs after `next build`, from scripts/finish-export.js.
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

/** The face a language is read in: Tajawal has no Persian letters. */
const FACES = { ar: 'Tajawal', fa: 'Estedad' };

/** The files with the Arabic letters of these faces, read from the stylesheets. */
function arabicFonts(families) {
  const folder = path.join(OUT, '_next', 'static', 'css');
  const files = new Set();
  for (const name of fs.existsSync(folder) ? fs.readdirSync(folder) : []) {
    if (!name.endsWith('.css')) continue;
    for (const [face] of fs.readFileSync(path.join(folder, name), 'utf8').matchAll(/@font-face\s*\{[^}]*\}/g)) {
      if (!new RegExp(`font-family:\\s*["']?(${families})["']?;`).test(face) || !/unicode-range:\s*u\+06/i.test(face)) continue;
      const file = face.match(/\/media\/([^)"']+\.woff2)/);
      if (file) files.add(file[1]);
    }
  }
  return [...files].sort();
}

const linkTo = (file) =>
  `<link rel="preload" href="/_next/static/media/${file}" as="font" crossorigin="" type="font/woff2"/>`;

/** Before the first stylesheet, so the fonts are requested as early as the CSS. */
function addLinks(html, links) {
  const anchor = html.indexOf('<link rel="stylesheet"');
  return anchor === -1 ? html : html.slice(0, anchor) + links + html.slice(anchor);
}

function preloadArabic() {
  for (const [locale, families] of Object.entries(FACES)) {
    const fonts = arabicFonts(families);
    const folder = path.join(OUT, locale);
    const pages = fs.existsSync(folder) ? htmlFiles(folder) : [];
    let updated = 0;
    for (const file of pages) {
      const html = fs.readFileSync(file, 'utf8');
      const links = fonts.filter((font) => !html.includes(`/media/${font}" as="font"`)).map(linkTo).join('');
      if (!links) continue;
      fs.writeFileSync(file, addLinks(html, links), 'utf8');
      updated += 1;
    }
    console.log(`[inject-font-preloads] ${families} on ${updated}/${pages.length} pages in /${locale} (${fonts.length} fonts)`);
  }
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

  const links = fonts.map(linkTo).join('');

  let updated = 0;
  let already = 0;
  const pages = htmlFiles(OUT);

  for (const file of pages) {
    const html = fs.readFileSync(file, 'utf8');
    if (/<link[^>]+as="font"/.test(html)) {
      already += 1;
      continue;
    }
    const linked = addLinks(html, links);
    if (linked === html) continue;
    fs.writeFileSync(file, linked, 'utf8');
    updated += 1;
  }

  console.log(
    `[inject-font-preloads] ${updated}/${pages.length} files updated, ${already} already had preloads (${fonts.length} fonts)`
  );
}

main();
preloadArabic();
