import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

test('cover_image_url check migration allows promoted public-media URIs strictly', async () => {
  const sql = await readFile(
    'supabase/migrations/202609030030_fix_content_articles_public_media_url_check.sql',
    'utf8',
  );
  assert.match(sql, /drop constraint if exists content_articles_cover_image_url_check/i);
  assert.match(sql, /add constraint content_articles_cover_image_url_check/i);
  assert.match(sql, /char_length\(cover_image_url\)\s*<=\s*500/);
  assert.match(sql, /\^https:\/\//);
  assert.match(
    sql,
    /\^supabase-storage:\/\/content-article-public-media\/articles\/\[0-9a-f-\]\{36\}\/cover\\\.\(jpg\|jpeg\|png\|webp\)\$/,
  );
  assert.doesNotMatch(sql, /http:\/\//i);
  assert.doesNotMatch(sql, /javascript:/i);
});
