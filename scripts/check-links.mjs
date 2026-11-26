import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const MDX_DIR = path.join(ROOT, 'content', 'docs');
const PUBLIC_APIS_PATH = path.join(ROOT, 'lib', 'public-apis.ts');

async function walkMdx(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walkMdx(full)));
    } else if (entry.name.endsWith('.mdx')) {
      files.push(full);
    }
  }
  return files;
}

async function collectUrls() {
  const found = new Map();

  for (const file of await walkMdx(MDX_DIR)) {
    const text = await fs.readFile(file, 'utf8');
    const rel = path.relative(ROOT, file);
    for (const match of text.matchAll(/url=["'](https?:\/\/[^"']+)["']/g)) {
      const url = match[1];
      if (!found.has(url)) found.set(url, rel);
    }
  }

  const apisText = await fs.readFile(PUBLIC_APIS_PATH, 'utf8');
  for (const match of apisText.matchAll(/url:\s*["'](https?:\/\/[^"']+)["']/g)) {
    const url = match[1];
    if (!found.has(url)) found.set(url, 'lib/public-apis.ts');
  }

  return Array.from(found.entries());
}

async function checkUrl(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 9000);
  try {
    let res = await fetch(url, {
      method: 'HEAD',
      redirect: 'follow',
      signal: controller.signal,
      headers: { 'user-agent': 'Rdev-Link-Checker/1.0' },
    });
    if (res.status === 405 || res.status === 403 || res.status >= 500) {
      res = await fetch(url, {
        method: 'GET',
        redirect: 'follow',
        signal: controller.signal,
        headers: { 'user-agent': 'Rdev-Link-Checker/1.0' },
      });
    }
    return { ok: res.status < 400 || res.status === 403 || res.status === 429, status: res.status };
  } catch (err) {
    return { ok: false, status: err?.name === 'AbortError' ? 'TIMEOUT' : 'ERROR' };
  } finally {
    clearTimeout(timer);
  }
}

const targets = await collectUrls();
const concurrency = 12;
const failures = [];
let cursor = 0;

async function worker() {
  while (cursor < targets.length) {
    const idx = cursor++;
    const [url, sourceFile] = targets[idx];
    const result = await checkUrl(url);
    if (!result.ok) {
      failures.push({ url, sourceFile, status: result.status });
    }
  }
}

await Promise.all(Array.from({ length: concurrency }, worker));
console.log(`Checked ${targets.length} unique URLs. Failures: ${failures.length}.`);
if (failures.length > 0) {
  console.table(failures);
  process.exit(1);
}
