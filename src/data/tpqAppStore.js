/**
 * tpqAppStore.js
 * Store terpusat dan data awal untuk sistem operasional TPQ Al Mardhotillah
 * Mencakup Santri, Kelas, Pengampu, Evaluasi, Raport (14 Mapel), Absensi Matriks, Kas TPQ, dan Agenda.
 */

export const KURIKULUM = [
  { id: 'iqro1', label: "Iqro' 1", short: 'I-1', group: 'iqro', order: 1, icon: '📗' },
  { id: 'iqro2', label: "Iqro' 2", short: 'I-2', group: 'iqro', order: 2, icon: '📗' },
  { id: 'iqro3', label: "Iqro' 3", short: 'I-3', group: 'iqro', order: 3, icon: '📗' },
  { id: 'iqro4', label: "Iqro' 4", short: 'I-4', group: 'iqro', order: 4, icon: '📗' },
  { id: 'iqro5', label: "Iqro' 5", short: 'I-5', group: 'iqro', order: 5, icon: '📘' },
  { id: 'iqro6', label: "Iqro' 6", short: 'I-6', group: 'iqro', order: 6, icon: '📘' },
  { id: 'tahsin', label: 'Tahsin', short: 'TSN', group: 'quran', order: 7, icon: '📖' },
  { id: 'juz1', label: 'Juz 1', short: 'J-1', group: 'quran', order: 8, icon: '📕' },
  { id: 'juz2', label: 'Juz 2', short: 'J-2', group: 'quran', order: 9, icon: '📕' },
  { id: 'juz3', label: 'Juz 3', short: 'J-3', group: 'quran', order: 10, icon: '📕' },
  { id: 'juz4', label: 'Juz 4', short: 'J-4', group: 'quran', order: 11, icon: '📕' },
  { id: 'juz5', label: 'Juz 5', short: 'J-5', group: 'quran', order: 12, icon: '📕' },
  { id: 'juz6', label: 'Juz 6', short: 'J-6', group: 'quran', order: 13, icon: '📕' },
  { id: 'juz7', label: 'Juz 7', short: 'J-7', group: 'quran', order: 14, icon: '📕' },
  { id: 'juz8', label: 'Juz 8', short: 'J-8', group: 'quran', order: 15, icon: '📕' },
  { id: 'juz9', label: 'Juz 9', short: 'J-9', group: 'quran', order: 16, icon: '📕' },
  { id: 'juz10', label: 'Juz 10', short: 'J-10', group: 'quran', order: 17, icon: '📕' },
  { id: 'juz29', label: 'Juz 29', short: 'J-29', group: 'quran', order: 18, icon: '📙' },
  { id: 'juz30', label: 'Juz 30', short: 'J-30', group: 'quran', order: 19, icon: '📙' },
  { id: 'hfz30', label: 'Tahfidz Juz 30', short: 'HF30', group: 'tahfidz', order: 20, icon: '🌟' },
  { id: 'hfz29', label: 'Tahfidz Juz 29', short: 'HF29', group: 'tahfidz', order: 21, icon: '🌟' },
  { id: 'hfz28', label: 'Tahfidz Juz 28', short: 'HF28', group: 'tahfidz', order: 22, icon: '🌟' },
  { id: 'hfz27', label: 'Tahfidz Juz 27', short: 'HF27', group: 'tahfidz', order: 23, icon: '🌟' },
  { id: 'hfz26', label: 'Tahfidz Juz 26', short: 'HF26', group: 'tahfidz', order: 24, icon: '🌟' },
  { id: 'hfz25', label: 'Tahfidz Juz 25', short: 'HF25', group: 'tahfidz', order: 25, icon: '🌟' },
  { id: 'hfz24', label: 'Tahfidz Juz 24', short: 'HF24', group: 'tahfidz', order: 26, icon: '🌟' },
  { id: 'hfz23', label: 'Tahfidz Juz 23', short: 'HF23', group: 'tahfidz', order: 27, icon: '🌟' },
  { id: 'hfz22', label: 'Tahfidz Juz 22', short: 'HF22', group: 'tahfidz', order: 28, icon: '🌟' },
  { id: 'hfz21', label: 'Tahfidz Juz 21', short: 'HF21', group: 'tahfidz', order: 29, icon: '🌟' },
  { id: 'hfz20', label: 'Tahfidz Juz 20', short: 'HF20', group: 'tahfidz', order: 30, icon: '🌟' },
  { id: 'hfz19', label: 'Tahfidz Juz 19', short: 'HF19', group: 'tahfidz', order: 31, icon: '🌟' },
  { id: 'hfz18', label: 'Tahfidz Juz 18', short: 'HF18', group: 'tahfidz', order: 32, icon: '🌟' },
  { id: 'hfz17', label: 'Tahfidz Juz 17', short: 'HF17', group: 'tahfidz', order: 33, icon: '🌟' },
  { id: 'hfz16', label: 'Tahfidz Juz 16', short: 'HF16', group: 'tahfidz', order: 34, icon: '🌟' },
  { id: 'hfz15', label: 'Tahfidz Juz 15', short: 'HF15', group: 'tahfidz', order: 35, icon: '🌟' },
  { id: 'hfz14', label: 'Tahfidz Juz 14', short: 'HF14', group: 'tahfidz', order: 36, icon: '🌟' },
  { id: 'hfz13', label: 'Tahfidz Juz 13', short: 'HF13', group: 'tahfidz', order: 37, icon: '🌟' },
  { id: 'hfz12', label: 'Tahfidz Juz 12', short: 'HF12', group: 'tahfidz', order: 38, icon: '🌟' },
  { id: 'hfz11', label: 'Tahfidz Juz 11', short: 'HF11', group: 'tahfidz', order: 39, icon: '🌟' },
  { id: 'hfz10', label: 'Tahfidz Juz 10', short: 'HF10', group: 'tahfidz', order: 40, icon: '🌟' },
  { id: 'hfz9', label: 'Tahfidz Juz 9', short: 'HF9', group: 'tahfidz', order: 41, icon: '🌟' },
  { id: 'hfz8', label: 'Tahfidz Juz 8', short: 'HF8', group: 'tahfidz', order: 42, icon: '🌟' },
  { id: 'hfz7', label: 'Tahfidz Juz 7', short: 'HF7', group: 'tahfidz', order: 43, icon: '🌟' },
  { id: 'hfz6', label: 'Tahfidz Juz 6', short: 'HF6', group: 'tahfidz', order: 44, icon: '🌟' },
  { id: 'hfz5', label: 'Tahfidz Juz 5', short: 'HF5', group: 'tahfidz', order: 45, icon: '🌟' },
  { id: 'hfz4', label: 'Tahfidz Juz 4', short: 'HF4', group: 'tahfidz', order: 46, icon: '🌟' },
  { id: 'hfz3', label: 'Tahfidz Juz 3', short: 'HF3', group: 'tahfidz', order: 47, icon: '🌟' },
  { id: 'hfz2', label: 'Tahfidz Juz 2', short: 'HF2', group: 'tahfidz', order: 48, icon: '🌟' },
  { id: 'hfz1', label: 'Tahfidz Juz 1', short: 'HF1', group: 'tahfidz', order: 49, icon: '🏆' },
];

