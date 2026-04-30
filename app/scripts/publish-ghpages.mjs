import fs from 'node:fs/promises';
import path from 'node:path';
import url from 'node:url';

const __dirname = path.dirname(url.fileURLToPath(import.meta.url));
const appDir = path.resolve(__dirname, '..');
const distDir = path.resolve(appDir, 'dist');
const repoRoot = path.resolve(appDir, '..');

// Files at repo root that should NEVER be removed when publishing.
const PRESERVE = new Set([
  '.git',
  '.gitignore',
  '.nvmrc',
  'app',
  'README.md',
  'CNAME',
  'template-preview.png',
  '.github',
  '.cursor',
  'LICENSE',
]);

async function exists(p) {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

async function clean(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (PRESERVE.has(entry.name)) continue;
    await fs.rm(path.join(dir, entry.name), { recursive: true, force: true });
  }
}

async function copyDir(src, dest) {
  await fs.mkdir(dest, { recursive: true });
  const entries = await fs.readdir(src, { withFileTypes: true });
  for (const entry of entries) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      await copyDir(s, d);
    } else {
      await fs.copyFile(s, d);
    }
  }
}

async function main() {
  if (!(await exists(distDir))) {
    throw new Error('dist/ not found. Run `npm run build` first.');
  }

  await clean(repoRoot);
  await copyDir(distDir, repoRoot);

  // GitHub Pages serves the gh-pages branch. A .nojekyll file disables Jekyll
  // so files/folders starting with `_` are served correctly.
  await fs.writeFile(path.join(repoRoot, '.nojekyll'), '');

  console.log('Published app/dist -> repo root');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
