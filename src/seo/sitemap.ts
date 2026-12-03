// Maps a page file (relative to src/pages, e.g. "casos/index.astro") to its public path, or null if it is not a public page.
export function pageFileToPath(file: string): string | null {
  const name = file.replace(/^\.\//, '');
  if (name.includes('[') || /(^|\/)_/.test(name) || /^(404|500)\.astro$/.test(name)) return null;
  const path = name.replace(/\.astro$/, '').replace(/(^|\/)index$/, '');
  return path ? `/${path}/` : '/';
}

export function buildSitemap(site: string, entries: { path: string; lastmod: string }[]): string {
  const urls = entries
    .map((e) => `  <url><loc>${new URL(e.path, site).href}</loc><lastmod>${e.lastmod}</lastmod></url>`)
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}
