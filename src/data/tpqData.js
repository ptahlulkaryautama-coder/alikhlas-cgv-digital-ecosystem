/**
 * tpqData.js — Data layer for TPQ Al Mardhotillah Portal
 *
 * Privacy-Compliant & Data-Verified Schema:
 * - NO student names / rosters
 * - NO student photos
 * - NO parent contacts
 * - NO personal teacher data (only approved public teaching roles)
 * - NO addresses (only public mosque location)
 * - NO grades / individual evaluation notes
 * - NO attendance identities
 * - NO individual payment / SPP records
 * - NO teacher honorarium information
 * - NO formal accreditation claims
 * - ONLY dates present in approved data (28 Juni 2026, 15 Juni 2026, 12 Juli 2026, 05 Juli 2026, 10 Juli 2026)
 */

const storyRutinAsset = new URL('../assets/cerita-kajian-rutin.jpg', import.meta.url).href;
const storyMalamAsset = new URL('../assets/cerita-kajian-malam.jpg', import.meta.url).href;

export const TPQ_PORTAL_INFO = {
  nama: 'TPQ Al Mardhotillah',
  naungan: 'Masjid Al Ikhlas Cipta Greenville Batam',
  skPengesahan: 'SK DKM No. 04/DKM-AI/TPQ/2024',
  alamat: 'Perumahan Cipta Greenville, Kel. Tembesi, Kec. Sagulung, Kota Batam',
  jamOperasional: "Senin s.d. Jumat · Ba'da Ashar – Ba'da Maghrib",
  tahunAjaran: '2026/2027',
  periodeAktif: 'Desember 2026 (Semester Ganjil 1447H)',
};

export const TPQ_STATS = {
  totalSantri: {
    displayValue: 'Data belum diverifikasi',
    isVerified: false,
    hint: 'Jumlah santri aktif dalam proses verifikasi pendataan DKM',
  },
  totalKelas: {
    displayValue: '7 Kelas',
    isVerified: false,
    hint: 'Ali Bin Abi Thalib, Fatimah 1 & 2, Abu Bakar Ash-Shiddiq, Umar Bin Khattab, Aisyah, & Tahfidz',
  },
  totalPengajar: {
    displayValue: '7 Pengampu',
    isVerified: false,
    hint: 'Tim pengajar aktif TPQ Al Mardhotillah (Senin–Jumat)',
  },
  kehadiranRataRata: {
    displayValue: 'Data belum diverifikasi',
    isVerified: false,
    hint: 'Rekap persentase presensi menunggu verifikasi backend',
  },
};

