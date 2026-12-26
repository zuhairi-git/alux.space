/* Checks what the home page costs a visitor, in every world, light and on both kinds of
   screen, and fails when it is over the budget.

     npm run build && node scripts/scenery/check-weight.mjs    every world that has pictures
     node scripts/scenery/check-weight.mjs original phone      only some

   Each visit is a real one: open the page, look, scroll to the end. It counts what the
   browser downloads, compressed, and that nothing of another world or light is among it.
   Needs Playwright, which the site itself doesn't use:
     npm install --no-save playwright && npx playwright install chromium */

import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import zlib from "node:zlib";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const { chromium } = createRequire(import.meta.url)("playwright");
const out = path.join(path.dirname(fileURLToPath(import.meta.url)), "../../out");

/**
 * KB, except memory (MB of decoded pictures) and shift (layout shift; text settles by a few
 * pixels when its font arrives, everything else has to stay where it is). Pages that Next.js
 * fetches ahead for the links in view are counted apart and have no limit.
 */
const BUDGET = {
  desktop: { first: 150, pictures: 380, total: 750, shift: 0.01 },
  phone: { first: 70, pictures: 180, total: 700, shift: 0.01, memory: 60 },
};
const SCREENS = {
  desktop: { viewport: { width: 1440, height: 900 } },
  phone: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true },
};
/** The worlds that have pictures. */
const WORLDS = fs.readdirSync(path.join(out, "scenery"), { withFileTypes: true }).filter((entry) => entry.isDirectory()).map(({ name }) => name);
const HOME = "/en/";

const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".svg": "image/svg+xml", ".avif": "image/avif", ".webp": "image/webp", ".woff2": "font/woff2" };
const zipped = new Map();
const server = http.createServer((request, response) => {
  let file = path.join(out, decodeURIComponent(new URL(request.url, "http://localhost").pathname));
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
  if (!fs.existsSync(file)) return response.writeHead(404).end();
  const type = types[path.extname(file)] ?? "application/octet-stream";
  const text = /text|json|svg/.test(type);
  if (!zipped.has(file)) zipped.set(file, text ? zlib.gzipSync(fs.readFileSync(file)) : fs.readFileSync(file));
  response.writeHead(200, { "Content-Type": type, ...(text && { "Content-Encoding": "gzip" }) }).end(zipped.get(file));
});
await new Promise((ready) => server.listen(0, "127.0.0.1", ready));
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch();

async function visit(world, light, screen) {
  const context = await browser.newContext({ ...SCREENS[screen], reducedMotion: "no-preference" });
  await context.addInitScript(([world, appearance]) => {
    localStorage.setItem("alux.world", world);
    localStorage.setItem("alux.appearance", appearance);
    window.shift = 0;
    window.moved = [];
    new PerformanceObserver((list) => list.getEntries().forEach(({ hadRecentInput, value, startTime, sources }) => {
      if (hadRecentInput) return;
      window.shift += value;
      const what = sources.map(({ node, previousRect: from, currentRect: to }) => `${(node?.parentElement && node.nodeType === 3 ? node.parentElement : node)?.className || node?.nodeName} from ${Math.round(from.y)} (${Math.round(from.height)} high) to ${Math.round(to.y)} (${Math.round(to.height)})`);
      if (value > 0.01) window.moved.push(`${value.toFixed(3)} after ${Math.round(startTime)} ms, at ${Math.round(scrollY)} px: ${what.join("; ")}`);
    })).observe({ type: "layout-shift", buffered: true });
  }, [world, light === "day" ? "light" : "dark"]);
  const page = await context.newPage();
  const files = new Map();
  await page.route((url) => url.origin !== base, (route) => route.abort());
  page.on("response", (response) => { const { pathname } = new URL(response.url()); if (response.status() === 200) files.set(pathname, zipped.get([path.join(out, pathname), path.join(out, pathname, "index.html")].find((file) => zipped.has(file)))?.length ?? 0); });
  const sum = (test) => [...files].reduce((total, [name, size]) => total + (test.test(name) ? size : 0), 0) / 1024;
  await page.goto(base + HOME, { waitUntil: "load" });
  await page.waitForTimeout(500);
  const first = sum(/\/scenery\//);
  await page.evaluate(async () => {
    const step = window.innerHeight * 0.6;
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) { window.scrollTo({ top: y, behavior: "instant" }); await new Promise((done) => setTimeout(done, 90)); }
  });
  await page.waitForLoadState("networkidle");
  const { shift, moved, memory, blank } = await page.evaluate(() => {
    const pictures = [...document.querySelectorAll(".sheet > img")];
    return {
      shift: window.shift, moved: window.moved, memory: pictures.reduce((total, { currentSrc, naturalWidth, naturalHeight }) => total + (/-(\d+)\.\w+\?/.exec(currentSrc)?.[1] ?? 0) ** 2 * naturalHeight / naturalWidth * 4, 0) / 1048576,
      blank: pictures.filter((image) => image.checkVisibility() && !image.naturalWidth).length,
    };
  });
  await context.close();
  const strange = [...files.keys()].filter((name) => name.startsWith("/scenery/") && !name.startsWith(`/scenery/${world}/${light}/`));
  return { world, light, screen, first, pictures: sum(/\/scenery\//), total: sum(/^(?!.*\/index\.txt$)/), ahead: sum(/\/index\.txt$/), shift, moved, memory, strange, blank };
}

const only = process.argv.slice(2);
const visits = WORLDS.flatMap((world) => ["day", "night"].flatMap((light) => Object.keys(SCREENS).map((screen) => [world, light, screen])))
  .filter((visit) => only.every((word) => visit.includes(word)));
const results = [];
await Promise.all(Array.from({ length: 3 }, async () => { for (let next; (next = visits.shift());) results.push(await visit(...next)); }));
await browser.close();
server.close();

let broken = false;
console.log("world     light  screen   first screen   all pictures   whole page   other pages ahead   layout shift   pictures in memory");
for (const { world, light, screen, moved, strange, blank, ...costs } of results.sort((a, b) => `${a.world}${a.light}${a.screen}`.localeCompare(`${b.world}${b.light}${b.screen}`))) {
  const limits = BUDGET[screen];
  const cell = (key, width, digits = 0) => { const over = costs[key] > limits[key]; broken ||= over; return `${costs[key].toFixed(digits)}${over ? "!" : ""}`.padStart(width); };
  console.log(`${world.padEnd(10)}${light.padEnd(7)}${screen.padEnd(8)}${cell("first", 10)} KB${cell("pictures", 12)} KB${cell("total", 10)} KB${cell("ahead", 17)} KB${cell("shift", 12, 3)}${cell("memory", 17)} MB`);
  for (const what of moved) console.log(`  jumped by ${what}`);
  if (strange.length) { broken = true; console.log(`  downloads what it doesn't show: ${strange.join(", ")}`); }
  if (blank) { broken = true; console.log(`  ${blank} pictures never arrived`); }
}
if (broken) { console.error(`\nOver the budget where marked with "!": ${JSON.stringify(BUDGET)}`); process.exitCode = 1; }
