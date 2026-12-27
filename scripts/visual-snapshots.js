/**
 * Visual snapshots — a before/after check for changes to tokens, type or
 * shared components.
 *
 *   1. Start the site:            npm run dev   (or serve the `out/` export)
 *   2. Before the change:         npm run snapshots:baseline
 *   3. Make the change, then:     npm run snapshots:compare
 *
 * `baseline` saves a full-page screenshot of each route below at a phone and
 * a desktop width into .snapshots/baseline/. `compare` captures the same set
 * into .snapshots/current/, measures how much of each page changed, writes a
 * highlighted diff image to .snapshots/diff/ for every page that did, and
 * exits with code 1 if any page changed by more than the threshold.
 *
 * Options:
 *   --base <url>        site to capture            (default http://localhost:3000)
 *   --threshold <pct>   allowed change per page    (default 0.5)
 *   --only <text>       capture only pages whose id contains <text>
 *                       (an id is route-locale.world, e.g. home-ar.hextech-dark)
 *   --worlds <list>     worlds to capture, as comma-separated world-appearance
 *                       pairs (hextech-dark,multiverse-light) or `all`
 *                       (default original-light)
 *   --locales <list>    languages for every route, comma-separated or `all`
 *                       (default: each route's own list below)
 *
 * A world is chosen the way a returning visitor's is: the site's own
 * localStorage keys are written before the page loads, so the pre-paint
 * bootstrap (src/worlds/bootstrap.ts) applies it. Motion is switched off, so
 * every page stands in its still layout and nothing in a scene moves.
 *
 * The full matrix is large: --worlds all --locales all is 9 world-appearance
 * pairs × 8 languages × 11 routes × 2 widths. Capture the slice a change touches.
 *
 * The comparison runs inside the headless browser, so there is nothing to
 * install beyond puppeteer, which is already a dev dependency. .snapshots/ is
 * git-ignored: a baseline is local and belongs to the change being made.
 */

const fs = require('fs');
const path = require('path');

// `{locale}` is replaced by each language in `locales`, or in --locales.
const ROUTES = [
  { name: 'home', path: '/{locale}/', locales: ['en', 'fi', 'ar'] },
  { name: 'hub', path: '/{locale}/portfolio/', locales: ['en'] },
  { name: 'case-axiom', path: '/{locale}/portfolio/axiom/', locales: ['en'] },
  { name: 'case-workflow', path: '/{locale}/portfolio/workflow/', locales: ['ar'] },
  { name: 'blog', path: '/{locale}/blog/', locales: ['en'] },
  { name: 'post', path: '/{locale}/blog/sharpened-by-machine/', locales: ['en', 'ar'] },
  { name: 'audio', path: '/{locale}/audio/', locales: ['en'] },
  { name: 'design', path: '/design/', locales: ['en'] },
  { name: 'design-buttons', path: '/design/buttons/', locales: ['en'] },
  // The typography specimen keeps its state in the URL
  // (src/app/design/typography/Specimen.tsx): one world in detail, which
  // follows the world set below, and every world side by side.
  { name: 'specimen', path: '/design/typography/?lang={locale}', locales: ['en'] },
  { name: 'specimen-compare', path: '/design/typography/?view=compare&lang={locale}', locales: ['en', 'fi', 'ar'] },
];

// The languages the site ships (src/i18n.ts).
const LOCALES = ['en', 'fi', 'ar', 'fa', 'sv', 'de', 'es', 'da'];

// Every world in every appearance it is designed for (src/worlds/registry.ts).
const WORLDS = [
  'original-light',
  'original-dark',
  'nebula-dark',
  'multiverse-light',
  'multiverse-dark',
  'hextech-light',
  'hextech-dark',
  'trisolaris-light',
  'trisolaris-dark',
];

// The keys the site reads before first paint (src/worlds/registry.ts, src/design-system/space/motion-script.ts).
const STORAGE = { world: 'alux.world', appearance: 'alux.appearance', motion: 'alux.motion' };

/** Parses a comma-separated option against the values it may take; `all` means every one. */
function listOption(flag, allowed) {
  const raw = arg(flag, '');
  if (!raw) return null;
  if (raw === 'all') return allowed;
  const values = raw.split(',').map((v) => v.trim()).filter(Boolean);
  const unknown = values.filter((v) => !allowed.includes(v));
  if (unknown.length) {
    console.error(`Unknown value for ${flag}: ${unknown.join(', ')}. Expected one of: ${allowed.join(', ')} (or all).`);
    process.exit(2);
  }
  return values;
}

