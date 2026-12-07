#!/usr/bin/env node
/**
 * Runs `npm run build` in a separate cloned workspace to avoid
 * .next / watcher conflicts with a running dev server.
 *
 * The clone is brought to the current commit and then made to match the
 * working tree file by file: changed and new files are copied, removed files
 * are removed. Copying, rather than applying a patch, is what makes binary
 * changes (audio, images) carry over. If the working tree cannot be mirrored
 * the build stops; it never falls back to building an older state.
 */
const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const ROOT = path.resolve(__dirname, '..');
const BUILD_DIR = path.resolve(ROOT, '..', 'build-runner');

function run(cmd, cwd) {
  console.log(`\n▶  ${cmd}\n`);
  execSync(cmd, { cwd, stdio: 'inherit' });
}

/** Paths from a NUL-separated git listing. */
function list(cmd) {
  return execSync(cmd, { cwd: ROOT, maxBuffer: 64 * 1024 * 1024 })
    .toString()
    .split('\0')
    .filter(Boolean);
}

/** Make the clone's files match the working tree. */
function mirrorWorkingTree() {
  const removed = list('git diff --name-only --diff-filter=D -z HEAD');
  const changed = list('git diff --name-only --diff-filter=ACMRT -z HEAD');
  const untracked = list('git ls-files --others --exclude-standard -z');

  for (const file of removed) {
    fs.rmSync(path.join(BUILD_DIR, file), { force: true });
  }
  for (const file of [...changed, ...untracked]) {
    const dest = path.join(BUILD_DIR, file);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(path.join(ROOT, file), dest);
  }

  console.log(
    `Mirrored the working tree: ${changed.length} changed, ${untracked.length} new, ${removed.length} removed.`
  );
}

// 1. Clone, or bring the existing clone to the current commit
if (!fs.existsSync(BUILD_DIR)) {
  console.log(`Cloning into ${BUILD_DIR} …`);
  run(`git clone . "${BUILD_DIR}"`, ROOT);
} else {
  console.log(`Updating existing clone at ${BUILD_DIR} …`);
  run('git fetch origin', BUILD_DIR);
  // Reset to match current branch
  const branch = execSync('git rev-parse --abbrev-ref HEAD', { cwd: ROOT })
    .toString()
    .trim();
  run(`git checkout ${branch}`, BUILD_DIR);
  run(`git reset --hard HEAD`, BUILD_DIR);
  run('git clean -fd', BUILD_DIR);
  // Pull latest committed changes
  run('git pull --ff-only', BUILD_DIR);
}

// 2. Carry over everything that is not committed yet
try {
  mirrorWorkingTree();
} catch (error) {
  console.error(`\n✖ Could not mirror the working tree into the build clone: ${error.message}\n`);
  process.exit(1);
}

// 3. Install dependencies
run('npm install', BUILD_DIR);

// 4. Build
run('npm run build', BUILD_DIR);

console.log('\n✅  Isolated build finished successfully.\n');
