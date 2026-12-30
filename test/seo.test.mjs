import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import test from 'node:test';
import { resolveRouteSeo } from '../src/services/seo.js';
import { newsArticles } from '../src/data/newsData.js';

test('robots.txt allows public pages, disallows admin routes, and links sitemap', async () => {
  const robots = await readFile('public/robots.txt', 'utf8');
  assert.match(robots, /Allow:\s*\//);
  assert.match(robots, /Disallow:\s*\/app/);
  assert.match(robots, /Disallow:\s*\/login/);
  assert.match(robots, /Sitemap:\s*https:\/\/alikhlascgv\.com\/sitemap\.xml/);
});

test('sitemap.xml contains core public routes and articles while excluding admin routes', async () => {
  const sitemap = await readFile('public/sitemap.xml', 'utf8');
  for (const path of ['/program', '/tpq', '/kabar', '/quran', '/kiblat', '/transparansi', '/kabar/semarak-ramadhan-1448h-masjid-al-ikhlas-cgv']) {
    assert.ok(sitemap.includes(`https://alikhlascgv.com${path}</loc>`), `Missing ${path} in sitemap.xml`);
  }
  assert.doesNotMatch(sitemap, /\/app/);
  assert.doesNotMatch(sitemap, /\/login/);
});

test('index.html exposes canonical URL, OG image, Twitter card, and valid Mosque JSON-LD', async () => {
  const html = await readFile('index.html', 'utf8');
  assert.match(html, /rel="canonical"\s+href="https:\/\/alikhlascgv\.com\/"/);
  assert.match(html, /property="og:image"/);
  assert.match(html, /name="twitter:card"\s+content="summary_large_image"/);
  const match = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(match, 'Missing application/ld+json script');
  const parsed = JSON.parse(match[1]);
  assert.ok(parsed['@graph'].some((item) => item['@type'] === 'Mosque'));
});

test('resolveRouteSeo protects admin routes with noindex and sets article metadata', () => {
  assert.equal(resolveRouteSeo('/app/keuangan').robots, 'noindex, nofollow');
  assert.equal(resolveRouteSeo('/login').robots, 'noindex, nofollow');
  assert.equal(resolveRouteSeo('/kiblat').robots, 'index, follow');
  const articleMeta = resolveRouteSeo('/kabar/semarak-ramadhan-1448h-masjid-al-ikhlas-cgv', newsArticles);
  assert.equal(articleMeta.ogType, 'article');
  assert.match(articleMeta.title, /Ramadhan 1448 H/);
});

test('OG preview image exists in public directory', async () => {
  await access('public/og-masjid-al-ikhlas.jpg');
});