const VIEWPORTS = [
  { name: 'compact', width: 375, height: 812, isMobile: true, hasTouch: true, deviceScaleFactor: 1 },
  { name: 'wide', width: 1440, height: 900, deviceScaleFactor: 1 },
];

const ROOT = path.join(process.cwd(), '.snapshots');

function arg(flag, fallback) {
  const i = process.argv.indexOf(flag);
  return i > -1 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
}

// Motion, carets and scroll-linked reveals make two captures of the same page
// differ. Switch them off so only real changes show up.
const FREEZE_CSS = `
  *, *::before, *::after {
    animation: none !important;
    transition: none !important;
    caret-color: transparent !important;
    scroll-behavior: auto !important;
  }
  nextjs-portal { display: none !important; }
`;

/** Every page to capture: route × language × world. */
function plan({ only, worlds, locales }) {
  const pages = [];
  for (const route of ROUTES) {
    for (const locale of locales ?? route.locales) {
      for (const worldKey of worlds) {
        const id = `${route.name}-${locale}.${worldKey}`;
        if (only && !id.includes(only)) continue;
        pages.push({ id, path: route.path.replace('{locale}', locale), worldKey });
      }
    }
  }
  return pages;
}

async function capture(browser, base, label, options) {
  const dir = path.join(ROOT, label);
  fs.mkdirSync(dir, { recursive: true });
  const files = [];

  for (const target of plan(options)) {
    const [world, appearance] = target.worldKey.split('-');
    for (const vp of VIEWPORTS) {
      const page = await browser.newPage();
      await page.setViewport(vp);
      await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
      await page.evaluateOnNewDocument(
        (keys, w, a) => {
          try {
            localStorage.setItem(keys.world, w);
            localStorage.setItem(keys.appearance, a);
            localStorage.setItem(keys.ambient, 'paused');
          } catch {
            // Storage blocked: the page falls back to its default world.
          }
        },
        STORAGE,
        world,
        appearance
      );
      const file = `${target.id}.${vp.name}.png`;
      try {
        await page.goto(base + target.path, { waitUntil: 'networkidle2', timeout: 90000 });
        await page.addStyleTag({ content: FREEZE_CSS });
        await page.evaluate(() => document.fonts.ready);
        // Walk the page once so lazy images and in-view reveals have run.
        await page.evaluate(async () => {
          const step = window.innerHeight;
          for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
            window.scrollTo(0, y);
            await new Promise((r) => setTimeout(r, 120));
          }
          window.scrollTo(0, 0);
          await new Promise((r) => setTimeout(r, 300));
        });
        await page.screenshot({ path: path.join(dir, file), fullPage: true });
        files.push(file);
        console.log(`  captured ${label}/${file}`);
      } catch (err) {
        console.log(`  FAILED   ${label}/${file}: ${err.message}`);
      }
      await page.close();
    }
  }
  return files;
}

