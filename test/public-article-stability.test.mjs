import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

test('PublicNewsDetail calls articleBlocks useMemo before early return', async () => {
  const source = await readFile('src/pages/PublicNewsDetail.jsx', 'utf8');
  const memoIdx = source.indexOf('const articleBlocks = useMemo');
  const loadingGuardIdx = source.indexOf('if (!article && isLoading)');
  const notFoundGuardIdx = source.indexOf('if (!article) {');
  assert.ok(memoIdx !== -1, 'Expected articleBlocks useMemo');
  assert.ok(loadingGuardIdx !== -1, 'Expected !article && isLoading guard');
  assert.ok(notFoundGuardIdx !== -1, 'Expected !article early return guard');
  assert.ok(memoIdx < loadingGuardIdx, 'articleBlocks useMemo must run before loading return');
  assert.ok(memoIdx < notFoundGuardIdx, 'articleBlocks useMemo must run before not-found return');
});

test('Service Worker bumps cache past v1 and skips cross-origin and API requests', async () => {
  const sw = await readFile('public/sw.js', 'utf8');
  assert.doesNotMatch(sw, /alikhlas-cgv-v1/);
  assert.match(sw, /url\.origin !== self\.location\.origin/);
  assert.match(sw, /url\.pathname\.startsWith\('\/api\/'\)/);
});

test('App wraps routes in AppErrorBoundary and main handles vite:preloadError', async () => {
  const [app, main] = await Promise.all([
    readFile('src/App.jsx', 'utf8'),
    readFile('src/main.jsx', 'utf8'),
  ]);
  assert.match(app, /<AppErrorBoundary>/);
  assert.match(main, /vite:preloadError/);
});
