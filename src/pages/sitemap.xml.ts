import type { APIRoute } from 'astro';
import { execFileSync } from 'node:child_process';
import { statSync } from 'node:fs';
import { join } from 'node:path';
import { buildSitemap, pageFileToPath } from '../seo/sitemap';

// Every .astro page is picked up automatically at build time.
const pageFiles = Object.keys(import.meta.glob('./**/*.astro'));

// Last commit date of the page file; falls back to mtime for uncommitted pages or shallow clones.
function lastmod(file: string): string {
  // Builds run from the project root; import.meta.url points at the bundled output, not src/pages.
  const abs = join(process.cwd(), 'src/pages', file);
  try {
    const date = execFileSync('git', ['log', '-1', '--format=%cI', '--', abs], { encoding: 'utf8' }).trim();
    if (date) return date;
  } catch {}
  return statSync(abs).mtime.toISOString();
}

export const GET: APIRoute = ({ site }) => {
  const entries = pageFiles
    .map((file) => ({ file, path: pageFileToPath(file) }))
    .filter((e): e is { file: string; path: string } => e.path !== null)
    .map((e) => ({ path: e.path, lastmod: lastmod(e.file) }))
    .sort((a, b) => a.path.localeCompare(b.path));
  return new Response(buildSitemap(site!.href, entries), { headers: { 'Content-Type': 'application/xml' } });
};
