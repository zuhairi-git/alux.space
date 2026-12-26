#!/usr/bin/env node
/**
 * Everything a static export needs after `next build` has written out/.
 *
 * next.config.js registers this for every `next build`, so the site is complete
 * whichever command started the build. That matters on a host that runs
 * `next build` itself: without these steps the pages would point at resized
 * pictures that do not exist, and <html> would have no language.
 *
 * Can also be run by hand against an existing export.
 */
const { execFileSync } = require('child_process');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

const STEPS = [
  // The resized pictures src/image-loader.ts points at.
  'optimize-images.js',
  // <html lang dir>, which the layout cannot set under `output: 'export'`.
  'inject-html-lang.js',
  // A build made on Windows comes out without font preload links.
  'inject-font-preloads.js',
  'seo-build.js',
];

function finishExport() {
  for (const step of STEPS) {
    execFileSync(process.execPath, [path.join(__dirname, step)], { cwd: ROOT, stdio: 'inherit' });
  }
}

/**
 * Next.js has no hook that runs after an export, so this waits for the build
 * process to end. Only the `next build` process itself registers: its workers
 * load next.config.js too. If a step fails, the build fails.
 */
function finishExportAfterBuild() {
  const isBuild = /(^|[\\/])next(\.js|\.cmd)?$/.test(process.argv[1] || '') && process.argv[2] === 'build';
  if (!isBuild) return;

  process.once('exit', (code) => {
    if (code !== 0) return;
    try {
      finishExport();
    } catch (error) {
      console.error(`✖ The export was built but could not be finished: ${error.message}`);
      process.exitCode = 1;
    }
  });
}

module.exports = { finishExportAfterBuild };

if (require.main === module) finishExport();
