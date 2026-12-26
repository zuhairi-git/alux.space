#!/usr/bin/env node
/**
 * Photographs every running prototype in light and dark for the previews on
 * Home, the portfolio page and the prototype stage.
 *
 *   npm run build && npx serve out   (or any server of the site)
 *   node scripts/capture-previews.js http://localhost:3000
 *
 * Writes public/images/previews/<prototype id>-<light|dark>.webp. Run it again
 * after a visible change to a prototype. Needs a Chrome: Puppeteer's own, or
 * CHROME_PATH.
 */
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');
const ts = require('typescript');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'public', 'images', 'previews');
const PROJECTS = path.join(ROOT, 'src', 'content', 'portfolio');
const BASE = (process.argv[2] || 'http://localhost:3000').replace(/\/$/, '');

const SIZE = {
  web: { width: 1280, height: 800, scale: 1.25 },
  ios: { width: 392, height: 800, scale: 2 },
  android: { width: 392, height: 800, scale: 2 },
};

/** Every prototype in the project files, read without a bundler. */
function readPrototypes() {
  return fs
    .readdirSync(PROJECTS)
    .filter((file) => file.endsWith('.ts') && !['index.ts', 'studies.ts'].includes(file))
    .flatMap((file) => {
      const { outputText } = ts.transpileModule(fs.readFileSync(path.join(PROJECTS, file), 'utf8'), {
        compilerOptions: { module: ts.ModuleKind.CommonJS },
      });
      const loaded = { exports: {} };
      new Function('module', 'exports', 'require', outputText)(loaded, loaded.exports, require);
      return loaded.exports.default?.prototypes ?? [];
    });
}

async function main() {
  const puppeteer = require('puppeteer');
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox'],
    ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}),
  });
  const jobs = readPrototypes().flatMap((prototype) =>
    ['light', 'dark'].map((appearance) => ({ prototype, appearance }))
  );

  const work = async () => {
    for (let job = jobs.pop(); job; job = jobs.pop()) {
      const { prototype, appearance } = job;
      const { width, height, scale } = SIZE[prototype.platform];
      const context = await browser.createBrowserContext();
      const page = await context.newPage();
      await page.setViewport({ width, height, deviceScaleFactor: scale });
      await page.emulateMediaFeatures([
        { name: 'prefers-color-scheme', value: appearance },
        { name: 'prefers-reduced-motion', value: 'reduce' },
      ]);
      await page.evaluateOnNewDocument((value) => {
        localStorage.setItem('alux.world', 'original');
        localStorage.setItem('alux.appearance', value);
      }, appearance);
      const route = `${prototype.localizedRoute ? '/en' : ''}${prototype.href}/`;
      await page.goto(`${BASE}${route}?embed=1`, { waitUntil: 'load' });
      await page.evaluate(() => document.fonts.ready);
      await new Promise((resolve) => setTimeout(resolve, 1500));
      const png = await page.screenshot();
      const file = path.join(OUT, `${prototype.id}-${appearance}.webp`);
      await sharp(Buffer.from(png)).webp({ quality: 82 }).toFile(file);
      console.log(`✓ ${path.relative(ROOT, file)} ${(fs.statSync(file).size / 1024).toFixed(0)} KB`);
      await context.close();
    }
  };
  await Promise.all([work(), work(), work()]);
  await browser.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
