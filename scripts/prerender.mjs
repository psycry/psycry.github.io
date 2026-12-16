// Static prerender and dist audit. Runs after the client build (stylesheet, fonts, public/) and
// the SSR build of src/entry-server.tsx into .ssr/: writes each rendered page into dist/, removes
// .ssr/, then fails the build on anything that must never ship.
import { readFile, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { extname, join, relative, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');
const ssrDir = join(root, '.ssr');

// Cloudflare Pages limits: 25 MiB per file, 20,000 files per deployment.
const MAX_FILE_BYTES = 25 * 1024 * 1024;
const MAX_FILES = 20_000;
const TEXT_EXTENSIONS = new Set(['.html', '.css', '.svg', '.txt', '.xml', '.json', '']);
const PLACEHOLDER = /lorem|ipsum|placeholder|coming soon|\b(?:TODO|TBD|FIXME)\b|example\.(?:com|org|net)/i;
const SECRET_PATTERNS = [
  /\b[rs]k_(?:live|test)_[0-9A-Za-z]{10,}/, // Stripe secret / restricted keys
  /\bwhsec_[0-9A-Za-z]{10,}/, // Stripe webhook signing secrets
  /\bAKIA[0-9A-Z]{16}\b/, // AWS access key ids
  /\bAIza[0-9A-Za-z_-]{35}\b/, // Google API keys
  /\bgh[opsur]_[0-9A-Za-z]{36,}\b/, // GitHub tokens
  /\bgithub_pat_\w{20,}/,
  /\bxox[abprs]-[0-9A-Za-z-]{10,}/, // Slack tokens
  /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
  /\beyJ[\w-]{10,}\.eyJ[\w-]{10,}\.[\w-]+/, // JWTs
];
const CSS_URL = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^)'"\s]+))\s*\)/g;

const fail = (message) => {
  throw new Error(`prerender: ${message}`);
};

// 1. Hashed asset URLs from the client build.
const shell = await readFile(join(dist, 'index.html'), 'utf8');
const stylesheet = /<link\b[^>]*\brel="stylesheet"[^>]*\bhref="(\/assets\/[^"]+\.css)"/.exec(shell)?.[1];
if (!stylesheet) fail('client build emitted no stylesheet link');
const headingFonts = (await readdir(join(dist, 'assets'))).filter((name) =>
  /^space-grotesk-latin-wght-normal-[\w-]+\.woff2$/.test(name),
);
if (headingFonts.length !== 1) fail(`expected one latin heading font in dist/assets, found ${headingFonts.length}`);

// 2. Render every page over the client shell.
const { render, content } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href);
const pages = render({ stylesheet, headingFont: `/assets/${headingFonts[0]}` });
for (const page of pages) await writeFile(join(dist, page.file), page.html);
await rm(ssrDir, { recursive: true, force: true });

// 3. Audit exactly what will be uploaded.
const files = new Map(); // dist-relative posix path -> { bytes, text }
for (const entry of await readdir(dist, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile()) continue;
  const full = join(entry.parentPath, entry.name);
  const text = TEXT_EXTENSIONS.has(extname(entry.name)) ? await readFile(full, 'utf8') : null;
  files.set(relative(dist, full).split(sep).join('/'), { bytes: (await stat(full)).size, text });
}

const problems = [];
if (files.size > MAX_FILES) problems.push(`${files.size} files exceeds the Pages limit of ${MAX_FILES}`);
for (const [path, { bytes, text }] of files) {
  if (bytes > MAX_FILE_BYTES) problems.push(`${path}: ${bytes} bytes exceeds the 25 MiB Pages limit`);
  if (/\.(?:[cm]?js|map)$/.test(path)) problems.push(`${path}: JavaScript must not ship`);
  if (text === null) continue;
  const placeholder = PLACEHOLDER.exec(text);
  if (placeholder) problems.push(`${path}: placeholder text "${placeholder[0]}"`);
  for (const pattern of SECRET_PATTERNS) if (pattern.test(text)) problems.push(`${path}: matches secret pattern ${pattern}`);
}

// Every internal reference must resolve to a shipped file, and every fragment to an element id.
const refs = [];
for (const page of pages) {
  for (const [, attr, value] of page.html.matchAll(/\b(href|src|poster|content)="([^"]*)"/g)) {
    if (attr === 'content' && !/^(?:https?:)?\//.test(value)) continue;
    refs.push([page.file, value.replaceAll('&amp;', '&')]);
  }
  for (const [, attrs] of page.html.matchAll(/<script\b([^>]*)>/g)) {
    if (!/\btype="application\/ld\+json"/.test(attrs)) problems.push(`${page.file}: executable <script> tag`);
  }
}
for (const [path, { text }] of files) {
  if (text === null) continue;
  if (path.endsWith('.css')) for (const m of text.matchAll(CSS_URL)) refs.push([path, m[1] ?? m[2] ?? m[3]]);
  if (/\.(?:txt|xml)$/.test(path)) for (const [url] of text.matchAll(/https:\/\/[^\s<"]+/g)) refs.push([path, url]);
}

const idsByPage = new Map(pages.map((page) => [page.file, new Set([...page.html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]))]));
const external = new Set();
let internal = 0;
for (const [from, raw] of refs) {
  if (raw.startsWith('data:')) continue;
  let ref = raw;
  if (ref.startsWith(`${content.origin}/`)) ref = ref.slice(content.origin.length);
  else if (/^[a-z][a-z0-9+.-]*:/i.test(ref)) {
    if (ref.startsWith('https://') || /^mailto:[^\s@]+@[^\s@]+$/.test(ref)) external.add(ref);
    else problems.push(`${from}: non-https URL "${raw}"`);
    continue;
  }
  const hash = ref.indexOf('#');
  const pathPart = hash === -1 ? ref : ref.slice(0, hash);
  const fragment = hash === -1 ? '' : ref.slice(hash + 1);
  if (pathPart !== '' && !pathPart.startsWith('/')) {
    problems.push(`${from}: relative reference "${raw}"`);
    continue;
  }
  const target = pathPart === '' ? from : pathPart === '/' ? 'index.html' : decodeURIComponent(pathPart.slice(1));
  if (!files.has(target)) problems.push(`${from}: "${raw}" does not resolve`);
  else if (fragment && !idsByPage.get(target)?.has(fragment)) problems.push(`${from}: "${raw}" has no #${fragment} target`);
  else internal += 1;
}

if (problems.length > 0) fail(`dist audit failed:\n- ${problems.join('\n- ')}`);
const kib = [...files.values()].reduce((sum, file) => sum + file.bytes, 0) / 1024;
console.log(
  [
    `prerender: wrote ${pages.map((page) => page.file).join(', ')}`,
    `audit: ${files.size} files, ${kib.toFixed(1)} KiB, 0 JavaScript, 0 placeholder strings, 0 secret patterns`,
    `links: ${internal} internal references resolve; external: ${[...external].sort().join(' ')}`,
  ].join('\n'),
);
