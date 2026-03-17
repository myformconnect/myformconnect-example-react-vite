import fs from 'node:fs/promises';
import path from 'node:path';
import url from 'node:url';

const __dirname = path.dirname(url.fileURLToPath(import.meta.url));
const appDir = path.resolve(__dirname, '..');
const distDir = path.resolve(appDir, 'dist');
const repoRoot = path.resolve(appDir, '..');

async function exists(p) {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

async function rmIfExists(p) {
  if (await exists(p)) {
    await fs.rm(p, { recursive: true, force: true });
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

  // Publish built assets to repo root for GitHub Pages (gh-pages branch serves from root).
  await rmIfExists(path.join(repoRoot, 'assets'));
  await rmIfExists(path.join(repoRoot, 'index.html'));

  await copyDir(distDir, repoRoot);
  console.log('Published app/dist -> repo root');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