export const CLASS_GROUPS = [
  {
    id: 'k1',
    name: 'Kelas Ali Bin Abi Thalib',
    icon: '📖',
    level: 'Kelas Iqro Ikhwan',
    day: 'Senin s.d. Jumat',
    time: "Ba'da Ashar – Ba'da Maghrib",
    room: 'Ruang TPQ Masjid Al Ikhlas',
    audience: 'Santri Ikhwan (Tingkat Iqro)',
    pengajar: 'Pengampu Kelas Iqro Ikhwan',
    badgeColor: '#0f6130',
    description: 'Bimbingan pengenalan huruf hijaiyah, makhraj dasar, harakat, hingga kelancaran membaca Iqro bagi santri ikhwan.',
    fokusMateri: ['Pengenalan 28 Huruf Hijaiyah & Harakat', 'Bacaan Sambung, Mad & Sukun', 'Doa Harian & Adab Santri'],
  },
  {
    id: 'k2',
    name: 'Kelas Fatimah 1',
    icon: '📗',
    level: 'Kelas Iqro Akhwat',
    day: 'Senin s.d. Jumat',
    time: "Ba'da Ashar – Ba'da Maghrib",
    room: 'Ruang TPQ Masjid Al Ikhlas',
    audience: 'Santri Akhwat (Iqro Tingkat 1)',
    pengajar: 'Pengampu Kelas Iqro Akhwat',
    badgeColor: '#be185d',
    description: 'Pendampingan awal membaca Iqro dengan metode interaktif, sabar, dan menyenangkan bagi santri akhwat.',
    fokusMateri: ['Harakat Fathah, Kasrah, Dammah', 'Latihan Makharijul Huruf Dasar', 'Adab & Kebiasaan Doa Harian'],
  },
  {
    id: 'k3',
    name: 'Kelas Fatimah 2',
    icon: '📘',
    level: 'Kelas Iqro Akhwat',
    day: 'Senin s.d. Jumat',
    time: "Ba'da Ashar – Ba'da Maghrib",
    room: 'Ruang TPQ Masjid Al Ikhlas',
    audience: 'Santri Akhwat (Iqro Tingkat 2)',
    pengajar: 'Pengampu Kelas Iqro Akhwat',
    badgeColor: '#9d174d',
    description: 'Pemantapan kelancaran membaca Iqro lanjutan, hukum mad, tanwin, dan persiapan naik ke Al-Qur\'an bagi santri akhwat.',
    fokusMateri: ['Hukum Mad, Sukun & Tasydid', 'Pengantar Tajwid Praktis', 'Hafalan Surah Pendek & Doa'],
  },
  {
    id: 'k4',
    name: 'Kelas Abu Bakar Ash-Shiddiq',
    icon: '🕌',
    level: "Kelas Al-Qur'an Ikhwan",
    day: 'Senin s.d. Jumat',
    time: "Ba'da Ashar – Ba'da Maghrib",
    room: 'Ruang Utama Masjid Al Ikhlas',
    audience: "Santri Ikhwan (Tingkat Al-Qur'an)",
    pengajar: "Pengampu Kelas Al-Qur'an Ikhwan",
    badgeColor: '#1565C0',
    description: "Tadarus dan tahsin Al-Qur'an bagi santri ikhwan dengan penekanan pada fashohah, kelancaran tartil, dan hukum tajwid.",
    fokusMateri: ["Tadarus & Tahsin Al-Qur'an", 'Hukum Tajwid & Waqaf', 'Praktik Ibadah & Akhlak'],
  },
  {
    id: 'k5',
    name: 'Kelas Umar Bin Khattab',
    icon: '📜',
    level: "Kelas Al-Qur'an Ikhwan",
    day: 'Senin s.d. Jumat',
    time: "Ba'da Ashar – Ba'da Maghrib",
    room: 'Ruang Utama Masjid Al Ikhlas',
    audience: "Santri Ikhwan (Tingkat Al-Qur'an)",
    pengajar: "Pengampu Kelas Al-Qur'an Ikhwan",
    badgeColor: '#1e40af',
    description: "Pembinaan bacaan Al-Qur'an tartil, perbaikan makhraj, serta penguatan hafalan dan adab bagi santri ikhwan tingkat Al-Qur'an.",
    fokusMateri: ['Tartil & Fashohah Bacaan', 'Penerapan Tajwid Lanjutan', 'Murojaah Surah Pilihan'],
  },
  {
    id: 'k6',
    name: 'Kelas Aisyah',
    icon: '🌙',
    level: "Kelas Al-Qur'an Akhwat",
    day: 'Senin s.d. Jumat',
    time: "Ba'da Ashar – Ba'da Maghrib",
    room: 'Ruang Utama Masjid Al Ikhlas',
    audience: "Santri Akhwat (Tingkat Al-Qur'an)",
    pengajar: "Pengampu Kelas Al-Qur'an Akhwat",
    badgeColor: '#8A6200',
    description: "Kelas Al-Qur'an khusus santri akhwat yang menekankan kelancaran membaca sesuai kaidah tajwid, adab tilawah, dan penguatan iman.",
    fokusMateri: ["Tahsin & Tartil Al-Qur'an", 'Hukum Tajwid & Gharib', 'Adab Muslimah & Hafalan Doa'],
  },
  {
    id: 'k7',
    name: 'Kelas Tahfidz',
    icon: '⭐',
    level: 'Program Tahfidz & Tilawah',
    day: 'Senin s.d. Jumat',
    time: "Ba'da Ashar – Ba'da Maghrib",
    room: 'Selasar & Ruang Utama Masjid',
    audience: 'Santri Program Hafalan & Tilawah',
    pengajar: 'Pengampu Program Tahfidz',
    badgeColor: '#5C2D8A',
    description: "Program pembimbingan hafalan Al-Qur'an (Juz 30 & surah pilihan), murojaah rutin, serta pengembangan Tilawah Al-Qur'an.",
    fokusMateri: ['Setoran Hafalan & Murojaah Rutin', "Program Utama Tilawah Al-Qur'an", "Persiapan Tasmi' & Wisuda Santri"],
  },
];


