import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import {
  DEFAULT_QURAN_PREFS,
  QURAN_FONTS,
  QURAN_QARIS,
  buildAyahPath,
  getQuranFont,
  normalizeBookmarks,
  normalizePreferences,
  parseTargetAyah,
  pickQariAudioUrl,
  toArabicDigits,
} from '../src/services/quranPreferences.js';

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8');

test('quranPreferences normalizes fonts, sizes, themes, and qaris safely', () => {
  assert.equal(getQuranFont('unknown').id, 'utsmani');
  assert.equal(getQuranFont('naskh').id, 'naskh');
  assert.equal(QURAN_FONTS.length, 4);
  assert.equal(QURAN_QARIS.length, 5);

  const normalized = normalizePreferences({
    fontId: 'invalid',
    arabicSize: 99,
    theme: 'dark',
    showLatin: false,
    showTranslation: 'yes',
    qariId: '03',
    autoPlayNext: false,
  });
  assert.equal(normalized.fontId, DEFAULT_QURAN_PREFS.fontId);
  assert.equal(normalized.arabicSize, 46);
  assert.equal(normalized.theme, 'dark');
  assert.equal(normalized.showLatin, false);
  assert.equal(normalized.showTranslation, true);
  assert.equal(normalized.qariId, '03');
  assert.equal(normalized.autoPlayNext, false);

  assert.equal(normalizePreferences({ arabicSize: 5 }).arabicSize, 20);
});

test('quranPreferences handles ayah deep-links, bookmarks, arabic digits, and qari audio', () => {
  assert.equal(toArabicDigits(255), '٢٥٥');
  assert.equal(parseTargetAyah('?ayat=255', ''), 255);
  assert.equal(parseTargetAyah('', '#ayat-18'), 18);
  assert.equal(parseTargetAyah('?ayat=abc', '#other'), null);
  assert.equal(buildAyahPath(2, 255), '/quran/2?ayat=255#ayat-255');
  assert.equal(buildAyahPath(18), '/quran/18');

  const bookmarks = normalizeBookmarks([
    { surah: 2, ayah: 255, namaLatin: 'Al-Baqarah' },
    { surah: 2, ayah: 255, namaLatin: 'Al-Baqarah duplicate' },
    { surah: 18, ayah: 10, namaLatin: 'Al-Kahfi', excerpt: 'Doa pemuda kahfi' },
    { surah: 0, ayah: 1, namaLatin: 'Invalid' },
  ]);
  assert.equal(bookmarks.length, 2);
  assert.equal(bookmarks[0].namaLatin, 'Al-Baqarah');
  assert.equal(bookmarks[1].excerpt, 'Doa pemuda kahfi');

  const audioMap = { '01': 'https://cdn/01.mp3', '05': 'https://cdn/05.mp3' };
  assert.equal(pickQariAudioUrl(audioMap, '01'), 'https://cdn/01.mp3');
  assert.equal(pickQariAudioUrl(audioMap, '99'), 'https://cdn/05.mp3');
});

test('index.html, PublicQuran.jsx, and quran.css wire fonts, bookmark scroll, and dark mode', async () => {
  const [html, page, css] = await Promise.all([
    read('index.html'),
    read('src/pages/PublicQuran.jsx'),
    read('src/styles/quran.css'),
  ]);
  assert.match(html, /Scheherazade\+New/);
  assert.match(html, /Lateef/);
  assert.match(page, /buildAyahPath/);
  assert.match(page, /scrollIntoView/);
  assert.match(page, /clipboard/);
  assert.match(page, /quran-settings-panel/);
  assert.match(page, /quran-mini-player/);
  assert.match(page, /toArabicDigits/);
  assert.match(css, /scroll-margin-top:/);
  assert.match(css, /\[data-theme="dark"\]/);
});
