#!/usr/bin/env node
const { execSync } = require('child_process');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const isBuildRunner = path.basename(ROOT).toLowerCase() === 'build-runner';
const isCI = Boolean(
  process.env.CI ||
  process.env.GITHUB_ACTIONS ||
  process.env.VERCEL ||
  process.env.NETLIFY ||
  process.env.ALUX_DIRECT_BUILD === '1'
);

function run(command) {
  execSync(command, { cwd: ROOT, stdio: 'inherit' });
}

if (isBuildRunner || isCI) {
  run('next build');
  // The resized pictures src/image-loader.ts points at.
  run('node scripts/optimize-images.js');
  // Must run against the exported HTML — see scripts/inject-html-lang.js for why
  // <html lang/dir> can't be set from the layout under `output: 'export'`.
  run('node scripts/inject-html-lang.js');
  // Windows builds come out without font preload links; see the script for why.
  run('node scripts/inject-font-preloads.js');
  run('node scripts/seo-build.js');
} else {
  console.log('Local main-workspace build detected; using isolated build runner to avoid .next cache conflicts.');
  run('node scripts/build-isolated.js');
}
