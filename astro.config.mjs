import { defineConfig } from 'astro/config';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

function generateRedirectsIntegration() {
  return {
    name: 'generate-cloudflare-redirects',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const rootDir = fileURLToPath(new URL('.', import.meta.url));
        const raw = await fs.readFile(path.join(rootDir, 'src/data/links.json'), 'utf-8');
        const links = JSON.parse(raw);
        const lines = [];
        for (const item of links) {
          lines.push(`/${item.slug} ${item.target} ${item.status}`);
          for (const alias of item.aliases || []) {
            lines.push(`/${alias} ${item.target} ${item.status}`);
          }
        }
        const outFile = path.join(fileURLToPath(dir), '_redirects');
        await fs.writeFile(outFile, lines.join('\n') + '\n', 'utf-8');
      }
    }
  };
}

export default defineConfig({
  site: 'https://egraich.dev',
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory'
  },
  integrations: [generateRedirectsIntegration()]
});
