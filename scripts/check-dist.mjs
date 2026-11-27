import fs from 'node:fs/promises';
import path from 'node:path';

const distDir = path.resolve('dist');
const requiredFiles = [
  'index.html',
  'ru/index.html',
  'certs/index.html',
  'ru/certs/index.html',
  'links/index.html',
  'ru/links/index.html',
  '404.html',
  '_redirects',
  '_headers',
  'sitemap.xml',
  'robots.txt',
  'manifest.webmanifest',
  'llms.txt',
  'llms-full.txt',
  'index.md',
  'ru/index.md',
  'certs.md',
  'links.md',
  'projects/wifi-cafe.md',
  'projects/voicebot.md',
  'projects/pythonlife.md',
  'favicon-32.png',
  'favicon-192.png',
  'preview.jpg',
  'WiFi-cafe_Research_Paper_by_Heorhi_Babchuk.pdf',
  'stardance-certificate-Y9M4N8.pdf'
];

for (const rel of requiredFiles) {
  const full = path.join(distDir, rel);
  await fs.access(full);
}

// Validate _redirects uniqueness
const redirectsRaw = await fs.readFile(path.join(distDir, '_redirects'), 'utf-8');
const seenPaths = new Set();
for (const line of redirectsRaw.split(/\r?\n/)) {
  const trimmed = line.trim();
  if (!trimmed) continue;
  const parts = trimmed.split(/\s+/);
  if (parts.length !== 3) {
    throw new Error(`Invalid redirect line: ${trimmed}`);
  }
  if (seenPaths.has(parts[0])) {
    throw new Error(`Duplicate redirect source: ${parts[0]}`);
  }
  seenPaths.add(parts[0]);
}

// Validate JSON-LD in index.html & ru/index.html & certs
for (const htmlRel of ['index.html', 'ru/index.html', 'certs/index.html', 'ru/certs/index.html']) {
  const html = await fs.readFile(path.join(distDir, htmlRel), 'utf-8');
  const matches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (!matches.length) {
    throw new Error(`Missing JSON-LD in ${htmlRel}`);
  }
  for (const m of matches) {
    JSON.parse(m[1]);
  }
}

// Validate projects/certs/links JSON consistency
const projects = JSON.parse(await fs.readFile('src/data/projects.json', 'utf-8'));
const links = JSON.parse(await fs.readFile('src/data/links.json', 'utf-8'));
const certs = JSON.parse(await fs.readFile('src/data/certs.json', 'utf-8'));
if (!projects.length || !links.length || !certs.length) {
  throw new Error('Data files must not be empty');
}

console.log(`dist check passed: ${requiredFiles.length} outputs, ${seenPaths.size} redirects, JSON-LD valid.`);
