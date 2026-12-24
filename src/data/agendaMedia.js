export const tpqRaportIntro = [
  'Alhamdulillah wa syukurillah,',
  'Acara pembagian Raport TPQ Al Mardhotillah hari ini berjalan dengan lancar dan penuh hikmah. Kita dapat bersilaturahmi bersama anak-anak dan para wali santri dalam suasana yang hangat dan penuh keberkahan.',
  "Terlebih ketika Ayat Suci Al-Qur'an dilantunkan oleh Qori Batam tingkat remaja, Ananda Muhammad Iqbal — peraih Juara 3 MTQ Internasional di Irak, santri binaan Ustadz Zulfan dan Ustadzah Rahayu (Perum Villa Mukakuning) — yang secara khusus kami undang untuk memotivasi para santri.",
  "Program Tilawah Al-Qur'an juga akan menjadi program utama TPQ Al Mardhotillah untuk anak-anak pada semester berikutnya guna menggali potensi yang ada pada santri-santri TPQ. Insyaa Allah semakin menambah motivasi dan keberkahan bagi anak-anak dalam mendalami 'ilmu Al-Qur'an.",
  'Kami ucapkan banyak terima kasih kepada semua pihak yang telah membantu suksesnya acara ini.',
  "Jazakumullahu khairan katsiiron. Baarokallaahu fiikum... 🤲🤲\nWassalaamu'alaikum.",
];

export const tpqSantriPrestasiPoster = new URL(
  '../assets/media/tpq-santri-prestasi.jpg',
  import.meta.url,
).href;

export const agendaMediaMap = {
  '4': {
    videoSrc: new URL('../assets/media/tpq-pembagian-raport-silent.mp4', import.meta.url).href,
    videoTitle: 'Dokumentasi Pembagian Raport TPQ Al Mardhotillah (1447 H / 2026 M)',
    prestasiPosterSrc: tpqSantriPrestasiPoster,
    prestasiPosterTitle: 'Poster Santri Prestasi TPQ Al Mardhotillah (7 Kelas)',
    badge: '🔇 Video Silent (Tanpa Musik)',
    introTitle: 'Kata Pengantar — Pembagian Raport TPQ Al Mardhotillah',
    introParagraphs: tpqRaportIntro,
    highlights: [
      '🏆 7 Kelas Aktif: Ali Bin Abi Thalib, Fatimah 1 & 2, Abu Bakar Ash-Shiddiq, Umar Bin Khattab, Aisyah, & Tahfidz',
      '🎙️ Qori Tamu: Ananda Muhammad Iqbal (Juara 3 MTQ Internasional Irak)',
      "📖 Program Utama Semester Berikutnya: Tilawah Al-Qur'an",
      '🔇 Video Dokumentasi Silent (Tanpa Musik)',
    ],
  },
};

export function getAgendaMedia(item) {
  if (!item) return null;
  if (agendaMediaMap[String(item.id)]) return agendaMediaMap[String(item.id)];
  if (String(item.nama || '').toLowerCase().includes('pembagian raport')) {
    return agendaMediaMap['4'];
  }
  return null;
}
