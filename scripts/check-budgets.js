#!/usr/bin/env node
/**
 * Holds the static export to its size budgets.
 *
 *   node scripts/check-budgets.js [export directory]     (default: out)
 *
 * JavaScript and CSS are counted as a visitor downloads them on the first
 * visit: every file the page's HTML asks for, compressed. Raise a budget only
 * on purpose, and say why in the commit.
 */
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.resolve(ROOT, process.argv[2] || 'out');
const KB = 1024;

/** First load per page, compressed, in KB. */
const PAGES = [
  { name: 'Home', route: '/en/', js: 300, css: 60 },
  { name: 'Portfolio', route: '/en/portfolio/', js: 300, css: 60 },
  { name: 'Case study', route: '/en/portfolio/workflow/', js: 300, css: 60 },
  { name: 'Case study with a demo', route: '/en/portfolio/axiom/', js: 300, css: 60 },
  { name: 'Deck', route: '/en/portfolio/healthcare-prioritization/deck/', js: 300, css: 60 },
  { name: 'Article', route: '/en/blog/sharpened-by-machine/', js: 320, css: 60 },
  { name: 'Design system', route: '/design/', js: 320, css: 60 },
];

/** Longest source file, in lines. Content and generated data are not code. */
const MAX_LINES = 400;
const LINES_CHECKED = ['src/components/portfolio', 'src/components/home', 'src/app/design', 'src/app/[locale]'];

const compressed = new Map();
function size(file) {
  if (!compressed.has(file)) compressed.set(file, zlib.gzipSync(fs.readFileSync(file)).length);
  return compressed.get(file);
}

function firstLoad(route) {
  const html = fs.readFileSync(path.join(OUT, route, 'index.html'), 'utf8');
  const total = (pattern) =>
    [...new Set([...html.matchAll(pattern)].map((match) => match[1]))]
      .map((href) => path.join(OUT, decodeURIComponent(href.split('?')[0])))
      .filter((file) => fs.existsSync(file))
      .reduce((sum, file) => sum + size(file), 0);
  return {
    // `noModule` scripts are only for browsers that cannot run modules.
    js: total(/<script(?![^>]*noModule)[^>]*\ssrc="(\/[^"]+\.js[^"]*)"/g),
    css: total(/<link[^>]*rel="stylesheet"[^>]*href="(\/[^"]+)"/g) + total(/<link[^>]*href="(\/[^"]+)"[^>]*rel="stylesheet"/g),
    html: zlib.gzipSync(html).length,
  };
}

function sourceFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) return sourceFiles(full);
    return /\.tsx?$/.test(entry.name) ? [full] : [];
  });
}

const problems = [];
const format = (bytes) => `${(bytes / KB).toFixed(0)} KB`;

for (const { name, route, js, css } of PAGES) {
  if (!fs.existsSync(path.join(OUT, route, 'index.html'))) {
    problems.push(`${name}: ${route} is not in the export`);
    continue;
  }
  const load = firstLoad(route);
  console.log(`  ${name.padEnd(24)} JS ${format(load.js).padStart(7)} / ${js}   CSS ${format(load.css).padStart(6)} / ${css}   HTML ${format(load.html)}`);
  if (load.js > js * KB) problems.push(`${name}: ${format(load.js)} of JavaScript, budget ${js} KB`);
  if (load.css > css * KB) problems.push(`${name}: ${format(load.css)} of CSS, budget ${css} KB`);
}

for (const directory of LINES_CHECKED) {
  for (const file of sourceFiles(path.join(ROOT, directory))) {
    const lines = fs.readFileSync(file, 'utf8').split('\n').length - 1;
    if (lines > MAX_LINES) problems.push(`${path.relative(ROOT, file)}: ${lines} lines, limit ${MAX_LINES}`);
  }
}

if (problems.length > 0) {
  console.error(`✖ Over budget:\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log('✓ Within budget');
