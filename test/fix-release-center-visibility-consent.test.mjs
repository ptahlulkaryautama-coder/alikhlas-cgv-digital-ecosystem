import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8');

test('release center migration restores explicit public-consent behavior without weakening safeguards', async () => {
  const sql = await read('supabase/migrations/202609040031_fix_release_center_visibility_consent.sql');
  assert.match(sql, /create or replace function public\.release_content_to_production/i);
  assert.match(sql, /public\.has_permission\('content:release'\)/);
  assert.match(sql, /content_production_release_enabled/);
  assert.match(sql, /ARTICLE_PUBLIC_MEDIA_REQUIRED/);
  assert.match(sql, /content_article_public_media_path/);
  assert.match(sql, /revoke all on function public\.release_content_to_production\(text, uuid, integer, uuid\) from public, anon/i);
  assert.doesNotMatch(sql, /and\s+visibility\s*=\s*'Publik'/i);
});

test('release center panel renders inline per-card feedback and preserves messages on refresh', async () => {
  const ui = await read('src/components/settings/ContentProductionReleasePanel.jsx');
  assert.match(ui, /production-release__inline-feedback/);
  assert.match(ui, /load\(\{\s*preserveMessage:\s*true\s*\}\)/);
  assert.match(ui, /Akses trial:/);
});

test('Supabase error formatter translates release center error codes', async () => {
  const helper = await read('src/services/supabaseClient.js');
  assert.match(helper, /article_not_release_ready/);
  assert.match(helper, /article_public_media_required/);
  assert.match(helper, /production_release_rate_limited/);
});

test('content editors default new drafts to Publik visibility while keeping Pengurus option', async () => {
  const [article, program, agenda] = await Promise.all([
    read('src/components/newsAdmin/ArticleEditor.jsx'),
    read('src/components/program/ProgramEditor.jsx'),
    read('src/components/agenda/AgendaEditor.jsx'),
  ]);
  for (const source of [article, program, agenda]) {
    assert.match(source, /const EMPTY\s*=\s*\{[^}]*visibility:\s*'Publik'/);
    assert.match(source, /<option>Pengurus<\/option>/);
    assert.match(source, /<option>Publik<\/option>/);
  }
});
