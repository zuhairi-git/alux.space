#!/usr/bin/env node
/**
 * Guards the content layer (src/content).
 *
 * TypeScript already rejects a content file with a missing or misspelt field.
 * This script checks what types cannot:
 *
 *   Blog       every post directory is registered and its slug matches;
 *              dates are real; each language in `copy` has a Markdown body and
 *              each body is listed in `copy`; a marked phrase is in its title;
 *              cover, audio and related case studies resolve; at most one post
 *              is featured; every body uses only the article format
 *              (src/content/blog/markdown.ts)
 *   Portfolio  slugs are unique and have a route; covers exist; every figure
 *              states its source; prototypes point at real routes
 *   Studies    every project has a study, in exactly the languages it lists;
 *              every language has the same chapters made of the same blocks;
 *              figures state a source; the stage names real prototypes and
 *              each demo is shown once; links, photos and images exist; every
 *              marked phrase is closed; no placeholder text
 *   Audio      slugs are unique; audio files and covers exist; recordings are
 *              compressed (.m4a) and together stay under the payload budget
 *   Prompts    ids are unique; template variables and declared variables agree
 *
 * Files under /public are matched case-sensitively, because the site is
 * deployed from Linux and developed on Windows.
 *
 * Exits non-zero on error. Wired into `npm run prebuild`, `npm run precommit`
 * and CI.
 */
const fs = require('fs');
const path = require('path');
const ts = require('typescript');

const ROOT = path.resolve(__dirname, '..');
const CONTENT = path.join(ROOT, 'src', 'content');
const PUBLIC = path.join(ROOT, 'public');
const APP = path.join(ROOT, 'src', 'app');

const errors = [];
const warnings = [];

/* ── Load the TypeScript content modules ─────────────────────────────────── */

// Content modules are plain data with relative imports, so transpiling each
// file on require is enough; no bundler or path aliases are involved.
require.extensions['.ts'] = (module, filename) => {
  const source = fs.readFileSync(filename, 'utf8');
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2019,
      esModuleInterop: true,
    },
    fileName: filename,
  });
  module._compile(outputText, filename);
};

function load(relativePath) {
  try {
    return require(path.join(CONTENT, relativePath));
  } catch (error) {
    errors.push(`Could not load src/content/${relativePath}: ${error.message}`);
    return null;
  }
}

/* ── Helpers ─────────────────────────────────────────────────────────────── */

const rel = (file) => path.relative(ROOT, file).replace(/\\/g, '/');
const isText = (value) => typeof value === 'string' && value.trim().length > 0;

/** True when `file` exists with exactly this spelling, segment by segment. */
function existsExact(base, relativePath) {
  let current = base;
  for (const segment of relativePath.split('/').filter(Boolean)) {
    let entries;
    try {
      entries = fs.readdirSync(current);
    } catch {
      return false;
    }
    if (!entries.includes(segment)) return false;
    current = path.join(current, segment);
  }
  return true;
}

function requirePublicFile(file, where) {
  if (!isText(file)) {
    errors.push(`${where}: missing file path`);
  } else if (!file.startsWith('/')) {
    errors.push(`${where}: "${file}" must start with "/" (a path under /public)`);
  } else if (!existsExact(PUBLIC, file)) {
    errors.push(`${where}: "${file}" does not exist under /public (check spelling and letter case)`);
  }
}

function requireText(object, fields, where) {
  for (const field of fields) {
    if (!isText(object[field])) errors.push(`${where}: "${field}" is missing or empty`);
  }
}

function requireUnique(values, what) {
  const seen = new Set();
  for (const value of values) {
    if (seen.has(value)) errors.push(`${what} "${value}" is used more than once`);
    seen.add(value);
  }
}

function isRealDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