export const MAPEL = [
  { id: 'aqidah', label: 'Aqidah Akhlak' },
  { id: 'fiqih', label: 'Fiqih' },
  { id: 'makhorijul', label: 'Makhorijul Huruf' },
  { id: 'tajwid', label: 'Tajwid' },
  { id: 'suratpendek', label: 'Hafalan Surat Pendek' },
  { id: 'doaharian', label: "Hafalan Do'a Sehari-hari" },
  { id: 'hadits', label: 'Hafalan Hadits' },
  { id: 'praktekibadah', label: 'Praktek Ibadah' },
  { id: 'tahsinulkitabah', label: 'Tahsinul Kitabah' },
  { id: 'tarikh', label: 'Tarikh / Sejarah Islam' },
  { id: 'imla', label: "Imla'" },
  { id: 'qiroati', label: "Qiro'at" },
  { id: 'didikandhuha', label: 'Didikan Dhuha' },
  { id: 'keterampilan', label: 'Keterampilan' },
];

export const EP_DIMENSI = [
  { id: 'kedisiplinan', label: 'Kedisiplinan & Kehadiran', hint: 'Tepat waktu, konsisten mengajar' },
  { id: 'metode', label: 'Metode Pengajaran', hint: 'Inovatif, sesuai level santri' },
  { id: 'komunikasi', label: 'Komunikasi & Laporan', hint: 'Laporan ke DKM, komunikasi orang tua' },
  { id: 'akhlak', label: 'Akhlak & Keteladanan', hint: 'Sikap, tutur kata, menjadi teladan' },
];

export function predikatNilai(n) {
  const num = parseFloat(n);
  if (isNaN(num)) return '';
  if (num >= 90) return 'A';
  if (num >= 80) return 'B';
  if (num >= 70) return 'C';
  return 'D';
}

export const KELAS_PALETTE = {
  madinah: { bg: '#E8F5EE', border: '#1A7A50' },
  makkah: { bg: '#E8EEF8', border: '#1B3A7A' },
  alexandria: { bg: '#FDF4E3', border: '#7A4B0A' },
  kairo: { bg: '#F0EAF8', border: '#5C2D8A' },
};

export function predikatColor(p) {
  if (p === 'A') return { color: '#0F6130', bg: '#E8F5EE' };
  if (p === 'B') return { color: '#1B3A7A', bg: '#E8EEF8' };
  if (p === 'C') return { color: '#7A4B0A', bg: '#FDF4E3' };
  return { color: '#9B2113', bg: '#FDECEA' };
}

export function getNilaiStats(r) {
  if (!r || !r.nilai) return { total: 0, rataRata: '0', filledCount: 0, pct: 0 };
  const filled = MAPEL.filter((m) => r.nilai[m.id] !== null && r.nilai[m.id] !== undefined);
  const total = filled.reduce((a, m) => a + (parseFloat(r.nilai[m.id]) || 0), 0);
  const rataRata = filled.length ? (total / filled.length).toFixed(1) : '0';
  const maxTotal = filled.length * 100;
  const pct = maxTotal ? Math.round((total / maxTotal) * 100) : 0;
  return { total, rataRata, filledCount: filled.length, pct };
}

export function getKurikulumOrder(kid) {
  const k = KURIKULUM.find((x) => x.id === kid);
  return k ? k.order : 0;
}

export function getKurikulumLabel(kid) {
  const k = KURIKULUM.find((x) => x.id === kid);
  return k ? k.label : kid || '—';
}

export function fmtRupiah(n) {
  const val = n || 0;
  return 'Rp ' + Math.round(val).toLocaleString('id-ID');
}

export const KAS_KAT_COLOR = {
  'SPP Santri': '#2B6CB0',
  'Bisyaroh Pengajar': '#6B46C1',
  'Bisyaroh Kebersihan': '#C9A55A',
  'Infaq Mushohin': '#1A7A50',
  'Saldo Awal': '#9AADA4',
  Operasional: '#C0392B',
  Lainnya: '#6B7F74',
};

export function kasKatColor(kat) {
  return KAS_KAT_COLOR[kat] || '#6B7F74';
}

export function sc(s) {
  return s >= 3 ? '#2E7D32' : s === 2 ? '#F57C00' : '#C62828';
}

export function sl(s) {
  return s >= 3 ? 'Bagus / Lancar' : s === 2 ? 'Cukup / Ada kemajuan' : 'Perlu perhatian ekstra';
}

export function semo(s) {
  return s >= 3 ? '🌟' : s === 2 ? '⭐' : '✨';
}

