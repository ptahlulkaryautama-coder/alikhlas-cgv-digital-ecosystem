export const kajianFlyers = {
  alFurqan: new URL('../assets/kajian/flyer-al-furqan.jpg', import.meta.url).href,
  alAdabAlMufrad: new URL('../assets/kajian/flyer-al-adab-al-mufrad.jpg', import.meta.url).href,
  bahasaArabAlMuyassar: new URL('../assets/kajian/flyer-bahasa-arab-almuyassar.jpg', import.meta.url).href,
  bahasaArabDurusulLughoh: new URL('../assets/kajian/flyer-bahasa-arab-durusul-lughoh.jpg', import.meta.url).href,
  adDaaWadDawaa: new URL('../assets/kajian/flyer-ad-daa-wad-dawaa.jpg', import.meta.url).href,
  parentingAnak: new URL('../assets/kajian/flyer-parenting-anak.jpg', import.meta.url).href,
  kajianKesehatan: new URL('../assets/kajian/flyer-kajian-kesehatan.jpg', import.meta.url).href,
  tahsinMuslimah: new URL('../assets/kajian/flyer-tahsin-muslimah.jpg', import.meta.url).href,
  kajianMuslimah: new URL('../assets/kajian/flyer-kajian-muslimah.jpg', import.meta.url).href,
};

