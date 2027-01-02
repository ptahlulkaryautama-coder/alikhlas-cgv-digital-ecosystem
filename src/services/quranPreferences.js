export const QURAN_PREFS_KEY = 'alikhlas_quran_prefs_v1';

export const QURAN_FONTS = Object.freeze([
  Object.freeze({
    id: 'utsmani',
    label: 'Utsmani Madinah',
    desc: 'Rasm Utsmani bersih & harakat lega',
    family: "'Scheherazade New', 'Amiri Quran', serif",
    lineHeight: 2.25,
  }),
  Object.freeze({
    id: 'amiri',
    label: 'Mushaf Klasik',
    desc: 'Kaligrafi Naskh tradisional',
    family: "'Amiri Quran', 'Scheherazade New', serif",
    lineHeight: 2.2,
  }),
  Object.freeze({
    id: 'naskh',
    label: 'Naskh Modern',
    desc: 'Sangat tajam di layar HP kecil',
    family: "'Noto Naskh Arabic', 'Scheherazade New', sans-serif",
    lineHeight: 2.05,
  }),
  Object.freeze({
    id: 'nusantara',
    label: 'Nusantara / IndoPak',
    desc: 'Gaya cetak mushaf Nusantara',
    family: "'Lateef', 'Scheherazade New', serif",
    lineHeight: 2.15,
  }),
]);

export const QURAN_THEMES = Object.freeze([
  Object.freeze({ id: 'cream', label: 'Krem Mushaf' }),
  Object.freeze({ id: 'light', label: 'Putih Bersih' }),
  Object.freeze({ id: 'dark', label: 'Mode Malam' }),
]);

export const QURAN_QARIS = Object.freeze([
  Object.freeze({ id: '05', label: 'Misyari Rasyid Al-Afasy' }),
  Object.freeze({ id: '03', label: 'Abdurrahman As-Sudais' }),
  Object.freeze({ id: '01', label: 'Abdullah Al-Juhany' }),
  Object.freeze({ id: '02', label: 'Abdul Muhsin Al-Qasim' }),
  Object.freeze({ id: '04', label: 'Ibrahim Al-Dossari' }),
]);

export const QUICK_SURAH_SHORTCUTS = Object.freeze([
  Object.freeze({ label: 'Al-Kahfi', surah: 18 }),
  Object.freeze({ label: 'Yasin', surah: 36 }),
  Object.freeze({ label: 'Al-Mulk', surah: 67 }),
  Object.freeze({ label: 'Ar-Rahman', surah: 55 }),
  Object.freeze({ label: "Al-Waqi'ah", surah: 56 }),
  Object.freeze({ label: 'Ayat Kursi', surah: 2, ayah: 255 }),
]);

export const DEFAULT_QURAN_PREFS = Object.freeze({
  fontId: 'utsmani',
  arabicSize: 30,
  theme: 'cream',
  showLatin: true,
  showTranslation: true,
  qariId: '05',
  autoPlayNext: true,
});

const FONT_IDS = new Set(QURAN_FONTS.map((f) => f.id));
const THEME_IDS = new Set(QURAN_THEMES.map((t) => t.id));
const QARI_IDS = new Set(QURAN_QARIS.map((q) => q.id));
const ARABIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

export function getQuranFont(fontId) {
  return QURAN_FONTS.find((font) => font.id === fontId) ?? QURAN_FONTS[0];
}

export function normalizePreferences(raw) {
  const source = raw && typeof raw === 'object' ? raw : {};
  const sizeNum = Number(source.arabicSize);
  const clampedSize = Number.isFinite(sizeNum)
    ? Math.min(46, Math.max(20, Math.round(sizeNum)))
    : DEFAULT_QURAN_PREFS.arabicSize;

  return {
    fontId: FONT_IDS.has(source.fontId) ? source.fontId : DEFAULT_QURAN_PREFS.fontId,
    arabicSize: clampedSize,
    theme: THEME_IDS.has(source.theme) ? source.theme : DEFAULT_QURAN_PREFS.theme,
    showLatin: typeof source.showLatin === 'boolean' ? source.showLatin : DEFAULT_QURAN_PREFS.showLatin,
    showTranslation: typeof source.showTranslation === 'boolean' ? source.showTranslation : DEFAULT_QURAN_PREFS.showTranslation,
    qariId: QARI_IDS.has(source.qariId) ? source.qariId : DEFAULT_QURAN_PREFS.qariId,
    autoPlayNext: typeof source.autoPlayNext === 'boolean' ? source.autoPlayNext : DEFAULT_QURAN_PREFS.autoPlayNext,
  };
}

export function toArabicDigits(value) {
  return String(value ?? '').replace(/\d/g, (digit) => ARABIC_DIGITS[Number(digit)] ?? digit);
}

export function parseTargetAyah(search = '', hash = '') {
  try {
    const queryAyah = new URLSearchParams(String(search ?? '')).get('ayat');
    if (queryAyah && /^\d+$/.test(queryAyah.trim())) {
      const parsed = Number.parseInt(queryAyah.trim(), 10);
      if (parsed > 0) return parsed;
    }
  } catch {
    // ignore malformed query strings
  }

  const hashMatch = String(hash ?? '').match(/^#?ayat-(\d+)$/i);
  if (hashMatch) {
    const parsed = Number.parseInt(hashMatch[1], 10);
    if (parsed > 0) return parsed;
  }

  return null;
}

export function buildAyahPath(surah, ayah = null) {
  const surahNum = Number.parseInt(String(surah), 10);
  if (!Number.isFinite(surahNum) || surahNum <= 0) return '/quran';
  const ayahNum = ayah === null || ayah === undefined || ayah === '' ? null : Number.parseInt(String(ayah), 10);
  if (Number.isFinite(ayahNum) && ayahNum > 0) {
    return `/quran/${surahNum}?ayat=${ayahNum}#ayat-${ayahNum}`;
  }
  return `/quran/${surahNum}`;
}

export function normalizeBookmarks(raw) {
  if (!Array.isArray(raw)) return [];
  const seen = new Set();
  const normalized = [];

  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const surah = Number.parseInt(String(item.surah), 10);
    const ayah = Number.parseInt(String(item.ayah), 10);
    if (!Number.isFinite(surah) || surah <= 0 || !Number.isFinite(ayah) || ayah <= 0) continue;

    const key = `${surah}:${ayah}`;
    if (seen.has(key)) continue;
    seen.add(key);

    normalized.push({
      surah,
      ayah,
      namaLatin: String(item.namaLatin ?? `Surah ${surah}`).trim() || `Surah ${surah}`,
      ...(item.excerpt ? { excerpt: String(item.excerpt).trim().slice(0, 120) } : {}),
      ...(item.savedAt ? { savedAt: String(item.savedAt) } : {}),
    });
  }

  return normalized;
}

export function pickQariAudioUrl(audioMap, qariId = '05') {
  if (!audioMap || typeof audioMap !== 'object') return '';
  return audioMap[qariId] || audioMap['05'] || audioMap['01'] || Object.values(audioMap)[0] || '';
}