/** Compares two PNGs on a canvas in the browser. Returns the changed share. */
async function diff(browser, fileA, fileB, fileOut) {
  const page = await browser.newPage();
  const a = 'data:image/png;base64,' + fs.readFileSync(fileA).toString('base64');
  const b = 'data:image/png;base64,' + fs.readFileSync(fileB).toString('base64');

  const result = await page.evaluate(
    async (srcA, srcB) => {
      const load = (src) =>
        new Promise((resolve, reject) => {
          const img = new Image();
          img.onload = () => resolve(img);
          img.onerror = reject;
          img.src = src;
        });
      const [imgA, imgB] = await Promise.all([load(srcA), load(srcB)]);
      const w = Math.max(imgA.width, imgB.width);
      const h = Math.max(imgA.height, imgB.height);
      const draw = (img) => {
        const c = document.createElement('canvas');
        c.width = w;
        c.height = h;
        const ctx = c.getContext('2d', { willReadFrequently: true });
        ctx.drawImage(img, 0, 0);
        return ctx.getImageData(0, 0, w, h);
      };
      const da = draw(imgA);
      const db = draw(imgB);
      const out = document.createElement('canvas');
      out.width = w;
      out.height = h;
      const octx = out.getContext('2d');
      const od = octx.createImageData(w, h);
      let changed = 0;
      for (let i = 0; i < da.data.length; i += 4) {
        const delta =
          Math.abs(da.data[i] - db.data[i]) +
          Math.abs(da.data[i + 1] - db.data[i + 1]) +
          Math.abs(da.data[i + 2] - db.data[i + 2]) +
          Math.abs(da.data[i + 3] - db.data[i + 3]);
        // Ignore sub-perceptual differences from font anti-aliasing.
        if (delta > 48) {
          changed++;
          od.data[i] = 255;
          od.data[i + 1] = 0;
          od.data[i + 2] = 96;
          od.data[i + 3] = 255;
        } else {
          // A faint copy of the new page, so the highlights have context.
          od.data[i] = db.data[i];
          od.data[i + 1] = db.data[i + 1];
          od.data[i + 2] = db.data[i + 2];
          od.data[i + 3] = 70;
        }
      }
      octx.putImageData(od, 0, 0);
      return {
        share: changed / (w * h),
        heightA: imgA.height,
        heightB: imgB.height,
        png: changed ? out.toDataURL('image/png') : null,
      };
    },
    a,
    b
  );
  await page.close();

  if (result.png) {
    fs.mkdirSync(path.dirname(fileOut), { recursive: true });
    fs.writeFileSync(fileOut, Buffer.from(result.png.split(',')[1], 'base64'));
  }
  return result;
}

async function main() {
  const mode = process.argv[2];
  if (mode !== 'baseline' && mode !== 'compare') {
    console.log(
      'Usage: node scripts/visual-snapshots.js <baseline|compare> [--base url] [--threshold pct] [--only text]' +
        ' [--worlds list|all] [--locales list|all]'
    );
    process.exit(2);
  }
  const base = arg('--base', 'http://localhost:3000').replace(/\/$/, '');
  const threshold = parseFloat(arg('--threshold', '0.5'));
  const options = {
    only: arg('--only', ''),
    worlds: listOption('--worlds', WORLDS) ?? ['original-light'],
    locales: listOption('--locales', LOCALES),
  };
  console.log(`${plan(options).length} pages × ${VIEWPORTS.length} widths (worlds: ${options.worlds.join(', ')})`);

  let puppeteer;
  try {
    puppeteer = require('puppeteer');
  } catch {
    console.error('puppeteer is not installed. Run `npm install` first.');
    process.exit(2);
  }

  const browser = await puppeteer.launch({ headless: true });
  let failed = 0;
  try {
    if (mode === 'baseline') {
      console.log(`Capturing baseline from ${base}`);
      const files = await capture(browser, base, 'baseline', options);
      console.log(`\n${files.length} snapshots saved to .snapshots/baseline/`);
    } else {
      if (!fs.existsSync(path.join(ROOT, 'baseline'))) {
        console.error('No baseline found. Run `npm run snapshots:baseline` before making the change.');
        process.exit(2);
      }
      console.log(`Capturing current state from ${base}`);
      const files = await capture(browser, base, 'current', options);
      fs.rmSync(path.join(ROOT, 'diff'), { recursive: true, force: true });

      console.log('\nChange per page (share of pixels):');
      for (const file of files) {
        const before = path.join(ROOT, 'baseline', file);
        if (!fs.existsSync(before)) {
          console.log(`  new      ${file}`);
          continue;
        }
        const r = await diff(browser, before, path.join(ROOT, 'current', file), path.join(ROOT, 'diff', file));
        const pct = r.share * 100;
        const over = pct > threshold;
        if (over) failed++;
        const height = r.heightA !== r.heightB ? `  height ${r.heightA} -> ${r.heightB}px` : '';
        console.log(`  ${over ? 'CHANGED ' : 'ok      '} ${pct.toFixed(2).padStart(6)}%  ${file}${height}`);
      }
      console.log(
        failed
          ? `\n${failed} page(s) changed by more than ${threshold}%. Diff images are in .snapshots/diff/.`
          : `\nNo page changed by more than ${threshold}%.`
      );
    }
  } finally {
    await browser.close();
  }
  process.exit(failed ? 1 : 0);
}

main().catch((err) => {
  console.error(err);
  process.exit(2);
});
