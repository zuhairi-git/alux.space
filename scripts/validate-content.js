#!/usr/bin/env node
/**
 * Guards the content layer (src/content).
 *
 * TypeScript already rejects a content file with a missing or misspelt field.
 * This script checks what types cannot:
 *
 *   Blog       every post directory is registered and its slug matches;
 *              dates are real; each language in `copy` has a Markdown body and
 *              each body is listed in `copy`; cover, audio and related case
 *              studies resolve; at most one post is featured
 *   Portfolio  slugs are unique and have a route; covers exist; every figure
 *              states its source; prototypes point at real routes
 *   Audio      slugs are unique; audio files and covers exist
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
  if (!collection) return;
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
      const body = path.join(directory, `${locale}.md`);
      if (!fs.existsSync(body)) {
        errors.push(`${where}: copy lists "${locale}" but ${rel(body)} does not exist`);
      } else if (fs.readFileSync(body, 'utf8').trim().length === 0) {
        errors.push(`${where}: ${rel(body)} is empty`);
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

function checkPortfolio(locales) {
  const collection = load('portfolio/index.ts');
  if (!collection) return [];
  const projects = collection.projects;
  const routeDir = path.join(APP, '[locale]', 'portfolio');

  requireUnique(projects.map((project) => project.slug), 'portfolio: slug');

  // Every project file is registered.
  for (const file of fs.readdirSync(path.join(CONTENT, 'portfolio'))) {
    const slug = file.replace(/\.ts$/, '');
    if (file === 'index.ts' || !file.endsWith('.ts')) continue;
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

  console.log(`[validate-content] audio: ${items.length} items`);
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