export const kajianDetails = {
  alFurqan: {
    bookTitle: "Kitab Al-Furqan Min Qasas Al-Qur'an",
    bookAuthor: 'Abu Islam, Sholih bin Thoha Abdul Wahid',
    summary:
      "Kumpulan tadabbur kisah-kisah pilihan dalam Al-Qur'an yang ditulis dengan gaya naratif jernih dan berpegang pada riwayat shahih. Kitab ini membantu pembaca membedakan kebenaran dari kebatilan melalui perjalanan para nabi, orang-orang shalih, dan umat terdahulu.",
    topics: [
      "Kisah para nabi dan keteguhan tauhid dalam menghadapi ujian",
      "Hikmah dari peristiwa umat terdahulu sebagai cermin kehidupan modern",
      "Pelurusan riwayat Israiliyyat dengan pendekatan dalil yang shahih",
      "Pelajaran kesabaran, tawakkal, dan akhlak mulia dalam keluarga",
    ],
    tags: ['Kisah Al-Qur\'an', 'Tadabbur', 'Ibrah Iman'],
    audienceNote: 'Cocok untuk jamaah umum dan ikhwan yang ingin mendalami hikmah kisah Al-Qur\'an dengan bahasa yang mudah diikuti.',
  },
  alAdabAlMufrad: {
    bookTitle: 'Kitab Al-Adab Al-Mufrad',
    bookAuthor: "Imam Muhammad bin Isma'il Al-Bukhari رحمه الله (194–256 H)",
    summary:
      "Karya monumental Imam Al-Bukhari yang secara khusus menghimpun lebih dari 1.300 hadits dan atsar seputar adab, akhlak, serta etika muamalah seorang muslim. Berbeda dari Shahih Al-Bukhari yang membahas hukum secara luas, kitab ini fokus membimbing keindahan perilaku sehari-hari.",
    topics: [
      'Birrul walidain: kewajiban berbakti dan berlemah lembut kepada orang tua',
      'Silaturahim, menjaga hak kerabat, dan memuliakan tetangga',
      'Adab terhadap anak, istri, tamu, serta saudara sesama muslim',
      'Menjaga lisan, menjauhi ghibah, amarah, dan sikap merendahkan orang lain',
      'Kumpulan zikir, doa harian, dan teladan kasih sayang Rasulullah ﷺ',
    ],
    tags: ['Birrul Walidain', 'Adab Tetangga', 'Akhlak Harian'],
    audienceNote: 'Sangat cocok bagi jamaah pemula maupun berkeluarga yang ingin membenahi adab harian sesuai tuntunan Nabi ﷺ.',
  },
  bahasaArabAlMuyassar: {
    bookTitle: 'Kitab Al-Muyassar fii Ilmin Nahwi',
    bookAuthor: 'Ustadz Aceng Zakaria رحمه الله',
    summary:
      'Buku panduan ilmu Nahwu (tata bahasa Arab) karya ulama Indonesia yang disusun sangat ringkas, bertahap, dan praktis. Dirancang khusus agar pelajar non-Arab mudah memahami struktur kalimat serta perubahan harakat akhir kata dalam teks Al-Qur\'an dan hadits.',
    topics: [
      'Pengenalan tiga jenis kata: Isim, Fi\'il, dan Huruf',
      'Tanda-tanda i\'rab (rafa\', nashab, jar, jazm) dengan contoh sederhana',
      'Susunan kalimat dasar: Mubtada\'-Khabar dan Fi\'il-Fa\'il',
      'Latihan bertahap membaca kalimat Arab tanpa harakat (kitab gundul)',
    ],
    tags: ['Ilmu Nahwu', 'Tata Bahasa', 'Pemula'],
    audienceNote: 'Ideal bagi peserta dari nol yang ingin memahami kaidah struktur bahasa Arab secara sistematis dan terarah.',
  },
  bahasaArabDurusulLughoh: {
    bookTitle: "Kitab Durusul Lughoh Al-'Arabiyyah",
    bookAuthor: 'Dr. V. Abdurrahim رحمه الله (Kurikulum Univ. Islam Madinah)',
    summary:
      "Seri pembelajaran bahasa Arab yang digunakan secara luas di berbagai belahan dunia untuk penutur non-Arab. Materi disajikan melalui dialog pendek dan contoh kalimat harian sehingga peserta sekaligus menguasai kosakata, tata bahasa, dan kepekaan membaca.",
    topics: [
      'Kosakata harian dan pola kalimat tanya-jawab sederhana',
      'Penggunaan kata tunjuk (isim isyarah), kata ganti (dhamir), dan huruf jar',
      'Penerapan langsung kaidah Nahwu & Sharaf dalam percakapan',
      'Latihan bertahap untuk memahami bacaan shalat dan ayat-ayat Al-Qur\'an',
    ],
    tags: ['Kosakata Arab', 'Percakapan', 'Kurikulum Madinah'],
    audienceNote: 'Ramah pemula tanpa latar belakang pesantren — cukup membawa buku catatan dan komitmen hadir pekanan.',
  },
  tahsinMuslimah: {
    bookTitle: "Modul Tahsin Al-Qur'an — Mulai dari Nol",
    bookAuthor: "Bimbingan Ustadzah Zulfa حفظها الله",
    summary:
      "Kelas praktik perbaikan bacaan Al-Qur'an khusus muslimah yang dimulai dari dasar. Peserta dibimbing perlahan dan sabar agar mampu mengucapkan huruf hijaiyah sesuai makhrajnya serta membaca ayat dengan tartil dan benar.",
    topics: [
      'Pengenalan dan latihan makharijul huruf (tempat keluarnya huruf)',
      'Sifat-sifat huruf dasar dan perbaikan kesalahan umum (lahn)',
      'Hukum nun sukun, tanwin, mim sukun, dan hukum mad (panjang-pendek)',
      'Praktik talaqqi dan koreksi bacaan surah-surah pendek secara langsung',
    ],
    tags: ['Makhraj', 'Tajwid Dasar', 'Praktik Talaqqi'],
    audienceNote: 'Khusus muslimah/ummahat segala usia, termasuk yang benar-benar ingin belajar memperbaiki bacaan dari awal.',
  },
  kajianMuslimah: {
    bookTitle: 'Seri Kajian Tematik Muslimah CGV',
    bookAuthor: 'Majelis Taklim Al Ikhlas · Asatidz Bergantian',
    summary:
      "Forum ilmu rutin muslimah Cipta Greenville dan sekitarnya yang mengangkat tema praktis seputar ibadah harian, fikih wanita, serta keteladanan muslimah. Contoh edisi Sabtu, 5 Desember 2026: \"Tips Khusyu' dalam Sholat\" bersama Ustadz Fikri Alhamdi, BA.",
    topics: [
      "Peningkatan kualitas ibadah harian (seperti kekhusyu'an dalam sholat)",
      'Fikih wanita, thaharah, dan adab muslimah dalam kehidupan bermasyarakat',
      'Peran muslimah dalam menjaga keharmonisan rumah tangga Islami',
      'Kisah keteladanan para shahabiyah dan ulama perempuan terdahulu',
    ],
    tags: ['Fikih Wanita', 'Ibadah Harian', 'Ukhuwah'],
    audienceNote: 'Terbuka untuk seluruh muslimah warga Cipta Greenville dan perumahan sekitar.',
  },
  adDaaWadDawaa: {
    bookTitle: 'Kitab Ad-Daa-Wad-Dawaa (Al-Jawab Al-Kafi)',
    bookAuthor: 'Imam Ibnu Qayyim Al-Jauziyyah رحمه الله (691–751 H)',
    summary:
      "Salah satu kitab tazkiyatun nafs (penyucian jiwa) paling mendalam dalam khazanah Islam. Disusun oleh Imam Ibnu Qayyim sebagai jawaban komprehensif bagi orang yang terbelenggu ujian dan maksiat, membedah akar penyakit hati sekaligus resep kesembuhannya dari Al-Qur'an dan Sunnah.",
    topics: [
      'Akar munculnya penyakit hati (kelalaian, syahwat, syubhat, dan cinta dunia)',
      'Dampak nyata dosa dan maksiat terhadap ketenangan jiwa serta rumah tangga',
      'Keagungan doa, taubat nasuha, dan zikir sebagai terapi penyembuh hati',
      'Bahaya menunda taubat dan pentingnya memilih lingkungan yang shalih',
      'Menumbuhkan rasa harap (raja\'), takut (khauf), dan cinta kepada Allah',
    ],
    tags: ['Tazkiyatun Nafs', 'Obat Hati', 'Taubat & Doa'],
    audienceNote: 'Kajian umum ummahat yang menyejukkan hati, sangat relevan bagi muslimah yang ingin merawat ketenangan batin dan keluarga.',
  },
  parentingAnak: {
    bookTitle: 'Dauroh Anak Sholeh & Seri Parenting Anak',
    bookAuthor: 'Ustadz Akzar Abu Alyasa & Tim Asatidz Parenting',
    summary:
      "Program pembinaan keluarga bulanan yang menggabungkan nasihat parenting bagi orang tua dan dauroh interaktif bagi anak-anak. Tema edisi 20 Desember 2026: \"Tiada Satupun Tersembunyi\" — menanamkan kesadaran iman (muraqabah) bahwa Allah selalu mengawasi setiap langkah.",
    topics: [
      'Menanamkan aqidah dan sifat muraqabah (merasa diawasi Allah) sejak dini',
      'Membangun kejujuran dan tanggung jawab anak dari dalam hati',
      'Strategi komunikasi hangat antara orang tua dan anak di era digital',
      'Pembiasaan adab, doa harian, dan kegiatan interaktif berhadiah bagi anak',
    ],
    tags: ['Parenting Islami', 'Muraqabah', 'Dauroh Anak'],
    audienceNote: 'Direkomendasikan untuk orang tua beserta putra-putrinya setiap Ahad pekan ke-3 pukul 09:30 – 11:00 WIB.',
  },
  kajianKesehatan: {
    bookTitle: 'Kajian Tematik & Kesehatan Keluarga',
    bookAuthor: 'Asatidz & Narasumber Medis (Edisi: Dr. Rinta Maulina, Sp.OG)',
    summary:
      "Ruang edukasi berkala di slot Ahad pagi/sore tentatif yang menghadirkan pembahasan tematik momentum dan kesehatan berbasis ilmu medis selaras nilai Islam. Edisi 06 Desember 2026 bertajuk \"Investasi Hidup Sehat dan Bugar: Ibadah Maksimal, Rumah Tangga Bahagia\".",
    topics: [
      'Menjaga kesehatan tubuh sebagai amanah dan penunjang kekhusyu\'an ibadah',
      'Pola makan seimbang, aktivitas fisik ringan, dan manajemen stres keluarga',
      'Edukasi kesehatan wanita dan ibu untuk ketahanan rumah tangga',
      'Kajian tematik momentum hari besar Islam (Ramadhan, Dzulhijjah, dll.)',
    ],
    tags: ['Kesehatan Ibu', 'Gaya Hidup Sehat', 'Momentum'],
    audienceNote: 'Terbuka untuk ummahat dan jamaah umum; jadwal setiap edisi diumumkan melalui kanal resmi DKM & MT.',
  },
};

