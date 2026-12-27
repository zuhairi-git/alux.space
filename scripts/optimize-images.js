#!/usr/bin/env node
/**
 * Writes the resized pictures that src/image-loader.ts points at.
 *
 *   node scripts/optimize-images.js [export directory]     (default: out)
 *
 * For every JPEG, PNG and WebP under /public it writes
 * <out>/_img/<path>-<width>.webp for each width in next.config.js. A picture
 * is never enlarged: above its own width the file is the same picture again,
 * so every address the loader can produce exists. Runs after `next build`;
 * nothing it writes is committed.
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const sharp = require('sharp');

const ROOT = path.resolve(__dirname, '..');
const PUBLIC = path.join(ROOT, 'public');
const OUT = path.resolve(ROOT, process.argv[2] || 'out', '_img');
const { images } = require(path.join(ROOT, 'next.config.js'));
const WIDTHS = [...images.imageSizes, ...images.deviceSizes].sort((a, b) => a - b);
const QUALITY = 78;

function pictures(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) return pictures(full);
    return /\.(jpe?g|png|webp)$/i.test(entry.name) ? [full] : [];
  });
}

async function optimise(file, totals) {
  const source = sharp(file, { failOn: 'none' }).rotate();
  const { width: intrinsic = 0 } = await sharp(file).metadata();
  const target = path.join(OUT, path.relative(PUBLIC, file));
  fs.mkdirSync(path.dirname(target), { recursive: true });
  totals.source += fs.statSync(file).size;

  let largest = null;
  for (const width of WIDTHS) {
    const buffer =
      largest ??
      (await source
        .clone()
        .resize({ width: Math.min(width, intrinsic || width), withoutEnlargement: true })
        .webp({ quality: QUALITY })
        .toBuffer());
    if (width >= intrinsic) largest = buffer;
    fs.writeFileSync(`${target}-${width}.webp`, buffer);
    totals.files += 1;
  }
}

async function main() {
  const started = Date.now();
  const queue = pictures(PUBLIC);
  const count = queue.length;
  const totals = { files: 0, source: 0 };
  // sharp already uses a thread pool per picture; a few at a time keeps memory flat.
  const workers = Array.from({ length: Math.min(4, os.cpus().length) }, async () => {
    while (queue.length > 0) await optimise(queue.pop(), totals);
  });
  await Promise.all(workers);
  console.log(
    `✓ Images: ${count} pictures (${(totals.source / 1048576).toFixed(1)} MB) → ${totals.files} files in ${path.relative(ROOT, OUT)}, ${((Date.now() - started) / 1000).toFixed(1)} s`
  );
}

main().catch((error) => {
  console.error(`✖ Image optimisation failed: ${error.message}`);
  process.exit(1);
});
