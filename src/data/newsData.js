import { kajianFlyers, kajianGalleryPhotos } from './kajianAssets.js';

const storyMalamUrl = new URL('../assets/cerita-kajian-malam.jpg', import.meta.url).href;
const storyRutinUrl = new URL('../assets/cerita-kajian-rutin.jpg', import.meta.url).href;
const ramadhanBannerUrl = new URL('../assets/media/ramadhan-1448h-banner.jpg', import.meta.url).href;
const ramadhanRabUrl = new URL('../assets/media/ramadhan-1448h-rab.jpg', import.meta.url).href;
// The news preview uses the lightweight portrait crop; the 2.5 MB desktop hero
// is reserved for the page hero and is too slow for below-the-fold cards.
const heroUrl = new URL('../assets/hero-mobile.png', import.meta.url).href;

export const newsArticles = [
  {
    id: 13,
    title: 'Semarak Ramadhan 1448 H: Ramadhan Milik Kita, Mari Ambil Bagian dalam Kebaikan',
    slug: 'semarak-ramadhan-1448h-masjid-al-ikhlas-cgv',
    category: 'Ramadhan',
    date: '24 Desember 2026',
    author: 'DKM Masjid Al Ikhlas CGV',
    image: ramadhanBannerUrl,
    coverImage: ramadhanBannerUrl,
    galleryImages: [ramadhanBannerUrl, ramadhanRabUrl],
    status: 'Siap publik',
    visibility: 'Publik',
    excerpt: 'DKM Masjid Al Ikhlas Cipta Greenville mengajak seluruh warga muslim mendoakan, mendukung, dan mengambil bagian aktif dalam menyemarakkan Ramadhan 1448 H dengan 6 program kebaikan dan kebutuhan anggaran Rp 95.700.000.',
    relatedProgramSlug: '',
    relatedAgendaSlug: '',
    ctaLabel: 'Salurkan Infaq Ramadhan 1448 H',
    ctaHref: '/donasi',
    seoTitle: 'Semarak Ramadhan 1448 H — Masjid Al Ikhlas Cipta Greenville Batam',
    seoDescription: 'Ajakan doa, dukungan, dan partisipasi warga muslim dalam Program Infaq & Semarak Ramadhan 1448 H Masjid Al Ikhlas CGV (Kebutuhan dana Rp 95.700.000).',
    tags: ['Ramadhan 1448H', 'Infaq Ramadhan', 'DKM Al Ikhlas'],
    body: `
Assalamu'alaikum warahmatullahi wabarakatuh,

Bapak, Ibu, dan seluruh warga muslim Perumahan Cipta Greenville yang dirahmati Allah, tidak lama lagi bulan suci yang kita rindukan akan kembali menyapa. Dengan penuh syukur, DKM Masjid Al Ikhlas Cipta Greenville mengajak seluruh jamaah menyemarakkan Ramadhan 1448 H dengan tema **"Ramadhan Milik Kita, Mari Ambil Bagian dalam Kebaikan."**

## Mari Berperan Aktif di Ramadhan 1448 H

Ramadhan adalah milik kita bersama — tempat setiap keluarga merasakan hangatnya shaf shalat berjamaah, syahdunya Tarawih, dan indahnya berbagi. Kami memohon doa serta mengajak Bapak dan Ibu ambil bagian melalui:

• Doa & Kehadiran: Mendoakan kelancaran seluruh rangkaian ibadah serta meramaikan shalat berjamaah, Tarawih, kajian, dan i'tikaf bersama keluarga.
• Relawan & Kebersamaan: Bergabung membantu persiapan buka puasa, takjil, dan kepanitiaan Ramadhan di lingkungan kita.
• Infaq & Sedekah Jariyah: Menyisihkan sebagian rezeki terbaik untuk mendukung operasional ibadah dan santunan warga.

## 6 Program Utama & Kebutuhan Dana (Rp 95.700.000)

Agar amanah dikelola secara transparan dan tepat sasaran, berikut ringkasan 6 program Ramadhan dengan total kebutuhan anggaran **Rp 95.700.000** (rincian lengkap 14 pos anggaran tersedia pada poster RAB di bawah):

• Buka Puasa Bersama & Iftar Harian: 60 nasi kotak/hari (30 hari), 40 porsi takjil/hari (kurma, kue, air mineral), dan buka puasa bersama 150 porsi warga muslim.
• Kajian & Ceramah Ramadhan: Bisyaroh penceramah kultum ba'da Isya sebelum Tarawih (6 pertemuan) dan kultum ba'da Subuh setiap Ahad (4 pertemuan).
• Kegiatan Sahur & I'tikaf: Sahur i'tikaf 10 malam terakhir untuk 80 jamaah serta makan sahur imam Tarawih selama 30 hari.
• Kebutuhan Imam & Penceramah: Bisyaroh imam Tarawih serta THR bagi Imam Masjid I, Imam Masjid II, dan Imam Tarawih.
• Kegiatan Idul Fitri: Imam & khatib salat Idul Fitri serta ramah tamah warga setelah salat.
• Santunan Idul Fitri: Alokasi **Rp 10.000.000** bagi warga muslim yang membutuhkan di lingkungan kita.

## Kanal Resmi Infaq, Sedekah & Donasi

Setiap kontribusi, sekecil apa pun, sangat berarti untuk menghadirkan Ramadhan yang penuh berkah bagi seluruh jamaah:

• Transfer Bank: **BSI 1500600069** a.n. Masjid AL IKHLAS CGV
• Scan QRIS: **MASJID AL IKHLAS CGV** (NMID: ID1024337942592)
• Konfirmasi via WhatsApp: **+62 811-170-014** (Bambang S. — Bendahara DKM)

Mohon sertakan keterangan **"Infaq Ramadhan 1448H"** saat transfer atau kirimkan bukti transfer kepada Bapak Bambang S. agar tercatat rapi dalam laporan kas DKM yang terbuka untuk seluruh jamaah.

Jazakumullahu khairan katsiran atas doa, perhatian, dan keikhlasan seluruh warga. Semoga Allah Subhanahu wa Ta'ala melapangkan rezeki, memberkahi keluarga, serta menyampaikan usia kita pada Ramadhan 1448 H dalam iman, sehat, dan keberkahan. Aamiin ya Rabbal 'alamin.

Wassalamu'alaikum warahmatullahi wabarakatuh.
    `,
    relatedSlugs: [
      'jadwal-lengkap-kajian-rutin-masjid-al-ikhlas-cgv',
      'kajian-kitab-al-furqan-dan-al-adab-al-mufrad',
    ],
  },
  {
    id: 7,
    title: 'Jadwal Lengkap Kajian Rutin & Kelas Belajar Masjid Al Ikhlas Cipta Greenville',
    slug: 'jadwal-lengkap-kajian-rutin-masjid-al-ikhlas-cgv',
    category: 'Kajian',
    date: '24 Desember 2026',
    author: 'DKM & MT Al Ikhlas CGV',
    image: kajianFlyers.alFurqan,
    coverImage: kajianFlyers.alFurqan,
    galleryImages: [
      kajianFlyers.alFurqan,
      kajianFlyers.alAdabAlMufrad,
      kajianFlyers.bahasaArabAlMuyassar,
      kajianFlyers.bahasaArabDurusulLughoh,
      kajianFlyers.tahsinMuslimah,
      kajianFlyers.kajianMuslimah,
      kajianFlyers.adDaaWadDawaa,
      kajianFlyers.parentingAnak,
      kajianFlyers.kajianKesehatan,
    ],
    status: 'Siap publik',
    visibility: 'Publik',
    excerpt: 'Daftar resmi 9 kajian rutin dan kelas belajar — mulai dari kajian kitab, Bahasa Arab dari nol, tahsin ummahat, parenting anak, hingga kajian kesehatan keluarga.',
    relatedProgramSlug: 'kajian-rutin',
    relatedAgendaSlug: '',
    ctaLabel: 'Lihat Semua Jadwal Kajian',
    ctaHref: '/program',
    seoTitle: 'Jadwal Lengkap Kajian Rutin Masjid Al Ikhlas Cipta Greenville',
    seoDescription: 'Jadwal resmi kajian kitab, kelas Bahasa Arab, tahsin ummahat, kajian muslimah, parenting anak, dan kajian tematik di Masjid Al Ikhlas CGV Batam.',
    tags: ['Kajian', 'Jadwal Rutin', 'Majelis Taklim'],
    body: `
      Alhamdulillah, Dewan Kemakmuran Masjid (DKM) bersama Majelis Taklim Al Ikhlas Cipta Greenville terus berikhtiar menghadirkan ruang belajar agama yang terstruktur, ramah pemula, dan terbuka bagi seluruh lapisan warga perumahan.

      Berikut ringkasan jadwal resmi 9 kajian rutin dan kelas belajar yang aktif berjalan di Masjid Al Ikhlas CGV Tembesi, Batam:

      1. Setiap Senin ba'da Maghrib — Kajian Kitab "Al-Furqan Min Qasas Al-Qur'an" (karya Abu Islam, Sholih bin Thoha Abdul Wahid) bersama Ustadz Abduh Arrosyad, BA حفظه الله.
      2. Setiap Rabu ba'da Isya — Belajar Bahasa Arab Dasar kitab "Al-Muyassar fii Ilmin Nahwi" bersama Ustadz Abduh Arrosyad, BA حفظه الله.
      3. Setiap Kamis ba'da Maghrib — Kajian Kitab "Al-Adab Al-Mufrad" karya Imam Al-Bukhari bersama Ustadz Abduh Arrosyad, BA حفظه الله.
      4. Setiap Sabtu (pekan 1 & 3) ba'da Ashar — Kajian Muslimah CGV & sekitarnya bersama Asatidz bergantian.
      5. Setiap Sabtu (pekan 2 & 4) ba'da Ashar — Belajar Tahsin Al-Qur'an mulai dari nol bersama Ustadzah Zulfa حفظها الله.
      6. Setiap Ahad ba'da Shubuh — Belajar Bahasa Arab Dasar kitab "Durusul Lughoh Al-'Arabiyyah" bersama Ustadz Abduh Arrosyad, BA حفظه الله.
      7. Setiap Ahad (pekan 2 & 4) pukul 09:30 – 11:00 WIB — Kajian Umum Ummahat kitab "Ad-Daa-Wad-Dawaa" (Penyakit-Penyakit Hati & Obatnya) bersama Ustadz Wildan Siregar حفظه الله.
      8. Setiap Ahad (pekan 3) pukul 09:30 – 11:00 WIB — Dauroh Anak Sholeh & Sholehah seri Parenting Anak bersama Ustadz Akzar Abu Alyasa dan tim asatidz parenting.
      9. Tentatif (Ahad pagi / sore) — Kajian Tematik & Kajian Kesehatan keluarga bersama asatidz dan narasumber tamu yang diumumkan secara berkala.

      Seluruh kegiatan terbuka untuk umum dan tidak dipungut biaya. Mari ajak keluarga, pasangan, dan tetangga terdekat untuk memakmurkan majelis ilmu di lingkungan kita. Jadwal sewaktu-waktu dapat menyesuaikan kebijakan DKM dan ketersediaan narasumber; informasi terbaru selalu dibagikan melalui kanal resmi Masjid Al Ikhlas CGV.
    `,
    relatedSlugs: [
      'kajian-kitab-al-furqan-dan-al-adab-al-mufrad',
      'kelas-bahasa-arab-dasar-al-muyassar-dan-durusul-lughoh',
      'kajian-ummahat-ad-daa-wad-dawaa-dan-tahsin-muslimah',
    ],
  },
  {
    id: 8,
    title: "Meneladani Kisah Al-Qur'an & Akhlak Mulia: Kajian Kitab Rutin Senin dan Kamis",
    slug: 'kajian-kitab-al-furqan-dan-al-adab-al-mufrad',
    category: 'Kajian',
    date: '22 Desember 2026',
    author: 'Bidang Dakwah DKM',
    image: kajianFlyers.alAdabAlMufrad,
    coverImage: kajianFlyers.alAdabAlMufrad,
    galleryImages: [kajianFlyers.alAdabAlMufrad, kajianFlyers.alFurqan],
    status: 'Siap publik',
    visibility: 'Publik',
    excerpt: "Dua kajian kitab pegangan rutin setiap Senin dan Kamis ba'da Maghrib bersama Ustadz Abduh Arrosyad, BA — memadukan tadabbur kisah Al-Qur'an dan adab Nabawi.",
    relatedProgramSlug: 'kajian-kitab',
    relatedAgendaSlug: '',
    ctaLabel: 'Lihat Jadwal Kajian',
    ctaHref: '/program',
    seoTitle: "Kajian Kitab Al-Furqan & Al-Adab Al-Mufrad — Masjid Al Ikhlas CGV",
    seoDescription: "Jadwal kajian kitab rutin Senin dan Kamis ba'da Maghrib bersama Ustadz Abduh Arrosyad, BA di Masjid Al Ikhlas Cipta Greenville.",
    tags: ['Kajian Kitab', 'Al-Furqan', 'Al-Adab Al-Mufrad'],
    body: `
      Untuk menghidupkan malam-malam pekanan jamaah dengan ilmu yang menyentuh iman sekaligus membimbing perilaku harian, Masjid Al Ikhlas Cipta Greenville menyelenggarakan dua kajian kitab berseri bersama Ustadz Abduh Arrosyad, BA حفظه الله setiap ba'da Maghrib.

      RINGKASAN KITAB 1 — "Al-Furqan Min Qasas Al-Qur'an" (Setiap Senin, Ba'da Maghrib)
      Penulis: Abu Islam, Sholih bin Thoha Abdul Wahid.
      Kitab ini menghimpun kisah-kisah pilihan dalam Al-Qur'an dengan gaya naratif yang jernih dan berpegang pada riwayat shahih (menjauhi cerita Israiliyyat yang lemah). Pokok bahasannya meliputi keteguhan tauhid para nabi, hikmah peristiwa umat terdahulu sebagai cermin kehidupan modern, serta teladan kesabaran, tawakkal, dan akhlak mulia dalam keluarga.

      RINGKASAN KITAB 2 — "Al-Adab Al-Mufrad" (Setiap Kamis, Ba'da Maghrib)
      Penulis: Imam Muhammad bin Isma'il Al-Bukhari رحمه الله (194–256 H).
      Berbeda dari Shahih Al-Bukhari yang menghimpun berbagai bab hukum dan akidah secara luas, Al-Adab Al-Mufrad disusun secara khusus memuat lebih dari 1.300 hadits dan atsar seputar adab, akhlak, serta etika muamalah seorang muslim. Bab-bab intinya mencakup:
      • Birrul Walidain: kewajiban berbakti dan berlemah lembut kepada kedua orang tua.
      • Silaturahim & Tetangga: menjaga hak kerabat, memuliakan tamu, dan berbuat baik kepada tetangga.
      • Adab Keluarga & Sosial: menyayangi anak, menjaga kehormatan saudara, dan membantu sesama.
      • Akhlak Lisan & Hati: menjauhi ghibah, menjaga amarah, serta doa dan zikir harian Rasulullah ﷺ.

      Kedua kajian ini terbuka untuk umum dan dirancang agar nyaman diikuti baik oleh jamaah pemula maupun yang sudah terbiasa mengikuti kajian kitab. "Barang siapa yang dikehendaki Allah kebaikan baginya, maka Allah akan memahamkannya dalam urusan agama." (HR. Bukhari & Muslim).
    `,
    relatedSlugs: [
      'jadwal-lengkap-kajian-rutin-masjid-al-ikhlas-cgv',
      'kelas-bahasa-arab-dasar-al-muyassar-dan-durusul-lughoh',
    ],
  },
  {
    id: 9,
    title: 'Belajar Bahasa Arab dari Nol: Kelas Al-Muyassar & Durusul Lughoh Bersama Ust. Abduh Arrosyad',
    slug: 'kelas-bahasa-arab-dasar-al-muyassar-dan-durusul-lughoh',
    category: 'Kajian',
    date: '21 Desember 2026',
    author: 'Bidang Dakwah DKM',
    image: kajianFlyers.bahasaArabDurusulLughoh,
    coverImage: kajianFlyers.bahasaArabDurusulLughoh,
    galleryImages: [
      kajianFlyers.bahasaArabDurusulLughoh,
      kajianFlyers.bahasaArabAlMuyassar,
      kajianGalleryPhotos.bahasaArab1,
      kajianGalleryPhotos.bahasaArab2,
      kajianGalleryPhotos.bahasaArab3,
    ],
    status: 'Siap publik',
    visibility: 'Publik',
    excerpt: "Dua sesi kelas Bahasa Arab dasar setiap pekan — Rabu ba'da Isya (Al-Muyassar fii Ilmin Nahwi) dan Ahad ba'da Shubuh (Durusul Lughoh Al-'Arabiyyah).",
    relatedProgramSlug: 'bahasa-arab',
    relatedAgendaSlug: '',
    ctaLabel: 'Lihat Jadwal Kelas',
    ctaHref: '/program',
    seoTitle: 'Kelas Bahasa Arab Dasar Masjid Al Ikhlas CGV',
    seoDescription: "Belajar Bahasa Arab mulai dari nol menggunakan kitab Al-Muyassar dan Durusul Lughoh bersama Ustadz Abduh Arrosyad, BA.",
    tags: ['Bahasa Arab', 'Al-Muyassar', 'Durusul Lughoh'],
    body: `
      Memahami bacaan shalat dan ayat-ayat Al-Qur'an langsung dari bahasanya adalah impian banyak kaum muslimin. Untuk menjawab kebutuhan tersebut, Masjid Al Ikhlas Cipta Greenville membuka dua sesi kelas Bahasa Arab Dasar yang saling melengkapi bersama Ustadz Abduh Arrosyad, BA حفظه الله.

      SESI 1 — "Al-Muyassar fii Ilmin Nahwi" (Setiap Rabu, Ba'da Isya)
      Penulis: Ustadz Aceng Zakaria رحمه الله.
      Kitab Nahwu praktis karya ulama Indonesia ini terkenal ringkas, bertahap, dan sangat ramah bagi pelajar non-Arab. Materi berfokus pada fondasi tata bahasa Arab — pengenalan Isim, Fi'il, dan Huruf; tanda-tanda i'rab (rafa', nashab, jar, jazm); hingga struktur kalimat dasar (Mubtada'-Khabar dan Fi'il-Fa'il) — sebagai bekal membaca teks Arab dan memahami susunan ayat.

      SESI 2 — "Durusul Lughoh Al-'Arabiyyah" (Setiap Ahad, Ba'da Shubuh)
      Penulis: Dr. V. Abdurrahim رحمه الله (Kurikulum Universitas Islam Madinah).
      Kitab rujukan internasional ini memadukan pengenalan kosakata, pola percakapan sehari-hari, serta praktik langsung kaidah Nahwu-Sharaf dalam dialog pendek. Sangat cocok bagi pemula yang belum pernah belajar di pesantren karena setiap pelajaran disusun perlahan dari kata paling sederhana.

      Kedua sesi terbuka untuk umum tanpa syarat latar belakang pendidikan sebelumnya. Jamaah cukup membawa kitab panduan (atau buku catatan) dan niat tulus untuk istiqamah pekan demi pekan.
    `,
    relatedSlugs: [
      'jadwal-lengkap-kajian-rutin-masjid-al-ikhlas-cgv',
      'kajian-kitab-al-furqan-dan-al-adab-al-mufrad',
    ],
  },
  {
    id: 10,
    title: 'Dauroh Anak Sholeh & Seri Parenting: Menanamkan Kesadaran "Tiada Satupun Tersembunyi"',
    slug: 'dauroh-anak-sholeh-seri-parenting-tiada-satupun-tersembunyi',
    category: 'Kajian',
    date: '20 Desember 2026',
    author: 'MT Al Ikhlas CGV',
    image: kajianFlyers.parentingAnak,
    coverImage: kajianFlyers.parentingAnak,
    galleryImages: [kajianFlyers.parentingAnak],
    status: 'Siap publik',
    visibility: 'Publik',
    excerpt: 'Seri Parenting Anak dan Dauroh Anak Sholeh & Sholehah rutin setiap Ahad pekan ke-3 pukul 09:30 – 11:00 WIB bersama Ustadz Akzar Abu Alyasa.',
    relatedProgramSlug: 'parenting-anak',
    relatedAgendaSlug: '',
    ctaLabel: 'Lihat Jadwal Keluarga',
    ctaHref: '/program',
    seoTitle: 'Dauroh Anak Sholeh & Seri Parenting — Masjid Al Ikhlas CGV',
    seoDescription: 'Kegiatan Dauroh Anak Sholeh & Sholehah seri parenting anak bersama Ustadz Akzar Abu Alyasa di Masjid Al Ikhlas CGV.',
    tags: ['Parenting', 'Anak Sholeh', 'Keluarga'],
    body: `
      Mendidik anak di era digital membutuhkan kerja sama erat antara keteladanan orang tua, lingkungan yang baik, dan penanaman iman sejak dini. Melalui agenda rutin setiap Ahad pekan ke-3 pukul 09:30 – 11:00 WIB, Masjid Al Ikhlas Cipta Greenville menghadirkan Dauroh Anak Sholeh & Sholehah sekaligus Seri Parenting Anak.

      Pada edisi Ahad, 20 Desember 2026, tema yang diangkat adalah "Tiada Satupun Tersembunyi" bersama Ustadz Akzar Abu Alyasa. Materi ini mengajak anak-anak dan orang tua menumbuhkan sifat muraqabah — kesadaran bahwa Allah senantiasa melihat dan mengetahui setiap perbuatan baik maupun tersembunyi, sehingga kejujuran lahir dari hati, bukan karena diawasi manusia semata.

      Agar suasana belajar semakin akrab dan ditunggu buah hati, panitia juga menyiapkan hadiah menarik untuk anak-anak yang hadir menyimak materi. Mendidik anak adalah ibadah yang pahalanya tidak pernah putus — mari luangkan pagi Ahad pekan ke-3 bersama keluarga di Masjid Al Ikhlas CGV.
    `,
    relatedSlugs: [
      'jadwal-lengkap-kajian-rutin-masjid-al-ikhlas-cgv',
      'kajian-ummahat-ad-daa-wad-dawaa-dan-tahsin-muslimah',
    ],
  },
  {
    id: 11,
    title: 'Ruang Ilmu Muslimah CGV: Kajian Ad-Daa-Wad-Dawaa, Kajian Muslimah & Kelas Tahsin',
    slug: 'kajian-ummahat-ad-daa-wad-dawaa-dan-tahsin-muslimah',
    category: 'Kajian',
    date: '14 Desember 2026',
    author: 'Ummahat Mengaji CGV',
    image: kajianFlyers.adDaaWadDawaa,
    coverImage: kajianFlyers.adDaaWadDawaa,
    galleryImages: [
      kajianFlyers.adDaaWadDawaa,
      kajianFlyers.tahsinMuslimah,
      kajianFlyers.kajianMuslimah,
      kajianGalleryPhotos.tahsin1,
      kajianGalleryPhotos.muslimah1,
      kajianGalleryPhotos.muslimah2,
    ],
    status: 'Siap publik',
    visibility: 'Publik',
    excerpt: 'Tiga agenda khusus muslimah dan ummahat CGV: kajian kitab Ad-Daa-Wad-Dawaa, kajian tematik muslimah pekan 1 & 3, serta kelas tahsin Al-Qur\'an dari nol pekan 2 & 4.',
    relatedProgramSlug: 'kajian-ummahat',
    relatedAgendaSlug: '',
    ctaLabel: 'Lihat Jadwal Ummahat',
    ctaHref: '/program',
    seoTitle: 'Kajian Ummahat, Muslimah & Tahsin — Masjid Al Ikhlas CGV',
    seoDescription: 'Jadwal kajian kitab Ad-Daa-Wad-Dawaa, kajian muslimah CGV, dan kelas tahsin mulai dari nol untuk ummahat di Masjid Al Ikhlas.',
    tags: ['Ummahat', 'Muslimah', 'Tahsin', 'Ad-Daa-Wad-Dawaa'],
    body: `
      Peran ibu dan muslimah sebagai madrasah pertama bagi keluarga membuat pembinaan ilmu syar'i bagi ummahat menjadi salah satu fokus utama Majelis Taklim Al Ikhlas Cipta Greenville. Saat ini terdapat tiga ruang belajar rutin yang saling melengkapi:

      1. Kajian Umum Ummahat — Kitab "Ad-Daa-Wad-Dawaa" (Al-Jawab Al-Kafi), setiap Ahad pekan ke-2 & ke-4 pukul 09:30 – 11:00 WIB bersama Ustadz Wildan Siregar حفظه الله (waktu dapat menyesuaikan pengumuman flyer bulanan).
      Karya klasik Imam Ibnu Qayyim Al-Jauziyyah رحمه الله (691–751 H) ini merupakan salah satu rujukan tazkiyatun nafs (penyucian jiwa) paling mendalam dalam khazanah Islam. Kitab ini membedah akar penyakit hati (kelalaian, syahwat, syubhat, cinta dunia), dampak nyata maksiat terhadap ketenangan jiwa dan rumah tangga, sekaligus resep penyembuhannya melalui doa, taubat nasuha, zikir, dan keseimbangan khauf-raja'.

      2. Kajian Muslimah CGV & Sekitarnya — setiap Sabtu pekan ke-1 & ke-3 ba'da Ashar (pukul 16:00 WIB s/d selesai) bersama asatidz bergantian.
      Silabus mencakup fikih wanita, ibadah harian, keteladanan para shahabiyah, dan penguatan keharmonisan keluarga. Contoh tema edisi Sabtu, 5 Desember 2026: "Tips Khusyu' dalam Sholat" bersama Ustadz Fikri Alhamdi, BA.

      3. Belajar Tahsin Al-Qur'an Mulai dari Nol — setiap Sabtu pekan ke-2 & ke-4 ba'da Ashar (pukul 16:00 WIB s/d selesai, contoh edisi 28 November 2026) bersama Ustadzah Zulfa حفظها الله.
      Berfokus pada praktik makharijul huruf, sifat huruf dasar, hukum nun/mim sukun dan mad, serta talaqqi langsung surah-surah pendek agar ummahat dapat membaca Al-Qur'an lebih tartil dan percaya diri.

      Mari saling menguatkan dan mengajak saudari-saudari kita di lingkungan Cipta Greenville maupun perumahan sekitar untuk hadir bersama di taman-taman surga ini.
    `,
    relatedSlugs: [
      'jadwal-lengkap-kajian-rutin-masjid-al-ikhlas-cgv',
      'dauroh-anak-sholeh-seri-parenting-tiada-satupun-tersembunyi',
      'kajian-kesehatan-ummahat-investasi-hidup-sehat-dan-bugar',
    ],
  },
  {
    id: 12,
    title: 'Kajian Kesehatan Ummahat: Investasi Hidup Sehat dan Bugar Bersama Dr. Rinta Maulina, Sp.OG',
    slug: 'kajian-kesehatan-ummahat-investasi-hidup-sehat-dan-bugar',
    category: 'Kegiatan',
    date: '06 Desember 2026',
    author: 'DKM & MT Al Ikhlas CGV',
    image: kajianFlyers.kajianKesehatan,
    coverImage: kajianFlyers.kajianKesehatan,
    galleryImages: [
      kajianFlyers.kajianKesehatan,
      kajianGalleryPhotos.kesehatan1,
    ],
    status: 'Siap publik',
    visibility: 'Publik',
    excerpt: 'Kajian kesehatan khusus ummahat dan umum bertajuk "Investasi Hidup Sehat dan Bugar: Ibadah Maksimal, Rumah Tangga Bahagia" pada Ahad, 06 Desember 2026.',
    relatedProgramSlug: 'kajian-tematik',
    relatedAgendaSlug: '',
    ctaLabel: 'Lihat Jadwal Kajian',
    ctaHref: '/program',
    seoTitle: 'Kajian Kesehatan Ummahat — Masjid Al Ikhlas CGV',
    seoDescription: 'Dokumentasi informasi Kajian Kesehatan Ummahat bersama Dr. Rinta Maulina, Sp.OG di Masjid Al Ikhlas Cipta Greenville.',
    tags: ['Kesehatan', 'Ummahat', 'Kajian Tematik'],
    body: `
      Tubuh yang sehat adalah nikmat besar dan amanah yang membantu seorang muslimah menjalankan ibadah secara maksimal serta mendampingi keluarga dengan penuh energi. Menyadari pentingnya edukasi kesehatan yang selaras dengan nilai Islam, DKM dan Majelis Taklim Al Ikhlas Cipta Greenville menghadirkan sesi Kajian Tematik Kesehatan pada Ahad, 06 Desember 2026 pukul 09:00 WIB – selesai.

      Mengusung tema "Investasi Hidup Sehat dan Bugar — Ibadah Maksimal, Rumah Tangga Bahagia", kajian ini dibersamai langsung oleh Dr. Rinta Maulina, Sp.OG dan terbuka untuk ummahat serta jamaah umum.

      Selain kajian kesehatan, slot Ahad pagi atau sore tentatif di Masjid Al Ikhlas CGV juga disiapkan untuk kajian-kajian tematik momentum lainnya (seperti persiapan Ramadhan, fikih muamalah, dan kesehatan keluarga). Pantau terus halaman Program & Kabar atau grup komunikasi resmi warga untuk informasi edisi berikutnya.
    `,
    relatedSlugs: [
      'jadwal-lengkap-kajian-rutin-masjid-al-ikhlas-cgv',
      'kajian-ummahat-ad-daa-wad-dawaa-dan-tahsin-muslimah',
    ],
  },
  {
    id: 1,
    title: 'Penyerahan Raport TPQ Al Ikhlas',
    slug: 'penyerahan-raport-tpq-al-ikhlas',
    category: 'TPQ',
    date: '28 Juni 2026',
    author: 'Ustadzah Aminah',
    image: storyRutinUrl,
    coverImage: storyRutinUrl,
    galleryImages: [storyRutinUrl, storyMalamUrl],
    status: 'Siap publik',
    visibility: 'Publik',
    excerpt: 'Alhamdulillah, TPQ Al Ikhlas telah melaksanakan penyerahan raport santri semester ganjil.',
    relatedProgramSlug: 'tpq-al-ikhlas',
    relatedAgendaSlug: '',
    ctaLabel: 'Lihat Program TPQ',
    ctaHref: '/program',
    seoTitle: 'Penyerahan Raport TPQ Al Ikhlas Cipta Greenville',
    seoDescription: 'Laporan kegiatan penyerahan raport santri TPQ Al Ikhlas Cipta Greenville semester ganjil tahun 2026.',
    tags: ['TPQ', 'Pendidikan', 'Santri'],
    body: `
      Alhamdulillah, seluruh rangkaian kegiatan belajar mengajar TPQ Al Ikhlas Cipta Greenville Semester Ganjil ditutup dengan penyerahan raport santri di ruang utama Masjid Al Ikhlas. Acara ini dihadiri oleh wali santri dan pengurus DKM.

      Penyerahan raport ini merekap perkembangan kelancaran bacaan Al-Qur'an (tajwid dan makhraj), hafalan surah-surah pendek Juz 30, serta pemahaman adab harian para santri.

      DKM Masjid Al Ikhlas menyampaikan terima kasih kepada para ustadz dan ustadzah yang mengajar dengan ikhlas, serta orang tua yang senantiasa mendampingi anak-anak mengaji di rumah.
    `,
    relatedSlugs: ['sedekah-jumat-untuk-jamaah-dan-warga', 'semangat-belajar-santri-tpq-al-ikhlas']
  },
  {
    id: 2,
    title: 'Sedekah Jumat untuk Jamaah dan Warga',
    slug: 'sedekah-jumat-untuk-jamaah-dan-warga',
    category: 'Sosial',
    date: '10 Juli 2026',
    author: 'DKM Al Ikhlas',
    image: storyMalamUrl,
    coverImage: storyMalamUrl,
    galleryImages: [storyMalamUrl, storyRutinUrl],
    status: 'Siap publik',
    visibility: 'Publik',
    excerpt: 'Penyaluran makanan gratis bagi jamaah sholat Jumat dan warga di sekitar perumahan Cipta Greenville.',
    relatedProgramSlug: '',
    relatedAgendaSlug: '',
    ctaLabel: 'Lihat Kanal Donasi',
    ctaHref: '/donasi',
    seoTitle: 'Sedekah Jumat Berkah Masjid Al Ikhlas CGV',
    seoDescription: 'Penyaluran paket makanan gratis untuk jamaah sholat Jumat di perumahan Cipta Greenville.',
    tags: ['Sosial', 'Sedekah', 'Jumat'],
    body: `
      Kegiatan Sedekah Jumat kembali terlaksana di Masjid Al Ikhlas Cipta Greenville. Seusai sholat Jumat, DKM menyalurkan paket makanan siap saji yang dibagikan kepada jamaah serta pekerja di sekitar perumahan.

      Paket makanan ini bersumber dari infaq donatur warga yang dikelola secara terbuka oleh tim DKM.

      Terima kasih kepada para donatur atas dukungannya. Jazakumullahu Khairan.
    `,
    relatedSlugs: ['penyerahan-raport-tpq-al-ikhlas', 'kerja-bakti-dan-perawatan-lingkungan-masjid']
  },
  {
    id: 3,
    title: 'Kajian Rutin Keluarga Muslim',
    slug: 'kajian-rutin-keluarga-muslim',
    category: 'Kajian',
    date: '12 Juli 2026',
    author: 'Humas DKM',
    image: storyMalamUrl,
    coverImage: storyMalamUrl,
    galleryImages: [storyMalamUrl, storyRutinUrl],
    status: 'Siap publik',
    visibility: 'Publik',
    excerpt: 'Kajian bulanan keluarga membahas keteladanan orang tua dalam membimbing anak di era digital.',
    relatedProgramSlug: 'ad-daa-wad-dawaa',
    relatedAgendaSlug: '',
    ctaLabel: 'Lihat Jadwal Kajian',
    ctaHref: '/program',
    seoTitle: 'Kajian Rutin Keluarga Muslim - DKM Al Ikhlas',
    seoDescription: 'Kajian pembinaan keluarga sakinah dan tantangan mendidik anak di era digital.',
    tags: ['Kajian', 'Keluarga', 'Muslim'],
    body: `
      Pengajian bulanan keluarga muslim kembali digelar di Masjid Al Ikhlas Cipta Greenville. Topik bahasan kali ini berfokus pada keteladanan orang tua dalam membimbing akhlak anak di tengah tantangan teknologi.

      Jamaah menyimak kajian dengan antusias. Yang tidak sempat hadir, DKM siapkan rekaman audio dan catatan singkat dari sesi ini.
    `,
    relatedSlugs: ['penyerahan-raport-tpq-al-ikhlas', 'kerja-bakti-dan-perawatan-lingkungan-masjid']
  },
  {
    id: 4,
    title: 'Kerja Bakti dan Perawatan Lingkungan Masjid',
    slug: 'kerja-bakti-dan-perawatan-lingkungan-masjid',
    category: 'Kegiatan',
    date: '05 Juli 2026',
    author: 'DKM Al Ikhlas',
    image: storyRutinUrl,
    coverImage: storyRutinUrl,
    galleryImages: [storyRutinUrl],
    status: 'Siap publik',
    visibility: 'Publik',
    excerpt: 'Aksi gotong royong warga membersihkan area ibadah, halaman, dan fasilitas wudhu Masjid Al Ikhlas.',
    relatedProgramSlug: '',
    relatedAgendaSlug: 'goro-bersama-warga',
    ctaLabel: 'Lihat Agenda Masjid',
    ctaHref: '/agenda',
    seoTitle: 'Gotong Royong & Kerja Bakti Masjid Al Ikhlas CGV',
    seoDescription: 'Aksi bakti sosial warga Greenville merawat fasilitas ibadah dan lingkungan masjid.',
    tags: ['Kegiatan', 'Gotong Royong', 'Kebersihan'],
    body: `
      DKM bersama warga perumahan Cipta Greenville melaksanakan kerja bakti di lingkungan Masjid Al Ikhlas. Pembersihan meliputi area halaman, tempat wudhu, perapihan taman, serta perawatan unit pendingin ruangan (AC).

      Gotong royong ini sekaligus menjadi sarana silaturahmi antarwarga klaster. Terima kasih kepada seluruh bapak-bapak dan remaja yang sudah meluangkan waktu dan tenaga pekan ini.
    `,
    relatedSlugs: ['penyerahan-raport-tpq-al-ikhlas', 'sedekah-jumat-untuk-jamaah-dan-warga']
  },
  {
    id: 5,
    title: 'Semangat Belajar Santri TPQ Al Ikhlas',
    slug: 'semangat-belajar-santri-tpq-al-ikhlas',
    category: 'TPQ',
    date: '15 Juni 2026',
    author: 'Ustadzah Fatimah',
    image: storyRutinUrl,
    coverImage: storyRutinUrl,
    galleryImages: [],
    status: 'Siap publik',
    visibility: 'Publik',
    excerpt: 'Melihat suasana santri TPQ Al Ikhlas mempelajari makhraj, tajwid, dan hafalan surah Juz 30.',
    relatedProgramSlug: 'tpq-al-ikhlas',
    relatedAgendaSlug: '',
    ctaLabel: 'Lihat Program TPQ',
    ctaHref: '/program',
    seoTitle: 'Semangat Belajar Santri TPQ Masjid Al Ikhlas',
    seoDescription: "Dokumentasi antusiasme santri sore TPQ Al Ikhlas mempelajari tajwid dan hafalan Qur'an.",
    tags: ['TPQ', 'Santri', 'Mengaji'],
    body: `
      Alhamdulillah, suasana kelas sore TPQ Al Ikhlas berjalan lancar. Para pengajar mendampingi santri latihan makhraj huruf, kelancaran bacaan Al-Qur'an, serta hafalan doa harian.

      Pengajar dan orang tua terus berkoordinasi — biar santri bisa belajar mandiri di rumah juga.
    `,
    relatedSlugs: ['penyerahan-raport-tpq-al-ikhlas', 'menjaga-kebersihan-dan-kenyamanan-masjid']
  },
  {
    id: 6,
    title: 'Menjaga Kebersihan dan Kenyamanan Masjid',
    slug: 'menjaga-kebersihan-dan-kenyamanan-masjid',
    category: 'Kegiatan',
    date: '20 Juni 2026',
    author: 'DKM Al Ikhlas',
    image: heroUrl,
    coverImage: heroUrl,
    galleryImages: [],
    status: 'Siap publik',
    visibility: 'Publik',
    excerpt: 'Pembersihan karpet utama dan perawatan sound system secara berkala untuk kenyamanan shalat jamaah.',
    relatedProgramSlug: '',
    relatedAgendaSlug: '',
    ctaLabel: 'Lihat Agenda Masjid',
    ctaHref: '/agenda',
    seoTitle: 'Merawat Kebersihan & Kenyamanan Masjid Al Ikhlas',
    seoDescription: 'Agenda pembersihan berkala ruang salat utama dan sarana penunjang kenyamanan jamaah.',
    tags: ['Kegiatan', 'Kebersihan', 'Kenyamanan'],
    body: `
      Lantai dan area shalat dibersihkan rutin agar jamaah nyaman beribadah.

      Karpet disedot dan sound system dirawat berkala — biar azan dan bacaan imam terdengar jernih.
    `,
    relatedSlugs: ['kerja-bakti-dan-perawatan-lingkungan-masjid', 'semangat-belajar-santri-tpq-al-ikhlas']
  }
];

export const articles = newsArticles;