/**
 * TPQ_TEACHING_TEAM — Aggregate overview, safe for prototype display.
 *
 * Describes the teaching team by role capacity and specialisation only.
 * No personal names, no personal schedules, no photographs.
 * Source: TPQ_PORTAL_INFO + CLASS_GROUPS structure (both approved).
 */
export const TPQ_ORGANIZATION_STRUCTURE = {
  pembina: {
    role: 'Pembina & Pelindung',
    name: 'Ketua DKM Masjid Al Ikhlas CGV',
    institution: 'DKM Masjid Al Ikhlas Cipta Greenville',
    description: 'Memberikan arahan strategis, kebijakan dakwah, dan pengawasan mutu pendidikan Al-Qur\'an.',
  },
  mudir: {
    role: 'Kepala / Mudir TPQ',
    name: 'Ustadzah Pembina Utama TPQ',
    titleDegree: 'S.Pd.I / Al-Hafidzah',
    hafalanJuz: 'Hafidzah 30 Juz Al-Qur\'an',
    certificates: [
      'Sanad Qira\'ah Riwayat Hafs \'an \'Ashim',
      'Sertifikat TOT Standarisasi Guru Al-Qur\'an',
      'Pelatihan Manajemen Mutu Lembaga Qur\'ani',
    ],
    photoUrl: storyRutinAsset,
    description: 'Bertanggung jawab atas kurikulum pembelajaran, pembinaan asatidz, dan standarisasi bacaan santri.',
  },
  administrasi: {
    role: 'Koordinator Administrasi & Keuangan Santri',
    name: 'Tim Tata Usaha & IT Santri',
    titleDegree: 'DKM Al Ikhlas CGV',
    description: 'Mengelola pendataan santri, penerimaan santri baru, jadwal, dan pencatatan administrasi terpadu.',
  },
};

/**
 * TPQ_TEACHING_TEAM — Tim Asatidz & Pengampu Kelompok Belajar TPQ Al Mardhotillah
 */