export const kajianGalleryPhotos = {
  tahsin1: new URL('../assets/kajian/gallery-tahsin-1.jpg', import.meta.url).href,
  bahasaArab1: new URL('../assets/kajian/gallery-bahasa-arab-1.jpg', import.meta.url).href,
  bahasaArab2: new URL('../assets/kajian/gallery-bahasa-arab-2.jpg', import.meta.url).href,
  bahasaArab3: new URL('../assets/kajian/gallery-bahasa-arab-3.jpg', import.meta.url).href,
  muslimah1: new URL('../assets/kajian/gallery-muslimah-1.jpg', import.meta.url).href,
  muslimah2: new URL('../assets/kajian/gallery-muslimah-2.jpg', import.meta.url).href,
  kesehatan1: new URL('../assets/kajian/gallery-kesehatan-1.jpg', import.meta.url).href,
};

const bahasaArabGallery = [
  { src: kajianGalleryPhotos.bahasaArab1, caption: 'Peserta menyimak kitab Bahasa Arab Dasar' },
  { src: kajianGalleryPhotos.bahasaArab2, caption: 'Suasana belajar bersama Ust. Abduh Arrosyad' },
  { src: kajianGalleryPhotos.bahasaArab3, caption: 'Diskusi & latihan membaca kitab Bahasa Arab' },
];

export const kajianGalleries = {
  tahsinMuslimah: [
    { src: kajianGalleryPhotos.tahsin1, caption: 'Suasana Kelas Tahsin Muslimah' },
  ],
  bahasaArabAlMuyassar: bahasaArabGallery,
  bahasaArabDurusulLughoh: bahasaArabGallery,
  kajianMuslimah: [
    { src: kajianGalleryPhotos.muslimah1, caption: 'Suasana Kajian Muslimah CGV' },
    { src: kajianGalleryPhotos.muslimah2, caption: 'Jamaah muslimah menyimak kajian rutin Sabtu sore' },
  ],
  kajianKesehatan: [
    { src: kajianGalleryPhotos.kesehatan1, caption: 'Dokumentasi Kajian Ummahat Tematik bersama Dr. Rinta Maulina, Sp.OG' },
  ],
};