/** Locales listed in src/i18n.ts, read without compiling it. */
function readLocales() {
  const source = fs.readFileSync(path.join(ROOT, 'src', 'i18n.ts'), 'utf8');
  const match = source.match(/locales:\s*\[([^\]]*)\]/);
  if (!match) {
    errors.push('Could not read the locale list from src/i18n.ts');
    return ['en'];
  }
  return match[1]
    .split(',')
    .map((entry) => entry.trim().replace(/^['"]|['"]$/g, ''))
    .filter(Boolean);
}

/** Localized text: English required, other present languages non-empty and known. */
function checkLocalized(value, where, locales) {
  if (!value || typeof value !== 'object') {
    errors.push(`${where}: missing`);
    return;
  }
  if (!isText(value.en)) errors.push(`${where}: English ("en") is missing or empty`);
  for (const [locale, text] of Object.entries(value)) {
    if (!locales.includes(locale)) errors.push(`${where}: unknown language "${locale}"`);
    else if (!isText(text)) errors.push(`${where}: "${locale}" is empty`);
  }
}

function coverage(items, localesOfItem, locales) {
  return locales
    .map((locale) => `${locale} ${items.filter((item) => localesOfItem(item).includes(locale)).length}`)
    .join(', ');
}

/* ── Blog ────────────────────────────────────────────────────────────────── */

function checkBlog(locales, audioSlugs, projectSlugs) {
  const collection = load('blog/index.ts');
  const format = load('blog/markdown.ts');
  if (!collection || !format) return;
  const posts = collection.posts;
  const blogDir = path.join(CONTENT, 'blog');

  const directories = fs
    .readdirSync(blogDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);

  requireUnique(posts.map((post) => post.slug), 'blog: slug');

  for (const directory of directories) {
    if (!posts.some((post) => post.slug === directory)) {
      errors.push(
        `blog/${directory}: not registered in src/content/blog/index.ts, or its slug is not "${directory}"`
      );
    }
  }

  for (const post of posts) {
    const where = `blog/${post.slug}`;
    const directory = path.join(blogDir, String(post.slug));

    if (!directories.includes(post.slug)) {
      errors.push(`${where}: no directory src/content/blog/${post.slug}`);
      continue;
    }

    requireText(post, ['slug', 'date', 'author', 'image'], where);
    if (!isRealDate(post.date)) errors.push(`${where}: date "${post.date}" is not a real YYYY-MM-DD date`);
    requirePublicFile(post.image, `${where}: image`);

    if (!Array.isArray(post.tags) || post.tags.length === 0 || !post.tags.every(isText)) {
      errors.push(`${where}: needs at least one tag`);
    }
    if (!Number.isInteger(post.readingMinutes) || post.readingMinutes < 1) {
      errors.push(`${where}: readingMinutes must be a whole number of minutes`);
    }

    // Copy and bodies must describe the same set of languages.
    const copy = post.copy && typeof post.copy === 'object' ? post.copy : {};
    if (!copy.en) errors.push(`${where}: English copy ("en") is required`);
    for (const [locale, text] of Object.entries(copy)) {
      if (!locales.includes(locale)) {
        errors.push(`${where}: copy has unknown language "${locale}"`);
        continue;
      }
      requireText(text || {}, ['title', 'description'], `${where}: copy.${locale}`);
      if (text?.mark !== undefined && !(isText(text.mark) && String(text.title).includes(text.mark))) {
        errors.push(`${where}: copy.${locale}: "mark" is not a part of the title`);
      }
      const body = path.join(directory, `${locale}.md`);
      if (!fs.existsSync(body)) {
        errors.push(`${where}: copy lists "${locale}" but ${rel(body)} does not exist`);
      } else if (fs.readFileSync(body, 'utf8').trim().length === 0) {
        errors.push(`${where}: ${rel(body)} is empty`);
      } else {
        for (const problem of format.parseArticle(fs.readFileSync(body, 'utf8')).problems) {
          errors.push(`${where}: ${locale}.md ${problem}`);
        }
      }
    }
    for (const file of fs.readdirSync(directory)) {
      const match = file.match(/^(.+)\.md$/);
      if (match && !(match[1] in copy)) {
        errors.push(`${where}: ${file} exists but "${match[1]}" is not listed in copy`);
      }
    }

    if (post.audio !== undefined && !audioSlugs.includes(post.audio)) {
      errors.push(`${where}: audio "${post.audio}" is not an item in src/content/audio`);
    }
    for (const slug of post.related || []) {
      if (slug === post.slug || !posts.some((candidate) => candidate.slug === slug)) {
        errors.push(`${where}: related post "${slug}" is not another post in src/content/blog`);
      }
    }
    for (const slug of post.relatedProjects || []) {
      if (!projectSlugs.includes(slug)) {
        errors.push(`${where}: related project "${slug}" is not in src/content/portfolio`);
      }
    }
  }

  const featured = posts.filter((post) => post.featured);
  if (featured.length > 1) {
    errors.push(`blog: only one post may be featured (${featured.map((post) => post.slug).join(', ')})`);
  }

  const summary = coverage(posts, (post) => Object.keys(post.copy || {}), locales);
  console.log(`[validate-content] blog: ${posts.length} posts (${summary})`);
}

/* ── Portfolio ───────────────────────────────────────────────────────────── */

// Route directories under /portfolio that are redirects, not case studies.
const PORTFOLIO_REDIRECTS = ['collaboration'];
const METRIC_SOURCES = ['measured', 'estimated', 'illustrative'];

// Recordings are speech: AAC, mono, about 64 kbps (see src/content/README.md).
// The budget is the one in the redesign strategy, §9.4.
const AUDIO_EXTENSION = '.m4a';
const AUDIO_BUDGET_MB = 25;

function checkPortfolio(locales) {
  const collection = load('portfolio/index.ts');
  if (!collection) return [];
  const projects = collection.projects;
  const routeDir = path.join(APP, '[locale]', 'portfolio');

  requireUnique(projects.map((project) => project.slug), 'portfolio: slug');

  // Every project file is registered.
  for (const file of fs.readdirSync(path.join(CONTENT, 'portfolio'))) {
    const slug = file.replace(/\.ts$/, '');
    if (file === 'index.ts' || file === 'studies.ts' || !file.endsWith('.ts')) continue;
    if (!projects.some((project) => project.slug === slug)) {
      errors.push(
        `portfolio/${file}: not registered in src/content/portfolio/index.ts, or its slug is not "${slug}"`
      );
    }
  }

  // Every case-study route has a project.
  for (const entry of fs.readdirSync(routeDir, { withFileTypes: true })) {
    if (!entry.isDirectory() || PORTFOLIO_REDIRECTS.includes(entry.name)) continue;
    if (!projects.some((project) => project.slug === entry.name)) {
      errors.push(`portfolio: route /portfolio/${entry.name} has no entry in src/content/portfolio`);
    }
  }

  const prototypeIds = [];
  for (const project of projects) {
    const where = `portfolio/${project.slug}`;
    requireText(project, ['slug', 'tier', 'kind', 'state', 'cover', 'icon'], where);

    if (!fs.existsSync(path.join(routeDir, String(project.slug), 'page.tsx'))) {
      errors.push(`${where}: no route at src/app/[locale]/portfolio/${project.slug}/page.tsx`);
    }
    requirePublicFile(project.cover, `${where}: cover`);

    checkLocalized(project.title, `${where}: title`, locales);
    checkLocalized(project.discipline, `${where}: discipline`, locales);
    checkLocalized(project.summary, `${where}: summary`, locales);

    const translated = Array.isArray(project.translated) ? project.translated : [];
    if (!translated.includes('en')) errors.push(`${where}: translated must include "en"`);
    for (const locale of translated) {
      if (!locales.includes(locale)) errors.push(`${where}: translated has unknown language "${locale}"`);
    }

    for (const [index, metric] of (project.metrics || []).entries()) {
      const at = `${where}: metrics[${index}]`;
      checkLocalized(metric.text, `${at}.text`, locales);
      if (!METRIC_SOURCES.includes(metric.source)) {
        errors.push(`${at}: source must be one of ${METRIC_SOURCES.join(', ')}`);
      }
    }
    if (!Array.isArray(project.highlights)) errors.push(`${where}: highlights must be a list`);

    for (const prototype of project.prototypes || []) {
      const at = `${where}: prototype ${prototype.id}`;
      requireText(prototype, ['id', 'platform', 'label', 'href', 'icon', 'summary'], at);
      prototypeIds.push(prototype.id);
      if (isText(prototype.href)) {
        const base = prototype.localizedRoute ? path.join(APP, '[locale]') : APP;
        if (!fs.existsSync(path.join(base, prototype.href, 'page.tsx'))) {
          errors.push(`${at}: no page at ${rel(path.join(base, prototype.href, 'page.tsx'))}`);
        }
      }
    }
  }
  requireUnique(prototypeIds, 'portfolio: prototype id');

  const published = projects.filter((project) => project.state === 'published');
  const illustrative = projects
    .flatMap((project) => project.metrics || [])
    .filter((metric) => metric.source === 'illustrative').length;
  const total = projects.flatMap((project) => project.metrics || []).length;
  const summary = coverage(published, (project) => project.translated || [], locales);
  console.log(
    `[validate-content] portfolio: ${published.length} published case studies (${summary}); ` +
      `${total} figures, ${illustrative} illustrative`
  );

  return projects.map((project) => project.slug);
}

/* ── Case studies ────────────────────────────────────────────────────────── */

/** Every string in a value, at any depth. */
function stringsIn(value) {
  if (typeof value === 'string') return [value];
  if (value && typeof value === 'object') return Object.values(value).flatMap(stringsIn);
  return [];
}

/** Rules that depend on the kind of block. Its shape is checked by TypeScript. */
function checkBlock(block, at, { prototypeIds, demoIds, routes }) {
  const needsSource = (source, what) => {
    if (!METRIC_SOURCES.includes(source)) {
      errors.push(`${at}: ${what} needs a source (${METRIC_SOURCES.join(', ')})`);
    }
  };

  for (const text of stringsIn(block)) {
    if (!text.trim()) errors.push(`${at}: a ${block.type} block has an empty text`);
    if (/\bTODO\b|[Ll]orem ipsum/.test(text)) errors.push(`${at}: placeholder text "${text.slice(0, 40)}"`);
  }
  if (Array.isArray(block.items) && block.items.length === 0) {
    errors.push(`${at}: a ${block.type} block has no items`);
  }

  switch (block.type) {
    case 'metrics':
      for (const metric of block.items) needsSource(metric.source, `figure "${metric.label}"`);
      break;
    case 'shares':
      needsSource(block.source, `the shares "${block.label}"`);
      for (const item of block.items) {
        if (!(item.value > 0)) errors.push(`${at}: share "${item.label}" must be more than 0`);
      }
      break;
    case 'personas':
      for (const persona of block.items) {
        requirePublicFile(persona.photo, `${at}: persona ${persona.name}`);
        // A list without a heading would not be shown at all.
        for (const list of ['needs', 'goals', 'painPoints']) {
          if (persona[list] && persona[list].length && !block.labels[list]) {
            errors.push(`${at}: persona ${persona.name} has "${list}" but labels.${list} is missing`);
          }
        }
      }
      break;
    case 'matrix':
      for (const row of block.rows) {
        if (row.cells.length !== block.columns.length - 1) {
          errors.push(
            `${at}: row "${row.header}" of "${block.caption}" has ${row.cells.length} cells for ${block.columns.length - 1} columns`
          );
        }
      }
      break;
    case 'gallery':
      for (const item of block.items) {
        requirePublicFile(item.src, `${at}: gallery image`);
        if (!isText(item.alt)) errors.push(`${at}: gallery image "${item.src}" needs alt text`);
      }
      break;
    case 'links':
      for (const item of block.items) {
        if (item.external) {
          if (!/^https:\/\//.test(item.href)) errors.push(`${at}: external link "${item.href}" must start with https://`);
        } else if (!routes(item.href)) {
          errors.push(`${at}: link "${item.href}" has no page`);
        }
      }
      break;
    case 'stage':
      for (const id of [...Object.keys(block.labels), ...Object.keys(block.notes), ...Object.keys(block.badges)]) {
        if (!prototypeIds.includes(id)) {
          errors.push(`${at}: stage refers to prototype "${id}", which the project does not have`);
        }
      }
      break;
    case 'demo':
      if (!demoIds.includes(block.id)) errors.push(`${at}: unknown demo "${block.id}"`);
      break;
    default:
  }
}

function checkStudies(locales) {
  const collection = load('portfolio/studies.ts');
  const portfolio = load('portfolio/index.ts');
  const schema = load('schema.ts');
  if (!collection || !portfolio || !schema) return;

  /** True when an internal link leads to a page. */
  const routes = (href) => {
    const segments = href.split(/[?#]/)[0].split('/').filter(Boolean);
    const inLocale = locales.includes(segments[0]);
    const base = inLocale ? path.join(APP, '[locale]', ...segments.slice(1)) : path.join(APP, ...segments);
    return fs.existsSync(path.join(base, 'page.tsx'));
  };

  const entries = Object.entries(collection.caseStudies);
  const shownDemos = [];
  for (const [slug, languages] of entries) {
    const where = `study/${slug}`;
    const project = portfolio.projects.find((candidate) => candidate.slug === slug);
    if (!project) {
      errors.push(`${where}: no project "${slug}" in src/content/portfolio`);
      continue;
    }

    const written = Object.keys(languages).sort();
    const listed = [...(project.translated || [])].sort();
    if (written.join() !== listed.join()) {
      errors.push(
        `${where}: written in [${written.join(', ')}] but the project lists translated [${listed.join(', ')}]`
      );
    }

    const context = {
      prototypeIds: (project.prototypes || []).map((prototype) => prototype.id),
      demoIds: [...schema.DEMO_IDS],
      routes,
    };
    const english = languages.en;
    // A translation has the same chapters, made of the same blocks.
    const outline = (study) =>
      study.chapters.map((chapter) => `${chapter.key}(${chapter.blocks.map((block) => block.type).join(' ')})`);
    const englishOutline = english ? outline(english) : [];

    for (const [locale, study] of Object.entries(languages)) {
      const at = `${where}/${locale}`;
      requireText(study, ['title', 'subtitle'], at);
      if (study.chapters.length === 0) errors.push(`${at}: has no chapters`);
      if (study.appIcon !== undefined) requirePublicFile(study.appIcon, `${at}: appIcon`);
      requireUnique(study.chapters.map((chapter) => chapter.key), `${at}: chapter key`);
      for (const text of stringsIn(study)) {
        // Outside code, `==` opens and closes a marked phrase.
        const signs = text.replace(/`[^`]*`/g, '').match(/(?<!=)==(?!=)/g);
        if (signs && signs.length % 2) errors.push(`${at}: "==" without its pair in "${text.slice(0, 60)}"`);
      }

      const own = outline(study);
      if (own.map((c) => c.split('(')[0]).join() !== englishOutline.map((c) => c.split('(')[0]).join()) {
        errors.push(`${at}: chapters differ from English: [${own.join(', ')}] and [${englishOutline.join(', ')}]`);
      } else {
        own.forEach((chapter, index) => {
          if (chapter !== englishOutline[index]) {
            errors.push(`${at}: blocks differ from English: ${chapter} and ${englishOutline[index]}`);
          }
        });
      }

      for (const chapter of study.chapters) {
        requireText(chapter, ['key', 'title'], `${at}: chapter`);
        for (const block of chapter.blocks) {
          checkBlock(block, `${at}#${chapter.key}`, context);
          if (block.type === 'demo' && locale === 'en') shownDemos.push(block.id);
        }
      }
    }
  }

  requireUnique(shownDemos, 'case studies: demo');
  for (const id of schema.DEMO_IDS) {
    if (!shownDemos.includes(id)) errors.push(`case studies: demo "${id}" is not shown in any study`);
  }

  for (const project of portfolio.projects) {
    if (!collection.caseStudies[project.slug]) {
      errors.push(`portfolio/${project.slug}: has no study in src/content/portfolio/studies.ts`);
    }
  }
  console.log(
    `[validate-content] case studies as content: ${entries.length} of ${portfolio.projects.length}, ${shownDemos.length} demos`
  );
}

/* ── Audio ───────────────────────────────────────────────────────────────── */

function checkAudio() {
  const collection = load('audio/index.ts');
  if (!collection) return [];
  const items = collection.audioLibrary;

  requireUnique(items.map((item) => item.slug), 'audio: slug');

  for (const file of fs.readdirSync(path.join(CONTENT, 'audio'))) {
    const slug = file.replace(/\.ts$/, '');
    if (file === 'index.ts' || !file.endsWith('.ts')) continue;
    if (!items.some((item) => item.slug === slug)) {
      errors.push(`audio/${file}: not registered in src/content/audio/index.ts, or its slug is not "${slug}"`);
    }
  }

  for (const item of items) {
    const where = `audio/${item.slug}`;
    requireText(item, ['id', 'slug', 'title', 'description', 'category', 'author', 'language'], where);
    if (item.id !== item.slug) errors.push(`${where}: id "${item.id}" must equal the slug`);
    if (!isRealDate(item.publishedDate)) {
      errors.push(`${where}: publishedDate "${item.publishedDate}" is not a real YYYY-MM-DD date`);
    }
    requirePublicFile(item.filePath, `${where}: filePath`);
    requirePublicFile(item.coverImage, `${where}: coverImage`);
    if (item.socialImage) requirePublicFile(item.socialImage, `${where}: socialImage`);
    for (const version of item.versions || []) {
      requirePublicFile(version.filePath, `${where}: ${version.language} version`);
    }
  }

  // Format and total size of every recording the content refers to.
  const recordings = new Set();
  for (const item of items) {
    recordings.add(item.filePath);
    for (const version of item.versions || []) recordings.add(version.filePath);
  }
  let bytes = 0;
  for (const file of recordings) {
    if (!isText(file)) continue;
    if (!file.toLowerCase().endsWith(AUDIO_EXTENSION)) {
      errors.push(`audio: "${file}" is not ${AUDIO_EXTENSION}; transcode it before adding it (src/content/README.md)`);
    }
    const full = path.join(PUBLIC, file);
    if (fs.existsSync(full)) bytes += fs.statSync(full).size;
  }
  const megabytes = bytes / (1024 * 1024);
  if (megabytes > AUDIO_BUDGET_MB) {
    errors.push(`audio: recordings total ${megabytes.toFixed(1)} MB, over the ${AUDIO_BUDGET_MB} MB budget`);
  }

  console.log(
    `[validate-content] audio: ${items.length} items, ${recordings.size} recordings, ${megabytes.toFixed(1)} MB`
  );
  return items.map((item) => item.slug);
}

/* ── Prompts ─────────────────────────────────────────────────────────────── */

function checkPrompts() {
  const collection = load('prompts/index.ts');
  if (!collection) return;
  const prompts = collection.prompts;

  requireUnique(prompts.map((prompt) => prompt.id), 'prompts: id');

  for (const file of fs.readdirSync(path.join(CONTENT, 'prompts'))) {
    const id = file.replace(/\.ts$/, '');
    if (file === 'index.ts' || !file.endsWith('.ts')) continue;
    if (!prompts.some((prompt) => prompt.id === id)) {
      errors.push(`prompts/${file}: not registered in src/content/prompts/index.ts, or its id is not "${id}"`);
    }
  }

  for (const prompt of prompts) {
    const where = `prompts/${prompt.id}`;
    requireText(prompt, ['id', 'category', 'title', 'summary', 'modelFit', 'expectedArtifact', 'template'], where);
    if (!collection.PROMPT_CATEGORIES.includes(prompt.category)) {
      errors.push(`${where}: unknown category "${prompt.category}"`);
    }

    const declared = (prompt.variables || []).map((variable) => variable.key);
    const used = [...String(prompt.template || '').matchAll(/\{\{(\w+)\}\}/g)].map((match) => match[1]);
    requireUnique(declared, `${where}: variable`);
    for (const key of new Set(used)) {
      if (!declared.includes(key)) errors.push(`${where}: template uses {{${key}}} but it is not declared`);
    }
    for (const key of declared) {
      if (!used.includes(key)) errors.push(`${where}: variable "${key}" is declared but never used`);
    }
  }

  console.log(`[validate-content] prompts: ${prompts.length} blueprints`);
}

/* ── Run ─────────────────────────────────────────────────────────────────── */

function main() {
  const locales = readLocales();
  const audioSlugs = checkAudio();
  const projectSlugs = checkPortfolio(locales);
  checkStudies(locales);
  checkBlog(locales, audioSlugs, projectSlugs);
  checkPrompts();

  for (const warning of warnings) console.warn(`⚠  ${warning}`);

  if (errors.length > 0) {
    console.error(`\n✖ Content validation failed with ${errors.length} error(s):\n`);
    for (const error of errors) console.error(`   ${error}`);
    console.error('');
    process.exit(1);
  }

  console.log('[validate-content] Content is complete and consistent.');
}

main();
