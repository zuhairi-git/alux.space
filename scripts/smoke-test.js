#!/usr/bin/env node
/**
 * Opens every page of the static export and checks that it holds together.
 *
 *   node scripts/smoke-test.js [export directory]        (default: out)
 *     --only <text>    only routes that contain <text>
 *     --width <px>     viewport width                    (default 390)
 *
 * On each page: it loads, has exactly one h1 and one main landmark, the right
 * lang and dir, does not scroll sideways, requests nothing that is missing,
 * and writes no error to the console. On one page of each kind it also runs
 * axe, the accessibility checker, in light and dark.
 *
 * Requests that leave the site are blocked, so the result does not depend on
 * the network. Needs a Chrome: Puppeteer's own, or CHROME_PATH.
 */
const fs = require('fs');
const http = require('http');
const os = require('os');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
const option = (name, fallback) => {
  const index = args.indexOf(name);
  return index === -1 ? fallback : args[index + 1];
};
const directory = args[0] && !args[0].startsWith('--') ? args[0] : 'out';
const OUT = path.resolve(ROOT, directory);
const ONLY = option('--only', '');
const WIDTH = Number(option('--width', 390));
const WORKERS = Math.max(2, Math.min(6, os.cpus().length));

const RTL = new Set(['ar', 'fa']);
const LOCALES = new Set(['en', 'fi', 'ar', 'fa', 'sv', 'de', 'es', 'da']);

/** Pages that are not part of the site as a visitor meets it. */
const NOT_A_PAGE = /^\/(404|_not-found|google[0-9a-z]+)/;

/**
 * One page of each kind, for the slower accessibility check. Arabic covers the
 * mirrored layout.
 */
const KINDS = [
  '/en/', '/ar/', '/en/portfolio/', '/en/portfolio/workflow/', '/ar/portfolio/jobseeking/',
  '/en/portfolio/market-intelligence/', '/en/portfolio/healthcare-prioritization/',
  '/en/portfolio/healthcare-prioritization/deck/', '/en/portfolio/accessibility/',
  '/en/portfolio/game-strategy/', '/en/portfolio/promptforge/', '/en/portfolio/axiom/',
  '/en/portfolio/delegate/', '/en/portfolio/intelligence-by-design/', '/en/portfolio/prompt-as-ux/',
  '/en/portfolio/hollow-county/', '/en/portfolio/workflow/admin/', '/en/blog/',
  '/en/blog/sharpened-by-machine/', '/en/audio/', '/en/prompt/', '/design/',
];

function routes(folder = OUT, prefix = '/') {
  return fs.readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
    if (entry.isDirectory()) {
      return entry.name.startsWith('_') ? [] : routes(path.join(folder, entry.name), `${prefix}${entry.name}/`);
    }
    return entry.name === 'index.html' ? [prefix] : [];
  });
}

/** A page that only sends the visitor on has no content of its own to check. */
function isRedirect(route) {
  const html = fs.readFileSync(path.join(OUT, route, 'index.html'), 'utf8');
  return html.includes('class="alux-splash"') || /<meta[^>]+http-equiv="refresh"/i.test(html) || html.includes('NEXT_REDIRECT');
}

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8',
};

function serve() {
  const server = http.createServer((request, response) => {
    const { pathname } = new URL(request.url, 'http://localhost');
    let file = path.join(OUT, path.normalize(decodeURIComponent(pathname)));
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
    if (!file.startsWith(OUT) || !fs.existsSync(file)) {
      response.writeHead(404).end();
      return;
    }
    response.writeHead(200, { 'Content-Type': TYPES[path.extname(file).toLowerCase()] ?? 'application/octet-stream' });
    fs.createReadStream(file).pipe(response);
  });
  return new Promise((resolve) => server.listen(0, () => resolve(server)));
}

async function launch() {
  const puppeteer = require('puppeteer');
  return puppeteer.launch({
    headless: true,
    args: ['--no-sandbox'],
    ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}),
  });
}

async function openPage(browser, base, appearance) {
  const page = await browser.newPage();
  await page.setViewport({ width: WIDTH, height: 844 });
  await page.emulateMediaFeatures([
    { name: 'prefers-color-scheme', value: appearance },
    { name: 'prefers-reduced-motion', value: 'reduce' },
  ]);
  await page.setRequestInterception(true);
  page.on('request', (request) =>
    /^(data|blob):/.test(request.url()) || request.url().startsWith(base) ? request.continue() : request.abort()
  );
  return page;
}