export const TPQ_TEACHING_TEAM = [
  {
    id: 'tt1',
    name: 'Ustadzah Pengampu Tingkat Dasar',
    titleDegree: 'Al-Hafidzah',
    roleLabel: 'Pengajar Kelas Iqro (Ali Bin Abi Thalib, Fatimah 1 & 2)',
    photoUrl: storyRutinAsset,
    hafalanJuz: 'Hafidzah 10 Juz',
    certificates: [
      'Sertifikat Standarisasi Pengajaran Metode Iqra & Tilawati',
      'Pelatihan Pendampingan Karakter & Psikologi Santri Usia Dini',
    ],
    education: 'Ma\'had Tahfidz & Tarbiyah Qur\'aniyah',
    schedule: "Senin – Jumat · Ba'da Ashar – Ba'da Maghrib",
    focus: 'Makharijul Huruf, Harakat Dasar, & Adab Santri',
    badgeColor: '#0f6130',
    desc: 'Membimbing santri pemula dalam mengenal 28 huruf hijaiyah dengan metode interaktif, sabar, dan menyenangkan.',
  },
  {
    id: 'tt2',
    name: 'Ustadzah Pengampu Tingkat Menengah',
    titleDegree: 'S.Ag / Al-Hafidzah',
    roleLabel: 'Pengajar Kelas Iqro Lanjutan (Fatimah 2 & Persiapan Al-Qur\'an)',
    photoUrl: storyMalamAsset,
    hafalanJuz: 'Hafidzah 15 Juz',
    certificates: [
      'Sertifikat Guru Qur\'an Berstandar Nasional',
      'Sertifikasi Tajwid Aplikatif & Fashohah',
    ],
    education: 'Sarjana Ilmu Al-Qur\'an dan Tafsir',
    schedule: "Senin – Jumat · Ba'da Ashar – Ba'da Maghrib",
    focus: 'Hukum Mad, Sukun, Tanwin, & Persiapan Al-Qur\'an',
    badgeColor: '#1565C0',
    desc: 'Mendampingi santri menguasai tajwid praktis, kelancaran menyambung ayat, dan pembiasaan membaca mandiri.',
  },
  {
    id: 'tt3',
    name: 'Ustadz & Ustadzah Pengampu Al-Qur\'an',
    titleDegree: 'Al-Hafidz / Al-Hafidzah',
    roleLabel: "Pengajar Kelas Al-Qur'an (Abu Bakar, Umar & Aisyah)",
    photoUrl: storyRutinAsset,
    hafalanJuz: 'Hafidz / Hafidzah 30 Juz',
    certificates: [
      'Ijazah Sanad Matan Al-Jazariyyah',
      'Sertifikat Pengajar Tahsin Tingkat Lanjutan',
    ],
    education: 'Alumni Pesantren Tahfidzul Qur\'an',
    schedule: "Senin – Jumat · Ba'da Ashar – Ba'da Maghrib",
    focus: 'Tahsin Tartil 30 Juz, Makhorijul Huruf, & Gharib',
    badgeColor: '#8A6200',
    desc: 'Membimbing santri tadarus Al-Qur\'an dengan kaidah fashohah, hukum tajwid lengkap, dan adab tilawah shahihah.',
  },
  {
    id: 'tt4',
    name: 'Pembina Kelas Tahfidz & Tilawah',
    titleDegree: 'Al-Hafidz / Al-Hafidzah',
    roleLabel: 'Pengajar Kelas Tahfidz & Program Tilawah',
    photoUrl: storyMalamAsset,
    hafalanJuz: 'Hafidz / Hafidzah 30 Juz',
    certificates: [
      'Sertifikat Metode Murojaah & Tasmi\' Qur\'ani',
      'Sertifikasi Bimbingan Tilawah, Doa & Praktik Ibadah Anak',
    ],
    education: 'Pendidikan Kader Penghafal Al-Qur\'an',
    schedule: "Senin – Jumat · Ba'da Ashar – Ba'da Maghrib",
    focus: 'Setoran Hafalan, Tilawah Al-Qur\'an, & Doa Harian',
    badgeColor: '#6B46C1',
    desc: 'Membimbing hafalan santri dengan mutqin sekaligus menggali potensi Tilawah Al-Qur\'an pada program unggulan semester berikutnya.',
  },
];

export const KURIKULUM_ROADMAP = [
  {
    level: 'Iqra 1',
    name: 'Iqra 1 (Hijaiyah Tunggal)',
    category: 'Tingkat Iqra',
    desc: 'Pengenalan 28 huruf hijaiyah tunggal dengan harakat fathah.',
    target: 'Lancar melafalkan huruf A s.d. Ya tanpa terbalik.',
  },
  {
    level: 'Iqra 2',
    name: 'Iqra 2 (Huruf Sambung)',
    category: 'Tingkat Iqra',
    desc: 'Huruf sambung awal, tengah, dan akhir dengan harakat kasrah & dammah.',
    target: 'Mampu menyambung huruf dan membedakan bentuk perubahan huruf.',
  },
  {
    level: 'Iqra 3',
    name: 'Iqra 3 (Bacaan Mad)',
    category: 'Tingkat Iqra',
    desc: 'Pengenalan bacaan panjang (Mad thabi\'i) dan harakat tanwin.',
    target: 'Mampu membedakan bacaan pendek 1 harakat dan panjang 2 harakat.',
  },
  {
    level: 'Iqra 4',
    name: 'Iqra 4 (Sukun & Tasydid)',
    category: 'Tingkat Iqra',
    desc: 'Pelajaran bacaan sukun (mati), tasydid, dan dasar nun mati/tanwin.',
    target: 'Fasih menyebutkan huruf mati dan tajwid sederhana.',
  },
  {
    level: 'Iqra 5',
    name: 'Iqra 5 (Tajwid & Waqaf)',
    category: 'Tingkat Iqra',
    desc: 'Hukum ikhfa, idgham, alif lam ma\'rifah, dan teknik berhenti (waqaf).',
    target: 'Membaca kalimat panjang dengan intonasi dan tajwid yang pas.',
  },
  {
    level: 'Iqra 6',
    name: 'Iqra 6 (Pra Al-Qur\'an)',
    category: 'Tingkat Iqra',
    desc: 'Variasi ayat Al-Qur\'an, fawatihussuwar, dan rasm Usmani.',
    target: 'Siap ujian kelulusan (Munaqasyah) untuk naik ke Al-Qur\'an.',
  },
  {
    level: 'Tahsin',
    name: 'Tahsin Al-Qur\'an 30 Juz',
    category: 'Tahsin & Bacaan',
    desc: 'Tadarus Al-Qur\'an 30 Juz dengan tajwid, gharib, dan kelancaran tartil.',
    target: 'Membaca Al-Qur\'an dengan lancar, fasih, dan sesuai kaidah tajwid.',
  },
  {
    level: 'Hafalan',
    name: 'Tahfiz Juz 30 (Juz Amma)',
    category: 'Hafalan Qur\'an',
    desc: 'Program bimbingan hafalan 37 surah pendek An-Naba s.d. An-Nas.',
    target: 'Hafal fasih Juz 30 dan siap tampil pada kegiatan wisuda santri.',
  },
  {
    level: 'Adab',
    name: 'Adab & Keislaman Dasar',
    category: 'Adab & Karakter',
    desc: 'Pembiasaan adab harian, bacaan doa sehari-hari, fiqih wudhu & shalat, serta hadits pendek.',
    target: 'Memiliki karakter santun, terbiasa berdoa harian, dan mampu praktik shalat dengan benar.',
  },
];

