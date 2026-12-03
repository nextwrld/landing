import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { pageFileToPath, buildSitemap } from '../src/seo/sitemap.ts';

describe('sitemap', () => {
  it('maps page files to trailing-slash public paths', () => {
    assert.equal(pageFileToPath('./index.astro'), '/');
    assert.equal(pageFileToPath('./casos/index.astro'), '/casos/');
    assert.equal(pageFileToPath('./insights/ia-dentro-de-un-proceso.astro'), '/insights/ia-dentro-de-un-proceso/');
    assert.equal(pageFileToPath('./en/about/index.astro'), '/en/about/');
  });

  it('skips dynamic, private and error pages', () => {
    assert.equal(pageFileToPath('./blog/[slug].astro'), null);
    assert.equal(pageFileToPath('./_draft.astro'), null);
    assert.equal(pageFileToPath('./404.astro'), null);
  });

  it('renders absolute loc and lastmod', () => {
    const xml = buildSitemap('https://nextwrld.com', [{ path: '/casos/', lastmod: '2026-12-03T00:00:00Z' }]);
    assert.ok(xml.includes('<loc>https://nextwrld.com/casos/</loc><lastmod>2026-12-03T00:00:00Z</lastmod>'));
  });
});