async function check(page, base, route) {
  const problems = [];
  const onConsole = (message) => {
    if (message.type() !== 'error') return;
    const { url = '' } = message.location();
    // A blocked request to another site is this test's doing.
    if (message.text().startsWith('Failed to load resource') && !url.startsWith(base)) return;
    if (!message.text().startsWith('Failed to load resource')) problems.push(`console: ${message.text().slice(0, 200)}`);
  };
  const onError = (error) => problems.push(`error: ${String(error.message ?? error).slice(0, 200)}`);
  const onResponse = (response) => {
    if (response.status() >= 400 && response.url().startsWith(base)) {
      problems.push(`${response.status()}: ${response.url().slice(base.length)}`);
    }
  };
  page.on('console', onConsole);
  page.on('pageerror', onError);
  page.on('response', onResponse);

  try {
    await page.goto(base + route, { waitUntil: 'load', timeout: 30000 });
    await new Promise((resolve) => setTimeout(resolve, 150));
    const facts = await page.evaluate(() => ({
      h1: [...document.querySelectorAll('h1')].filter((node) => !node.closest('[hidden]')).length,
      main: document.querySelectorAll('main').length,
      lang: document.documentElement.lang,
      dir: document.documentElement.dir,
      title: document.title,
      sideways: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      broken: [...document.images].filter((image) => image.complete && !image.naturalWidth).map((image) => image.src),
    }));
    const locale = route.split('/')[1];
    if (facts.h1 !== 1) problems.push(`${facts.h1} h1 headings`);
    if (facts.main !== 1) problems.push(`${facts.main} main landmarks`);
    if (!facts.title) problems.push('no title');
    if (LOCALES.has(locale) && facts.lang !== locale) problems.push(`lang is "${facts.lang}"`);
    if (LOCALES.has(locale) && facts.dir !== (RTL.has(locale) ? 'rtl' : 'ltr')) problems.push(`dir is "${facts.dir}"`);
    if (facts.sideways > 0) problems.push(`scrolls sideways by ${facts.sideways}px`);
    for (const source of facts.broken) {
      if (source.startsWith(base)) problems.push(`broken image: ${source.slice(base.length)}`);
    }
  } catch (error) {
    problems.push(`did not load: ${error.message}`);
  }

  page.off('console', onConsole);
  page.off('pageerror', onError);
  page.off('response', onResponse);
  return [...new Set(problems)];
}

const AXE = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');

async function accessibility(page, base, route) {
  await page.goto(base + route, { waitUntil: 'load', timeout: 30000 });
  await new Promise((resolve) => setTimeout(resolve, 500));
  await page.evaluate(AXE);
  const violations = await page.evaluate(async () => {
    // The accessibility study audits a card that is broken on purpose.
    const context = { include: [document], exclude: [['[data-audit-sample]']] };
    const result = await window.axe.run(context, {
      runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'],
      resultTypes: ['violations'],
      iframes: false,
    });
    return result.violations.map(({ id, impact, nodes }) => ({
      id,
      impact,
      count: nodes.length,
      first: `${nodes[0].target.join(' ')} — ${(nodes[0].any[0] ?? nodes[0].all[0] ?? nodes[0].none[0])?.message ?? ''}`,
    }));
  });
  return violations.map(({ id, impact, count, first }) => `axe ${id} (${impact}, ${count}×): ${first.slice(0, 260)}`);
}

async function main() {
  if (!fs.existsSync(path.join(OUT, 'index.html'))) {
    console.error(`✖ No export in ${OUT}. Run the build first.`);
    process.exit(2);
  }
  const started = Date.now();
  const server = await serve();
  const base = `http://localhost:${server.address().port}`;
  const browser = await launch();
  const all = routes().filter((route) => !NOT_A_PAGE.test(route) && !isRedirect(route) && route.includes(ONLY));
  const jobs = [
    ...all.map((route) => ({ route, appearance: 'light' })),
    ...KINDS.filter((route) => all.includes(route)).flatMap((route) =>
      ['light', 'dark'].map((appearance) => ({ route, appearance, axe: true }))
    ),
  ];
  const failures = new Map();
  const total = jobs.length;

  const work = async () => {
    const pages = {};
    for (let job = jobs.shift(); job; job = jobs.shift()) {
      const page = (pages[job.appearance] ??= await openPage(browser, base, job.appearance));
      let problems;
      try {
        problems = job.axe ? await accessibility(page, base, job.route) : await check(page, base, job.route);
      } catch (error) {
        problems = [`check failed: ${error.message}`];
      }
      if (problems.length > 0) {
        const key = job.axe ? `${job.route} (${job.appearance})` : job.route;
        failures.set(key, [...(failures.get(key) ?? []), ...problems]);
      }
    }
  };
  await Promise.all(Array.from({ length: WORKERS }, work));
  await browser.close();
  server.close();

  for (const [route, problems] of [...failures].sort()) {
    console.log(`✖ ${route}\n    ${problems.join('\n    ')}`);
  }
  const seconds = ((Date.now() - started) / 1000).toFixed(0);
  console.log(
    failures.size > 0
      ? `\n✖ ${failures.size} of ${all.length} pages need attention (${total} checks, ${seconds} s)`
      : `✓ ${all.length} pages checked at ${WIDTH}px, ${total - all.length} accessibility runs, no problems (${seconds} s)`
  );
  process.exitCode = failures.size > 0 ? 1 : 0;
}

main().catch((error) => {
  console.error(error);
  process.exit(2);
});
