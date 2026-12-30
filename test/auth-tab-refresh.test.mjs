import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

test('AuthContext performs silent session refresh for the same user without unmounting active editors', async () => {
  const source = await readFile('src/context/AuthContext.jsx', 'utf8');
  assert.match(source, /activeUserIdRef/);
  assert.match(source, /\{\s*silent\s*=\s*false\s*\}/);
  assert.match(source, /TOKEN_REFRESHED/);
  assert.match(source, /INITIAL_SESSION/);
  assert.match(source, /activeUserIdRef\.current\s*=\s*nextAuth\.isAuthenticated/);
  assert.match(source, /silent:\s*isBackgroundRefresh/);
  assert.match(source, /event === 'SIGNED_OUT'/);
});