export function ini(n) {
  if (!n) return 'TP';
  return n
    .split(' ')
    .map((w) => w[0] || '')
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export function uid() {
  return 'x' + Date.now() + Math.floor(Math.random() * 9999);
}

export const DEF_KELAS = [
  { id: 'k1', name: 'Ali bin Abi Thalib', ico: '📖', color: '#1B5E20', sesi: 'Malam', pengampuId: 'p1', hariAktif: [1, 2, 3, 4, 5] },
  { id: 'k2', name: 'Tahfidz & Tahsin', ico: '🕌', color: '#1565C0', sesi: 'Sore', pengampuId: '', hariAktif: [1, 2, 3, 4, 5] },
  { id: 'k3', name: 'Fathimah 2', ico: '👧', color: '#6A1B9A', sesi: 'Sore', pengampuId: 'p3', hariAktif: [1, 2, 3, 4, 5] },
  { id: 'k4', name: 'Fathimah 1', ico: '🌸', color: '#AD1457', sesi: 'Sore', pengampuId: 'p4', hariAktif: [1, 2, 3, 4, 5] },
  { id: 'k5', name: 'Umar bin Khottob', ico: '👦', color: '#00695C', sesi: 'Sore', pengampuId: 'p2', hariAktif: [1, 2, 3, 4, 5] },
  { id: 'k6', name: 'Aisyah', ico: '📗', color: '#E65100', sesi: 'Sore', pengampuId: 'p5', hariAktif: [1, 2, 3, 4, 5] },
  { id: 'k7', name: 'Abu Bakar Ash-Shiddiq', ico: '🌙', color: '#558B2F', sesi: 'Malam', pengampuId: 'p6', hariAktif: [1, 2, 3, 4, 5] },
];

export const DEF_SANTRI = [
  { id: 's1', nama: 'Aufa', kelasId: 'k5', kurikulumId: 'juz6', level: "Al-Qur'an Juz 6", s: 1, ket: 'Kurang lancar, banyak perbaikan tajwid', absen: false, jk: 'ikhwan', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's2', nama: 'Kenzi', kelasId: 'k5', kurikulumId: 'juz6', level: "Al-Qur'an Juz 6", s: 2, ket: 'Sedikit lancar, perbaikan ikhfa & idgham', absen: false, jk: 'ikhwan', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's3', nama: 'Faishal', kelasId: 'k5', kurikulumId: 'juz1', level: "Al-Qur'an Juz 1", s: 2, ket: 'Masih perbaikan tajwid ikhfa & idgham', absen: false, jk: 'ikhwan', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's4', nama: 'Nizam', kelasId: 'k1', kurikulumId: 'juz1', level: "Al-Qur'an Juz 1", s: 1, ket: 'Masih kurang lancar', absen: false, jk: 'ikhwan', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's5', nama: 'Khairan', kelasId: 'k5', kurikulumId: 'juz1', level: "Al-Qur'an Juz 1", s: 2, ket: 'Ada kemajuan, masih perbaikan', absen: false, jk: 'ikhwan', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's6', nama: 'Alif', kelasId: 'k5', kurikulumId: 'juz1', level: "Al-Qur'an Juz 1", s: 1, ket: "Baru naik dari Iqro' 6", absen: false, jk: 'ikhwan', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's7', nama: 'Khalil', kelasId: 'k5', kurikulumId: 'iqro6', level: "Iqro' 6", s: 3, ket: "Lancar! Target naik ke Al-Qur'an", absen: false, jk: 'ikhwan', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's8', nama: 'Hafizd', kelasId: 'k1', kurikulumId: 'iqro5', level: "Iqro' 5", s: 1, ket: 'Belum lancar, sering alfa', absen: true, jk: 'ikhwan', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's9', nama: 'Ranu', kelasId: 'k5', kurikulumId: 'iqro3', level: "Iqro' 3", s: 1, ket: 'Kurang fokus', absen: true, jk: 'ikhwan', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's10', nama: 'Fashbir', kelasId: 'k2', kurikulumId: 'hfz30', level: 'Tahfidz Juz 30 ✓', s: 3, ket: 'Alhamdulillah khatam Juz 30', absen: false, jk: 'ikhwan', tahun: '2026', status: 'aktif', photo: '', pengampuId: '', lulus: true },
  { id: 's11', nama: 'Faqih', kelasId: 'k2', kurikulumId: 'hfz30', level: 'Tahfidz Juz 30 ✓', s: 3, ket: 'Alhamdulillah khatam Juz 30', absen: false, jk: 'ikhwan', tahun: '2026', status: 'aktif', photo: '', pengampuId: '', lulus: true },
  { id: 's12', nama: 'Al', kelasId: 'k2', kurikulumId: 'tahsin', level: 'Tahsin', s: 2, ket: 'Tajwid bagus, perjelas makhorijul huruf', absen: false, jk: 'ikhwan', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's13', nama: 'Zidan', kelasId: 'k2', kurikulumId: 'tahsin', level: 'Tahsin', s: 2, ket: 'Kadang kurang fokus tajwid', absen: false, jk: 'ikhwan', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's14', nama: 'Adelia', kelasId: 'k3', kurikulumId: 'iqro1', level: "Iqro' 1", s: 2, ket: 'Lancar', absen: true, jk: 'akhwat', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's15', nama: 'Belgin', kelasId: 'k3', kurikulumId: 'iqro5', level: "Iqro' 5", s: 3, ket: 'Lancar — paling maju', absen: false, jk: 'akhwat', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's16', nama: 'Adzkia', kelasId: 'k3', kurikulumId: 'iqro1', level: "Iqro' 1", s: 3, ket: 'Lancar', absen: false, jk: 'akhwat', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's17', nama: 'Aisyah', kelasId: 'k3', kurikulumId: 'iqro3', level: "Iqro' 3", s: 3, ket: 'Lancar', absen: false, jk: 'akhwat', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's18', nama: 'Hafshah', kelasId: 'k3', kurikulumId: 'iqro1', level: "Iqro' 1", s: 3, ket: 'Lancar', absen: false, jk: 'akhwat', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's19', nama: 'Nabila', kelasId: 'k3', kurikulumId: 'iqro1', level: "Iqro' 1", s: 2, ket: 'Lancar', absen: true, jk: 'akhwat', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's20', nama: 'Nadira', kelasId: 'k3', kurikulumId: 'iqro1', level: "Iqro' 1", s: 2, ket: 'Lancar', absen: true, jk: 'akhwat', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's21', nama: 'Syifa', kelasId: 'k3', kurikulumId: 'iqro1', level: "Iqro' 1", s: 3, ket: 'Lancar', absen: true, jk: 'akhwat', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's22', nama: 'Zeline', kelasId: 'k4', kurikulumId: 'iqro3', level: "Iqro' 3", s: 3, ket: 'Lancar', absen: false, jk: 'akhwat', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's23', nama: 'Zeya', kelasId: 'k4', kurikulumId: 'iqro3', level: "Iqro' 3", s: 3, ket: 'Lancar', absen: false, jk: 'akhwat', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's24', nama: 'Arsy', kelasId: 'k4', kurikulumId: 'iqro4', level: "Iqro' 4", s: 3, ket: 'Lancar', absen: false, jk: 'akhwat', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's25', nama: 'Sakura', kelasId: 'k4', kurikulumId: 'iqro3', level: "Iqro' 3", s: 2, ket: 'Kurang serius, hanya 1 baris', absen: false, jk: 'akhwat', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's26', nama: 'Syahira', kelasId: 'k4', kurikulumId: 'iqro2', level: "Iqro' 2", s: 3, ket: 'Lancar', absen: false, jk: 'akhwat', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's27', nama: 'Ella', kelasId: 'k4', kurikulumId: 'iqro4', level: "Iqro' 4", s: 3, ket: 'Lancar — terbaik!', absen: false, jk: 'akhwat', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's28', nama: 'Shanum', kelasId: 'k4', kurikulumId: 'iqro2', level: "Iqro' 2", s: 3, ket: 'Lancar', absen: false, jk: 'akhwat', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's29', nama: 'Balqis', kelasId: 'k4', kurikulumId: 'iqro3', level: "Iqro' 3", s: 3, ket: 'Lancar', absen: false, jk: 'akhwat', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's30', nama: 'Hasyim', kelasId: 'k1', kurikulumId: 'iqro3', level: "Iqro' 3", s: 3, ket: 'Lancar', absen: false, jk: 'ikhwan', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's31', nama: 'Amole', kelasId: 'k1', kurikulumId: 'iqro4', level: "Iqro' 4", s: 3, ket: 'Lancar', absen: false, jk: 'ikhwan', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's32', nama: 'Dzaky', kelasId: 'k1', kurikulumId: 'iqro3', level: "Iqro' 3", s: 1, ket: 'Belum lancar, jarang hadir', absen: true, jk: 'ikhwan', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's33', nama: 'Rijal', kelasId: 'k1', kurikulumId: 'iqro2', level: "Iqro' 2 (turun)", s: 1, ket: 'Dipindahkan karena belum lancar', absen: false, jk: 'ikhwan', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's34', nama: 'Gibran', kelasId: 'k1', kurikulumId: 'iqro1', level: "Iqro' 1", s: 3, ket: 'Lancar', absen: false, jk: 'ikhwan', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's35', nama: 'Zubair', kelasId: 'k1', kurikulumId: 'iqro2', level: "Iqro' 2", s: 3, ket: 'Lancar', absen: false, jk: 'ikhwan', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's36', nama: 'Syafwan', kelasId: 'k1', kurikulumId: 'iqro3', level: "Iqro' 3", s: 3, ket: 'Lancar', absen: false, jk: 'ikhwan', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's37', nama: 'Zaid', kelasId: 'k1', kurikulumId: 'iqro2', level: "Iqro' 2", s: 1, ket: 'Belum lancar', absen: false, jk: 'ikhwan', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's38', nama: 'Al Asy', kelasId: 'k1', kurikulumId: 'iqro3', level: "Iqro' 3", s: 3, ket: 'Lancar', absen: false, jk: 'ikhwan', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's39', nama: 'Gina', kelasId: 'k6', kurikulumId: 'juz2', level: 'Al-Baqarah', s: 3, ket: 'Progres bagus', absen: false, jk: 'akhwat', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's40', nama: 'Zahra', kelasId: 'k6', kurikulumId: 'juz2', level: 'Al-Baqarah', s: 1, ket: 'Perlu peningkatan', absen: false, jk: 'akhwat', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's41', nama: 'Sheara', kelasId: 'k6', kurikulumId: 'juz5', level: "An-Nisa'", s: 2, ket: 'Cukup baik', absen: false, jk: 'akhwat', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's42', nama: 'Maryam', kelasId: 'k6', kurikulumId: 'juz29', level: 'Al-Qalam', s: 2, ket: 'Cukup baik', absen: false, jk: 'akhwat', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's43', nama: 'Avika', kelasId: 'k6', kurikulumId: 'juz5', level: "An-Nisa'", s: 3, ket: 'Progres bagus', absen: false, jk: 'akhwat', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's44', nama: 'Zainab', kelasId: 'k6', kurikulumId: 'juz7', level: "Al-An'am", s: 3, ket: 'Paling jauh!', absen: false, jk: 'akhwat', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's45', nama: 'Pipit', kelasId: 'k6', kurikulumId: 'iqro4', level: "Iqro' 4 (turun)", s: 2, ket: 'Sering izin, turun level', absen: true, jk: 'akhwat', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's46', nama: 'Tasya', kelasId: 'k6', kurikulumId: 'iqro4', level: "Iqro' 4 (turun)", s: 2, ket: 'Sering izin, turun level', absen: true, jk: 'akhwat', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's47', nama: 'Ahmad Rafif', kelasId: 'k7', kurikulumId: 'iqro6', level: "Iqro' 6", s: 1, ket: 'Belum lancar, kurang fokus', absen: false, jk: 'ikhwan', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's48', nama: 'Fariz', kelasId: 'k7', kurikulumId: 'iqro3', level: "Iqro' 3", s: 2, ket: 'Lancar', absen: false, jk: 'ikhwan', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's49', nama: 'Muhammad Nur', kelasId: 'k7', kurikulumId: 'iqro3', level: "Iqro' 3", s: 2, ket: 'Lancar', absen: false, jk: 'ikhwan', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's50', nama: 'Albi', kelasId: 'k7', kurikulumId: 'iqro4', level: "Iqro' 4", s: 1, ket: 'Baru naik, belum lancar', absen: false, jk: 'ikhwan', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's51', nama: 'Nufail', kelasId: 'k7', kurikulumId: 'iqro1', level: "Iqro' 1", s: 1, ket: 'Belum lancar, absen pulkam', absen: true, jk: 'ikhwan', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's52', nama: 'Erhan', kelasId: 'k7', kurikulumId: 'iqro3', level: "Iqro' 3", s: 2, ket: 'Lancar, sering izin', absen: true, jk: 'ikhwan', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's53', nama: 'Fayza', kelasId: 'k7', kurikulumId: 'iqro2', level: "Iqro' 2", s: 1, ket: 'Kurang lancar, sering izin', absen: true, jk: 'ikhwan', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
  { id: 's54', nama: 'Naka', kelasId: 'k7', kurikulumId: 'iqro2', level: "Iqro' 2", s: 3, ket: 'Lancar — progres baik!', absen: false, jk: 'ikhwan', tahun: '2026', status: 'aktif', photo: '', pengampuId: '' },
];

export const DEF_PENGAMPU = [
  { id: 'p1', nama: 'Salsabila Nafisah Ummi', hp: '0812700101', jk: 'akhwat', jadwal: 'Malam', ket: 'Wali Kelas Ali bin Abi Thalib' },
  { id: 'p2', nama: 'Muhammad Musthofa Akhyar', hp: '0812700202', jk: 'ikhwan', jadwal: 'Sore', ket: 'Wali Kelas Umar bin Khottob' },
  { id: 'p3', nama: 'Izzatul Fathonah', hp: '0812700303', jk: 'akhwat', jadwal: 'Sore', ket: 'Wali Kelas Fathimah 2' },
  { id: 'p4', nama: 'Muchayati', hp: '0812700404', jk: 'akhwat', jadwal: 'Sore', ket: 'Wali Kelas Fathimah 1' },
  { id: 'p5', nama: 'Zahrotun Nihayati', hp: '0812700505', jk: 'akhwat', jadwal: 'Sore', ket: 'Wali Kelas Aisyah' },
  { id: 'p6', nama: 'Syahrul Saleh', hp: '0812700606', jk: 'ikhwan', jadwal: 'Malam', ket: 'Kepala TPQ & Wali Kelas Abu Bakar' },
];

export const DEF_EVALUASI = [
  { id: 'ev1', santriId: 's2', tipe: 'Bulanan', period: 'Jan 2026', kurikulumId: 'juz5', level: 'Al-Quran Juz 5', s: 1, ket: 'Bacaan masih kurang lancar, tajwid perlu banyak diperbaiki', tahun: '2026', ts: 1735689600000 },
  { id: 'ev2', santriId: 's2', tipe: 'Bulanan', period: 'Feb 2026', kurikulumId: 'juz6', level: 'Al-Quran Juz 6', s: 2, ket: 'Ada kemajuan, sudah mulai lancar. Ikhfa dan Idgham membaik', tahun: '2026', ts: 1738368000000 },
  { id: 'ev3', santriId: 's2', tipe: 'Bulanan', period: 'Mar 2026', kurikulumId: 'juz6', level: 'Al-Quran Juz 6', s: 3, ket: 'Alhamdulillah lancar! Siap naik ke Juz 7', tahun: '2026', ts: 1740787200000 },
  { id: 'ev4', santriId: 's7', tipe: 'Bulanan', period: 'Jan 2026', kurikulumId: 'iqro5', level: 'Iqra 5', s: 2, ket: 'Cukup lancar, perlu latihan di huruf-huruf yang mirip', tahun: '2026', ts: 1735689600000 },
  { id: 'ev5', santriId: 's7', tipe: 'Bulanan', period: 'Feb 2026', kurikulumId: 'iqro6', level: 'Iqra 6', s: 3, ket: 'Lancar! Naik ke Iqra 6 dan siap Al-Quran', tahun: '2026', ts: 1738368000000 },
  { id: 'ev6', santriId: 's7', tipe: 'Bulanan', period: 'Mar 2026', kurikulumId: 'juz1', level: 'Al-Quran Juz 1', s: 2, ket: 'Sudah masuk Al-Quran! Masih adaptasi, tajwid perlu diperhatikan', tahun: '2026', ts: 1740787200000 },
  { id: 'ev7', santriId: 's10', tipe: 'Kuartalan', period: 'Q4 2025', kurikulumId: 'hfz30', level: 'Tahfidz Juz 30', s: 3, ket: 'Alhamdulillah khatam hafalan Juz 30! Lancar dan fasih', tahun: '2026', ts: 1735689600000 },
  { id: 'ev8', santriId: 's10', tipe: 'Bulanan', period: 'Jan 2026', kurikulumId: 'hfz30', level: 'Tahfidz Juz 30 Murojaah', s: 3, ket: 'Murojaah baik, hafalan terjaga. Mulai persiapan ke Juz 29', tahun: '2026', ts: 1738368000000 },
  { id: 'ev9', santriId: 's10', tipe: 'Bulanan', period: 'Mar 2026', kurikulumId: 'hfz29', level: 'Tahfidz Juz 29', s: 2, ket: 'Juz 29 sedang dihafal. Progress baik', tahun: '2026', ts: 1740787200000 },
  { id: 'ev10', santriId: 's15', tipe: 'Bulanan', period: 'Jan 2026', kurikulumId: 'iqro4', level: 'Iqra 4', s: 2, ket: 'Cukup lancar, perlu perbaikan di beberapa huruf', tahun: '2026', ts: 1735689600000 },
  { id: 'ev11', santriId: 's15', tipe: 'Bulanan', period: 'Feb 2026', kurikulumId: 'iqro5', level: 'Iqra 5', s: 3, ket: 'Lancar dan naik ke Iqra 5! Semangat terus', tahun: '2026', ts: 1738368000000 },
  { id: 'ev12', santriId: 's15', tipe: 'Bulanan', period: 'Mar 2026', kurikulumId: 'iqro5', level: 'Iqra 5', s: 3, ket: 'Tetap lancar, konsisten bagus. Siap naik Iqra 6', tahun: '2026', ts: 1740787200000 },
  { id: 'ev13', santriId: 's27', tipe: 'Bulanan', period: 'Jan 2026', kurikulumId: 'iqro3', level: 'Iqra 3', s: 3, ket: 'Sangat lancar dan bersemangat', tahun: '2026', ts: 1735689600000 },
  { id: 'ev14', santriId: 's27', tipe: 'Bulanan', period: 'Feb 2026', kurikulumId: 'iqro4', level: 'Iqra 4', s: 3, ket: 'Naik ke Iqra 4 dengan mulus, tetap jadi yang terbaik di kelas', tahun: '2026', ts: 1738368000000 },
  { id: 'ev15', santriId: 's27', tipe: 'Bulanan', period: 'Mar 2026', kurikulumId: 'iqro4', level: 'Iqra 4', s: 3, ket: 'Konsisten bintang 3! Siap naik Iqra 5 bulan depan', tahun: '2026', ts: 1740787200000 },
  { id: 'ev16', santriId: 's32', tipe: 'Bulanan', period: 'Jan 2026', kurikulumId: 'iqro3', level: 'Iqra 3', s: 2, ket: 'Cukup, tapi kehadiran mulai menurun', tahun: '2026', ts: 1735689600000 },
  { id: 'ev17', santriId: 's32', tipe: 'Bulanan', period: 'Feb 2026', kurikulumId: 'iqro3', level: 'Iqra 3', s: 1, ket: 'Sering absen, bacaan jadi terlupa. Perlu koordinasi dengan orang tua', tahun: '2026', ts: 1738368000000 },
  { id: 'ev18', santriId: 's32', tipe: 'Bulanan', period: 'Mar 2026', kurikulumId: 'iqro3', level: 'Iqra 3', s: 1, ket: 'Masih belum ada peningkatan. Jarang hadir, butuh perhatian ekstra', tahun: '2026', ts: 1740787200000 },
  { id: 'ev19', santriId: 's44', tipe: 'Kuartalan', period: 'Q3 2025', kurikulumId: 'juz5', level: 'Al-Quran Juz 5', s: 2, ket: 'Progress baik, tajwid sudah mulai rapi', tahun: '2026', ts: 1727740800000 },
  { id: 'ev20', santriId: 's44', tipe: 'Kuartalan', period: 'Q4 2025', kurikulumId: 'juz6', level: 'Al-Quran Juz 6', s: 3, ket: 'Lancar sekali! Naik ke Juz 6 dengan bacaan yang fasih', tahun: '2026', ts: 1735689600000 },
  { id: 'ev21', santriId: 's44', tipe: 'Bulanan', period: 'Feb 2026', kurikulumId: 'juz7', level: 'Al-Quran Juz 7', s: 3, ket: 'Sudah di Juz 7. Santri paling maju di kelas Aisyah!', tahun: '2026', ts: 1738368000000 },
  { id: 'ev22', santriId: 's54', tipe: 'Bulanan', period: 'Jan 2026', kurikulumId: 'iqro2', level: 'Iqra 2', s: 2, ket: 'Cukup lancar, mulai konsisten hadir', tahun: '2026', ts: 1735689600000 },
  { id: 'ev23', santriId: 's54', tipe: 'Bulanan', period: 'Feb 2026', kurikulumId: 'iqro2', level: 'Iqra 2', s: 3, ket: 'Bagus! Lancar dan antusias belajar', tahun: '2026', ts: 1738368000000 },
  { id: 'ev24', santriId: 's54', tipe: 'Bulanan', period: 'Mar 2026', kurikulumId: 'iqro2', level: 'Iqra 2', s: 3, ket: 'Konsisten bintang 3, siap naik ke Iqra 3', tahun: '2026', ts: 1740787200000 },
];

export const DEF_RAPORT = [
  // Fathimah 1 (k4)
  {
    id: 'r1', santriId: 's22', kelasId: 'k4', semester: 'Genap', tahun: '2025/2026',
    nilai: { aqidah: 80, fiqih: 85, makhorijul: 85, tajwid: 80, suratpendek: 85, doaharian: 80, hadits: 70, praktekibadah: 75, tahsinulkitabah: 80, tarikh: 75, imla: null, qiroati: 83, didikandhuha: 80, keterampilan: 80 },
    sakit: 0, izin: 0, alfa: 0, catatan: 'Pertahankan prestasi dan ketekunan belajar.', total: 1038, peringkat: 6,
  },
  {
    id: 'r2', santriId: 's23', kelasId: 'k4', semester: 'Genap', tahun: '2025/2026',
    nilai: { aqidah: 80, fiqih: 76, makhorijul: 85, tajwid: 85, suratpendek: 85, doaharian: 80, hadits: 85, praktekibadah: 75, tahsinulkitabah: 70, tarikh: 70, imla: null, qiroati: 90, didikandhuha: 80, keterampilan: 90 },
    sakit: 0, izin: 0, alfa: 0, catatan: 'Alhamdulillah, kemampuan membaca dan hafalan sangat baik.', total: 1055, peringkat: 5,
  },
  {
    id: 'r3', santriId: 's24', kelasId: 'k4', semester: 'Genap', tahun: '2025/2026',
    nilai: { aqidah: 80, fiqih: 88, makhorijul: 85, tajwid: 85, suratpendek: 85, doaharian: 80, hadits: 85, praktekibadah: 80, tahsinulkitabah: 85, tarikh: 75, imla: null, qiroati: 90, didikandhuha: 80, keterampilan: 85 },
    sakit: 0, izin: 0, alfa: 0, catatan: 'Pertahankan prestasi!', total: 1083, peringkat: 3,
  },
  {
    id: 'r4', santriId: 's25', kelasId: 'k4', semester: 'Genap', tahun: '2025/2026',
    nilai: { aqidah: 80, fiqih: 75, makhorijul: 80, tajwid: 78, suratpendek: 85, doaharian: 75, hadits: 75, praktekibadah: 80, tahsinulkitabah: 70, tarikh: 70, imla: null, qiroati: 78, didikandhuha: 80, keterampilan: 70 },
    sakit: 0, izin: 0, alfa: 0, catatan: 'Tingkatkan fokus saat menyimak bacaan.', total: 996, peringkat: 8,
  },
  {
    id: 'r5', santriId: 's26', kelasId: 'k4', semester: 'Genap', tahun: '2025/2026',
    nilai: { aqidah: 85, fiqih: 98, makhorijul: 85, tajwid: 83, suratpendek: 70, doaharian: 80, hadits: 85, praktekibadah: 80, tahsinulkitabah: 80, tarikh: 80, imla: null, qiroati: 85, didikandhuha: 80, keterampilan: 90 },
    sakit: 0, izin: 0, alfa: 0, catatan: 'Kemampuan fiqih luar biasa, hafalan ditingkatkan.', total: 1081, peringkat: 4,
  },
  {
    id: 'r6', santriId: 's27', kelasId: 'k4', semester: 'Genap', tahun: '2025/2026',
    nilai: { aqidah: 95, fiqih: 100, makhorijul: 90, tajwid: 90, suratpendek: 90, doaharian: 85, hadits: 85, praktekibadah: 80, tahsinulkitabah: 80, tarikh: 80, imla: null, qiroati: 95, didikandhuha: 80, keterampilan: 75 },
    sakit: 0, izin: 0, alfa: 0, catatan: 'Terbaik di kelas! Pertahankan akhlak dan semangat belajarnya.', total: 1125, peringkat: 1,
  },
  {
    id: 'r7', santriId: 's28', kelasId: 'k4', semester: 'Genap', tahun: '2025/2026',
    nilai: { aqidah: 80, fiqih: 100, makhorijul: 85, tajwid: 87, suratpendek: 75, doaharian: 80, hadits: 75, praktekibadah: 80, tahsinulkitabah: 85, tarikh: 83, imla: null, qiroati: 93, didikandhuha: 80, keterampilan: 85 },
    sakit: 0, izin: 0, alfa: 0, catatan: 'Prestasi sangat memuaskan, juara 2 kelas.', total: 1088, peringkat: 2,
  },
  {
    id: 'r8', santriId: 's29', kelasId: 'k4', semester: 'Genap', tahun: '2025/2026',
    nilai: { aqidah: 80, fiqih: 80, makhorijul: 80, tajwid: 78, suratpendek: 75, doaharian: 80, hadits: 80, praktekibadah: 75, tahsinulkitabah: 75, tarikh: 75, imla: null, qiroati: 80, didikandhuha: 80, keterampilan: 70 },
    sakit: 0, izin: 0, alfa: 0, catatan: 'Rajin mengulang bacaan di rumah.', total: 1008, peringkat: 7,
  },
  // Umar bin Khottob (k5)
  {
    id: 'r9', santriId: 's3', kelasId: 'k5', semester: 'Genap', tahun: '2025/2026',
    nilai: { aqidah: 92.5, fiqih: 80, makhorijul: 95, tajwid: 85, suratpendek: 90, doaharian: 75, hadits: 85, praktekibadah: 85, tahsinulkitabah: 95, tarikh: 85, imla: 80, qiroati: 95, didikandhuha: 76, keterampilan: 90 },
    sakit: 2, izin: 1, alfa: 2, catatan: 'Peringkat 1 kelas Umar bin Khottob!', total: 1208.5, peringkat: 1,
  },
  {
    id: 'r10', santriId: 's2', kelasId: 'k5', semester: 'Genap', tahun: '2025/2026',
    nilai: { aqidah: 77.5, fiqih: 80, makhorijul: 95, tajwid: 85, suratpendek: 90, doaharian: 65, hadits: 85, praktekibadah: 85, tahsinulkitabah: 95, tarikh: 65, imla: 80, qiroati: 95, didikandhuha: 77, keterampilan: 90 },
    sakit: 0, izin: 0, alfa: 1, catatan: 'Tajwid dan makhorijul huruf sangat kuat.', total: 1164.5, peringkat: 2,
  },
  {
    id: 'r11', santriId: 's7', kelasId: 'k5', semester: 'Genap', tahun: '2025/2026',
    nilai: { aqidah: 77.5, fiqih: 80, makhorijul: 85, tajwid: 85, suratpendek: 80, doaharian: 76, hadits: 85, praktekibadah: 85, tahsinulkitabah: 85, tarikh: 75, imla: 80, qiroati: 85, didikandhuha: 80, keterampilan: 90 },
    sakit: 0, izin: 1, alfa: 0, catatan: 'Siap naik ke Al-Quran!', total: 1148.5, peringkat: 3,
  },
];

export const DEF_KAS = [
  { id: 'kj0', tanggal: '2026-06-01', tipe: 'masuk', kategori: 'Saldo Awal', keterangan: 'Saldo awal kas TPQ Juni 2026', nominal: 260000, santriId: null, periode: '2026-06' },
  { id: 'kj_b1', tanggal: '2026-06-05', tipe: 'keluar', kategori: 'Bisyaroh Pengajar', keterangan: 'Bisyaroh pengajar Iqro (6 ustadz/ustadzah @ Rp 600.000)', nominal: 3600000, santriId: null, periode: '2026-06' },
  { id: 'kj_b2', tanggal: '2026-06-05', tipe: 'keluar', kategori: 'Bisyaroh Pengajar', keterangan: 'Bisyaroh pengajar Tahfidz', nominal: 1000000, santriId: null, periode: '2026-06' },
  { id: 'kj_b3', tanggal: '2026-06-05', tipe: 'keluar', kategori: 'Bisyaroh Kebersihan', keterangan: 'Bisyaroh kebersihan ruangan TPQ', nominal: 300000, santriId: null, periode: '2026-06' },
  { id: 'kj1', tanggal: '2026-06-05', tipe: 'masuk', kategori: 'SPP Santri', keterangan: 'SPP Santri - Hasyim (April & Mei)', nominal: 120000, santriId: 's30', periode: '2026-06' },
  { id: 'kj2', tanggal: '2026-06-05', tipe: 'masuk', kategori: 'SPP Santri', keterangan: 'SPP Santri - Amole', nominal: 60000, santriId: 's31', periode: '2026-06' },
  { id: 'kj3', tanggal: '2026-06-05', tipe: 'masuk', kategori: 'SPP Santri', keterangan: 'SPP Santri - Al asy-Syafi\'i', nominal: 60000, santriId: 's38', periode: '2026-06' },
  { id: 'kj4', tanggal: '2026-06-05', tipe: 'masuk', kategori: 'SPP Santri', keterangan: 'SPP Santri - Dzaky', nominal: 60000, santriId: 's32', periode: '2026-06' },
  { id: 'kj5', tanggal: '2026-06-05', tipe: 'masuk', kategori: 'SPP Santri', keterangan: 'SPP Santri - Zaid', nominal: 60000, santriId: 's37', periode: '2026-06' },
  { id: 'kj6', tanggal: '2026-06-05', tipe: 'masuk', kategori: 'SPP Santri', keterangan: 'SPP Santri - Fashbir (Tahfidz)', nominal: 100000, santriId: 's10', periode: '2026-06' },
  { id: 'kj7', tanggal: '2026-06-05', tipe: 'masuk', kategori: 'SPP Santri', keterangan: 'SPP Santri - Faqih (Tahfidz)', nominal: 100000, santriId: 's11', periode: '2026-06' },
  { id: 'kj8', tanggal: '2026-06-05', tipe: 'masuk', kategori: 'SPP Santri', keterangan: 'SPP Santri - Ella (3 bulan)', nominal: 180000, santriId: 's27', periode: '2026-06' },
  { id: 'kj9', tanggal: '2026-06-10', tipe: 'masuk', kategori: 'Infaq Mushohin', keterangan: 'Infaq donatur mushohin TPQ', nominal: 800000, santriId: null, periode: '2026-06' },
];

export const DEF_AGENDA = [
  { id: 'ag1', judul: 'Placement Test & Orientasi Santri Baru', tanggal: '2026-07-06', kelasId: '', deskripsi: 'Ujian penempatan jilid Iqro / Al-Qur\'an santri baru tahun ajaran 2026/2027.', portal: true },
  { id: 'ag2', judul: 'Ujian Tengah Semester (UTS) Ganjil', tanggal: '2026-09-14', kelasId: '', deskripsi: 'Penilaian munaqosyah bacaan dan hafalan surat pendek.', portal: true },
  { id: 'ag3', judul: 'Rapat Koordinasi Wali Santri & DKM', tanggal: '2026-10-04', kelasId: '', deskripsi: 'Evaluasi perkembangan akademik dan infaq operasional.', portal: false },
  { id: 'ag4', judul: 'Khataman & Wisuda Tahfidz Juz 30', tanggal: '2026-12-19', kelasId: 'k2', deskripsi: 'Prosesi syukuran khataman santri tahfidz Al Mardhotillah.', portal: true },
];

export const DEF_ABSENSI = [
  {
    id: 'ab1', kelasId: 'k4', tanggal: '2026-06-01',
    status: { s22: 'H', s23: 'H', s24: 'H', s25: 'H', s26: 'H', s27: 'H', s28: 'H', s29: 'H' },
  },
  {
    id: 'ab2', kelasId: 'k4', tanggal: '2026-06-02',
    status: { s22: 'H', s23: 'I', s24: 'H', s25: 'H', s26: 'H', s27: 'H', s28: 'H', s29: 'S' },
  },
  {
    id: 'ab3', kelasId: 'k5', tanggal: '2026-06-01',
    status: { s1: 'H', s2: 'H', s3: 'H', s5: 'H', s6: 'H', s7: 'H', s9: 'H' },
  },
];

export const DEF_ABSENSI_PENGAMPU = [
  { id: 'ap1', pengampuId: 'p1', tanggal: '2026-06-01', status: 'H' },
  { id: 'ap2', pengampuId: 'p2', tanggal: '2026-06-01', status: 'H' },
  { id: 'ap3', pengampuId: 'p3', tanggal: '2026-06-01', status: 'H' },
  { id: 'ap4', pengampuId: 'p4', tanggal: '2026-06-01', status: 'H' },
  { id: 'ap5', pengampuId: 'p5', tanggal: '2026-06-01', status: 'H' },
  { id: 'ap6', pengampuId: 'p6', tanggal: '2026-06-01', status: 'H' },
];

export const DEF_EVAL_PENGAMPU = [
  {
    id: 'ep1', pengampuId: 'p4', periode: 'Q2 2026', penilai: 'Kepala TPQ',
    catatan: 'Ustadzah Muchayati sangat telaten membimbing santri Fathimah 1. Santri sangat cepat menangkap huruf sambung.',
    rekomendasi: 'Lanjutkan',
    rating: { kedisiplinan: 5, metode: 5, komunikasi: 4, akhlak: 5 },
    nilaiRataRata: 4.8, ts: 1718000000000,
  },
  {
    id: 'ep2', pengampuId: 'p2', periode: 'Q2 2026', penilai: 'Kepala TPQ',
    catatan: 'Ustadz Akhyar konsisten mengampu kelas Umar bin Khottob. Makhorijul huruf santri meningkat pesat.',
    rekomendasi: 'Lanjutkan',
    rating: { kedisiplinan: 5, metode: 4, komunikasi: 5, akhlak: 5 },
    nilaiRataRata: 4.8, ts: 1718000000000,
  },
];
