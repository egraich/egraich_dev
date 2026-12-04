import fs from 'node:fs/promises';
import path from 'node:path';

const projectsDir = path.resolve('src/data/projects');
const outReposFile = path.resolve('src/data/repos.generated.json');

const entries = (await fs.readdir(projectsDir))
  .filter((name) => name.endsWith('.json'))
  .sort();

const seenIds = new Set();
const seenSlugs = new Set();
const repos = [];

for (const file of entries) {
  const full = path.join(projectsDir, file);
  const data = JSON.parse(await fs.readFile(full, 'utf-8'));

  for (const key of ['id', 'slug', 'order', 'date', 'category', 'tags', 'icon', 'links', 'en', 'ru']) {
    if (data[key] === undefined) {
      throw new Error(`${file}: missing required field "${key}"`);
    }
  }
  if (typeof data.featured !== 'boolean') {
    throw new Error(`${file}: "featured" must be boolean`);
  }
  if (!/^[a-z0-9-]+$/.test(data.slug)) {
    throw new Error(`${file}: invalid slug "${data.slug}"`);
  }
  if (seenIds.has(data.id) || seenSlugs.has(data.slug)) {
    throw new Error(`${file}: duplicate id or slug`);
  }
  seenIds.add(data.id);
  seenSlugs.add(data.slug);

  if (!data.links?.github) {
    throw new Error(`${file}: links.github is required`);
  }
  for (const lang of ['en', 'ru']) {
    if (!data[lang]?.title || !data[lang]?.summary || (data[lang].details !== undefined && !Array.isArray(data[lang].details))) {
      throw new Error(`${file}: incomplete "${lang}" block`);
    }
  }
  if (data.repo) repos.push(data.repo);
}

await fs.writeFile(outReposFile, JSON.stringify(repos, null, 2) + '\n', 'utf-8');
console.log(`Synced ${entries.length} project(s) -> src/data/repos.generated.json`);