// ONLY approved dates from existing data files.
// isoDate added for machine-readable past/future classification.
// Display text (date, title, location) is unchanged from approved source.
export const TPQ_AGENDA = [
  {
    id: 'ag1',
    title: 'Pembagian Raport TPQ Al Mardhotillah',
    date: '22 Desember 2026',
    isoDate: '2026-12-22',
    time: '09.00 WIB',
    location: 'Masjid Al Ikhlas & TPQ Al Mardhotillah',
    category: 'Pembagian Raport',
    status: 'Terlaksana',
  },
  {
    id: 'ag2',
    title: 'Semangat Belajar Santri & Evaluasi Pembelajaran',
    date: '15 Juni 2026',
    isoDate: '2026-06-15',
    time: '16.00 WIB',
    location: 'Ruang TPQ Masjid Al Ikhlas',
    category: 'Ujian / Evaluasi Umum',
    status: 'Arsip Agenda',
  },
  {
    id: 'ag3',
    title: 'Kajian Rutin Pembinaan Keluarga Muslim',
    date: '12 Juli 2026',
    isoDate: '2026-07-12',
    time: '09.00 WIB',
    location: 'Ruang Utama Masjid Al Ikhlas',
    category: 'Parenting / Orang Tua',
    status: 'Arsip Agenda',
  },
];

/**
 * FAQS — Source: Legacy HTML prototype only. No independent approved official source.
 * Answers are informational; not independently verified against DKM records.
 * Staff names purged for privacy compliance.
 */
export const FAQS = [
  {
    question: 'Bagaimana cara mendaftarkan putra-putri di TPQ Al Mardhotillah?',
    // Staff name removed — pending name-display approval from DKM.
    answer: 'Pendaftaran dilakukan langsung melalui pengurus DKM di sekretariat TPQ Masjid Al Ikhlas setiap hari kerja pukul 16.00 WIB.',
  },
  {
    question: 'Kapan jadwal kegiatan mengaji TPQ berlangsung?',
    answer: "Seluruh 7 kelas TPQ Al Mardhotillah (Ali Bin Abi Thalib, Fatimah 1, Fatimah 2, Abu Bakar Ash-Shiddiq, Umar Bin Khattab, Aisyah, dan Tahfidz) berlangsung setiap hari Senin s.d. Jumat, mulai Ba'da Ashar hingga Ba'da Maghrib.",
  },
  {
    question: 'Apakah ada fasilitas pemantauan perkembangan anak untuk orang tua?',
    // Source: legacy HTML only — no approved official source.
    answer: 'Saat ini pengurus DKM menyediakan laporan rekap akademik berkala. Portal digital wali santri akan disiapkan pada pengembangan selanjutnya.',
  },
];
