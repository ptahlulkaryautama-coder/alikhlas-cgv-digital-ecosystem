import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Container from '../components/common/Container.jsx';
import Footer from '../components/website/Footer.jsx';
import Header from '../components/website/Header.jsx';
import '../styles/home.css';
import '../styles/quran.css';

const API_BASE = 'https://equran.id/api/v2/surat';
const LIST_CACHE_KEY = 'alikhlas_quran_list_v1';
const SURAH_CACHE_PREFIX = 'alikhlas_quran_surah_v1_';
const LAST_READ_KEY = 'alikhlas_quran_last_read_v1';
const BOOKMARKS_KEY = 'alikhlas_quran_bookmarks_v1';

const FALLBACK_SURAH_LIST = [
  { nomor: 1, nama: 'الفاتحة', namaLatin: 'Al-Fatihah', jumlahAyat: 7, tempatTurun: 'Mekah', arti: 'Pembukaan' },
  { nomor: 112, nama: 'الإخلاص', namaLatin: 'Al-Ikhlas', jumlahAyat: 4, tempatTurun: 'Mekah', arti: 'Ikhlas' },
  { nomor: 113, nama: 'الفلق', namaLatin: 'Al-Falaq', jumlahAyat: 5, tempatTurun: 'Mekah', arti: 'Subuh' },
  { nomor: 114, nama: 'الناس', namaLatin: 'An-Nas', jumlahAyat: 6, tempatTurun: 'Mekah', arti: 'Manusia' },
];

const FALLBACK_SURAH_DETAILS = {
  1: {
    nomor: 1,
    nama: 'الفاتحة',
    namaLatin: 'Al-Fatihah',
    arti: 'Pembukaan',
    jumlahAyat: 7,
    tempatTurun: 'Mekah',
    ayat: [
      { nomorAyat: 1, teksArab: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ', teksLatin: 'Bismillāhir-raḥmānir-raḥīm(i).', teksIndonesia: 'Dengan nama Allah Yang Maha Pengasih lagi Maha Penyayang.' },
      { nomorAyat: 2, teksArab: 'اَلْحَمْدُ لِلّٰهِ رَبِّ الْعٰلَمِيْنَۙ', teksLatin: 'Al-ḥamdu lillāhi rabbil-‘ālamīn(a).', teksIndonesia: 'Segala puji bagi Allah, Tuhan semesta alam,' },
      { nomorAyat: 3, teksArab: 'الرَّحْمٰنِ الرَّحِيْمِۙ', teksLatin: 'Ar-raḥmānir-raḥīm(i).', teksIndonesia: 'Yang Maha Pengasih lagi Maha Penyayang,' },
      { nomorAyat: 4, teksArab: 'مٰلِكِ يَوْمِ الدِّيْنِۗ', teksLatin: 'Māliki yaumid-dīn(i).', teksIndonesia: 'Pemilik hari Pembalasan.' },
      { nomorAyat: 5, teksArab: 'اِيَّاكَ نَعْبُدُ وَاِيَّاكَ نَسْتَعِيْنُۗ', teksLatin: 'Iyyāka na‘budu wa iyyāka nasta‘īn(u).', teksIndonesia: 'Hanya kepada Engkaulah kami menyembah dan hanya kepada Engkaulah kami memohon pertolongan.' },
      { nomorAyat: 6, teksArab: 'اِهْدِنَا الصِّرَاطَ الْمُسْتَقِيْمَۙ', teksLatin: 'Ihdinaṣ-ṣirāṭal-mustaqīm(a).', teksIndonesia: 'Bimbinglah kami ke jalan yang lurus,' },
      { nomorAyat: 7, teksArab: 'صِرَاطَ الَّذِيْنَ اَنْعَمْتَ عَلَيْهِمْ ەۙ غَيْرِ الْمَغْضُوْبِ عَلَيْهِمْ وَلَا الضَّاۤلِّيْنَ', teksLatin: 'Ṣirāṭal-lażīna an‘amta ‘alaihim, gairil-magḍūbi ‘alaihim wa laḍ-ḍāllīn(a).', teksIndonesia: '(yaitu) jalan orang-orang yang telah Engkau beri nikmat, bukan (jalan) mereka yang dimurkai dan bukan (pula jalan) orang-orang yang sesat.' },
    ],
  },
  112: {
    nomor: 112,
    nama: 'الإخلاص',
    namaLatin: 'Al-Ikhlas',
    arti: 'Ikhlas',
    jumlahAyat: 4,
    tempatTurun: 'Mekah',
    ayat: [
      { nomorAyat: 1, teksArab: 'قُلْ هُوَ اللّٰهُ اَحَدٌۚ', teksLatin: 'Qul huwallāhu aḥad(un).', teksIndonesia: 'Katakanlah (Nabi Muhammad), “Dialah Allah Yang Maha Esa.' },
      { nomorAyat: 2, teksArab: 'اَللّٰهُ الصَّمَدُۚ', teksLatin: 'Allāhuṣ-ṣamad(u).', teksIndonesia: 'Allah tempat meminta segala sesuatu.' },
      { nomorAyat: 3, teksArab: 'لَمْ يَلِدْ وَلَمْ يُوْلَدْۙ', teksLatin: 'Lam yalid wa lam yūlad.', teksIndonesia: 'Dia tidak beranak dan tidak pula diperanakkan' },
      { nomorAyat: 4, teksArab: 'وَلَمْ يَكُنْ لَّهٗ كُفُوًا اَحَدٌ', teksLatin: 'Wa lam yakul lahū kufuwan aḥad(un).', teksIndonesia: 'serta tidak ada sesuatu pun yang setara dengan-Nya.”' },
    ],
  },
  113: {
    nomor: 113,
    nama: 'الفلق',
    namaLatin: 'Al-Falaq',
    arti: 'Subuh',
    jumlahAyat: 5,
    tempatTurun: 'Mekah',
    ayat: [
      { nomorAyat: 1, teksArab: 'قُلْ اَعُوْذُ بِرَبِّ الْفَلَقِۙ', teksLatin: 'Qul a‘ūżu birabbil-falaq(i).', teksIndonesia: 'Katakanlah (Nabi Muhammad), “Aku berlindung kepada Tuhan yang (menjaga) fajar (subuh)' },
      { nomorAyat: 2, teksArab: 'مِنْ شَرِّ مَا خَلَقَۙ', teksLatin: 'Min syarri mā khalaq(a).', teksIndonesia: 'dari kejahatan (makhluk yang) Dia ciptakan,' },
      { nomorAyat: 3, teksArab: 'وَمِنْ شَرِّ غَاسِقٍ اِذَا وَقَبَۙ', teksLatin: 'Wa min syarri gāsiqin iżā waqab(a).', teksIndonesia: 'dari kejahatan malam apabila telah gelap gulita,' },
      { nomorAyat: 4, teksArab: 'وَمِنْ شَرِّ النَّفّٰثٰتِ فِى الْعُقَدِۙ', teksLatin: 'Wa min syarrin-naffāṡāti fil-‘uqad(i).', teksIndonesia: 'dari kejahatan perempuan-perempuan (penyihir) yang meniup pada buhul-buhul (talinya),' },
      { nomorAyat: 5, teksArab: 'وَمِنْ شَرِّ حَاسِدٍ اِذَا حَسَدَ', teksLatin: 'Wa min syarri ḥāsidin iżā ḥasad(a).', teksIndonesia: 'dan dari kejahatan orang yang dengki apabila dia dengki.”' },
    ],
  },
  114: {
    nomor: 114,
    nama: 'الناس',
    namaLatin: 'An-Nas',
    arti: 'Manusia',
    jumlahAyat: 6,
    tempatTurun: 'Mekah',
    ayat: [
      { nomorAyat: 1, teksArab: 'قُلْ اَعُوْذُ بِرَبِّ النَّاسِۙ', teksLatin: 'Qul a‘ūżu birabbin-nās(i).', teksIndonesia: 'Katakanlah (Nabi Muhammad), “Aku berlindung kepada Tuhan manusia,' },
      { nomorAyat: 2, teksArab: 'مَلِكِ النَّاسِۙ', teksLatin: 'Malikin-nās(i).', teksIndonesia: 'raja manusia,' },
      { nomorAyat: 3, teksArab: 'اِلٰهِ النَّاسِۙ', teksLatin: 'Ilāhin-nās(i).', teksIndonesia: 'sembahan manusia' },
      { nomorAyat: 4, teksArab: 'مِنْ شَرِّ الْوَسْوَاسِ ەۙ الْخَنَّاسِۖ', teksLatin: 'Min syarril-waswāsil-khannās(i).', teksIndonesia: 'dari kejahatan (setan) pembisik yang bersembunyi' },
      { nomorAyat: 5, teksArab: 'الَّذِيْ يُوَسْوِسُ فِيْ صُدُوْرِ النَّاسِۙ', teksLatin: 'Allażī yuwaswisu fī ṣudūrin-nās(i).', teksIndonesia: 'yang membisikkan (kejahatan) ke dalam dada manusia,' },
      { nomorAyat: 6, teksArab: 'مِنَ الْجِنَّةِ وَالنَّاسِ', teksLatin: 'Minal-jinnati wan-nās(i).', teksIndonesia: 'dari (golongan) jin dan manusia.”' },
    ],
  },
};

function readStorageJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorageJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage quota errors
  }
}

function pickAudioUrl(audioMap) {
  if (!audioMap || typeof audioMap !== 'object') return '';
  return audioMap['05'] || audioMap['01'] || Object.values(audioMap)[0] || '';
}

export default function PublicQuran() {
  const { nomor } = useParams();
  const navigate = useNavigate();
  const surahNumber = nomor ? parseInt(nomor, 10) : null;

  // Shared user state
  const [lastRead, setLastRead] = useState(() => readStorageJson(LAST_READ_KEY, null));
  const [bookmarks, setBookmarks] = useState(() => readStorageJson(BOOKMARKS_KEY, []));

  // List state
  const [surahList, setSurahList] = useState(() => readStorageJson(LIST_CACHE_KEY, []));
  const [listStatus, setListStatus] = useState('');
  const [listLoading, setListLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [filterPlace, setFilterPlace] = useState('Semua');

  // Reader state
  const [surahDetail, setSurahDetail] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailNote, setDetailNote] = useState('');
  const [showLatin, setShowLatin] = useState(true);
  const [showTranslation, setShowTranslation] = useState(true);
  const [arabicSize, setArabicSize] = useState(28);
  const [playingKey, setPlayingKey] = useState('');
  const audioRef = useRef(null);

  // Load 114 surah index
  useEffect(() => {
    if (surahNumber) return;
    const cached = readStorageJson(LIST_CACHE_KEY, null);
    if (cached && Array.isArray(cached) && cached.length >= 114) {
      setSurahList(cached);
      setListStatus('');
      return;
    }

    let active = true;
    setListLoading(true);
    fetch(API_BASE)
      .then((res) => {
        if (!res.ok) throw new Error('HTTP error');
        return res.json();
      })
      .then((json) => {
        if (!active) return;
        const list = Array.isArray(json?.data) ? json.data : [];
        if (list.length) {
          setSurahList(list);
          writeStorageJson(LIST_CACHE_KEY, list);
          setListStatus('');
        } else {
          throw new Error('Empty payload');
        }
      })
      .catch(() => {
        if (!active) return;
        setSurahList(FALLBACK_SURAH_LIST);
        setListStatus('Sedang offline atau API Al-Qur\'an belum terjangkau. Menampilkan surah pilihan sementara.');
      })
      .finally(() => {
        if (active) setListLoading(false);
      });

    return () => {
      active = false;
    };
  }, [surahNumber]);

  // Load specific surah
  useEffect(() => {
    if (!surahNumber || Number.isNaN(surahNumber)) {
      setSurahDetail(null);
      return;
    }
    if (audioRef.current) {
      audioRef.current.pause();
      setPlayingKey('');
    }
    window.scrollTo({ top: 0, behavior: 'auto' });

    const cacheKey = `${SURAH_CACHE_PREFIX}${surahNumber}`;
    const cached = readStorageJson(cacheKey, null);
    if (cached?.ayat?.length) {
      setSurahDetail(cached);
      setDetailNote('');
      setDetailLoading(false);
      return;
    }

    let active = true;
    setDetailLoading(true);
    setDetailNote('');
    fetch(`${API_BASE}/${surahNumber}`)
      .then((res) => {
        if (!res.ok) throw new Error('HTTP error');
        return res.json();
      })
      .then((json) => {
        if (!active) return;
        if (json?.data?.ayat?.length) {
          setSurahDetail(json.data);
          writeStorageJson(cacheKey, json.data);
        } else {
          throw new Error('Empty surah');
        }
      })
      .catch(() => {
        if (!active) return;
        if (FALLBACK_SURAH_DETAILS[surahNumber]) {
          setSurahDetail(FALLBACK_SURAH_DETAILS[surahNumber]);
          setDetailNote('Menampilkan salinan offline untuk surah ini.');
        } else {
          setSurahDetail(null);
          setDetailNote('Tidak dapat memuat surah saat ini. Periksa koneksi internet Anda lalu coba lagi.');
        }
      })
      .finally(() => {
        if (active) setDetailLoading(false);
      });

    return () => {
      active = false;
    };
  }, [surahNumber]);

  const filteredSurahs = useMemo(() => {
    const q = search.trim().toLowerCase();
    const bookmarkedSurahs = new Set(bookmarks.map((b) => b.surah));
    return surahList.filter((s) => {
      if (filterPlace === 'Mekah' && s.tempatTurun !== 'Mekah') return false;
      if (filterPlace === 'Madinah' && s.tempatTurun !== 'Madinah') return false;
      if (filterPlace === 'Bookmark' && !bookmarkedSurahs.has(s.nomor)) return false;
      if (!q) return true;
      return (
        String(s.nomor) === q ||
        (s.namaLatin || '').toLowerCase().includes(q) ||
        (s.arti || '').toLowerCase().includes(q)
      );
    });
  }, [surahList, search, filterPlace, bookmarks]);

  function markLastRead(surah, ayahNumber) {
    const entry = {
      surah: surah.nomor,
      namaLatin: surah.namaLatin,
      ayah: ayahNumber,
      updatedAt: new Date().toISOString(),
    };
    setLastRead(entry);
    writeStorageJson(LAST_READ_KEY, entry);
  }

  function toggleBookmark(surah, ayahNumber) {
    const key = `${surah.nomor}:${ayahNumber}`;
    setBookmarks((prev) => {
      const exists = prev.some((item) => `${item.surah}:${item.ayah}` === key);
      const next = exists
        ? prev.filter((item) => `${item.surah}:${item.ayah}` !== key)
        : [{ surah: surah.nomor, namaLatin: surah.namaLatin, ayah: ayahNumber }, ...prev];
      writeStorageJson(BOOKMARKS_KEY, next);
      return next;
    });
  }

  function toggleAudio(key, url) {
    if (!url || !audioRef.current) return;
    if (playingKey === key) {
      audioRef.current.pause();
      setPlayingKey('');
      return;
    }
    audioRef.current.src = url;
    audioRef.current
      .play()
      .then(() => setPlayingKey(key))
      .catch(() => setPlayingKey(''));
  }

  function buildShareUrl(surah, ayah) {
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://alikhlascgv.com';
    const text = `${ayah.teksArab}\n\n"${ayah.teksIndonesia}"\n(QS. ${surah.namaLatin}: ${ayah.nomorAyat})\n\n${origin}/quran/${surah.nomor}`;
    return `https://wa.me/?text=${encodeURIComponent(text)}`;
  }

  // ── Surah Reader View ──
  if (surahNumber) {
    const fullAudioUrl = pickAudioUrl(surahDetail?.audioFull);
    return (
      <div className="quran-page">
        <Header />
        <audio ref={audioRef} onEnded={() => setPlayingKey('')} />
        <main>
          <section className="quran-hero">
            <Container>
              <div className="quran-hero-top">
                <div>
                  <div className="quran-hero-kicker">
                    Al-Qur&apos;an &amp; Terjemah Kemenag RI
                  </div>
                  <h1>
                    {surahDetail
                      ? `${surahDetail.nomor}. ${surahDetail.namaLatin}`
                      : `Memuat Surah #${surahNumber}...`}
                  </h1>
                  {surahDetail && (
                    <p>
                      {surahDetail.arti} · {surahDetail.tempatTurun} · {surahDetail.jumlahAyat} ayat
                    </p>
                  )}
                </div>
                {surahDetail && (
                  <span className="quran-surah-ar" style={{ color: '#f1d48f', fontSize: '30px' }}>
                    {surahDetail.nama}
                  </span>
                )}
              </div>
            </Container>
          </section>

          <section className="quran-body">
            <Container>
              <div className="quran-reader-toolbar">
                <div className="quran-toolbar-group">
                  <Link to="/quran" className="quran-tool-btn">
                    ← Daftar Surah
                  </Link>
                  {fullAudioUrl && (
                    <button
                      type="button"
                      className={`quran-tool-btn ${playingKey === 'full' ? 'is-active' : ''}`}
                      onClick={() => toggleAudio('full', fullAudioUrl)}
                    >
                      {playingKey === 'full' ? '⏸ Jeda Surah' : '▶ Putar Surah'}
                    </button>
                  )}
                </div>
                <div className="quran-toolbar-group">
                  <button
                    type="button"
                    className={`quran-tool-btn ${showLatin ? 'is-active' : ''}`}
                    onClick={() => setShowLatin((v) => !v)}
                  >
                    Latin
                  </button>
                  <button
                    type="button"
                    className={`quran-tool-btn ${showTranslation ? 'is-active' : ''}`}
                    onClick={() => setShowTranslation((v) => !v)}
                  >
                    Terjemah
                  </button>
                  <button
                    type="button"
                    className="quran-tool-btn"
                    onClick={() => setArabicSize((s) => Math.max(20, s - 3))}
                    aria-label="Perkecil huruf Arab"
                  >
                    A-
                  </button>
                  <button
                    type="button"
                    className="quran-tool-btn"
                    onClick={() => setArabicSize((s) => Math.min(44, s + 3))}
                    aria-label="Perbesar huruf Arab"
                  >
                    A+
                  </button>
                </div>
              </div>

              {detailNote && <div className="quran-status-note">{detailNote}</div>}

              {detailLoading ? (
                <div className="quran-empty">Memuat ayat-ayat Al-Qur&apos;an...</div>
              ) : !surahDetail ? (
                <div className="quran-empty">
                  <p>Surah tidak dapat ditampilkan.</p>
                  <button type="button" className="quran-tool-btn" onClick={() => navigate('/quran')}>
                    Kembali ke Daftar Surah
                  </button>
                </div>
              ) : (
                <>
                  {surahDetail.nomor !== 1 && surahDetail.nomor !== 9 && (
                    <div className="quran-bismillah" dir="rtl">
                      بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
                    </div>
                  )}

                  <div className="quran-ayah-list">
                    {surahDetail.ayat.map((ayah) => {
                      const ayahKey = `${surahDetail.nomor}:${ayah.nomorAyat}`;
                      const isLastRead =
                        lastRead?.surah === surahDetail.nomor && lastRead?.ayah === ayah.nomorAyat;
                      const isBookmarked = bookmarks.some(
                        (b) => b.surah === surahDetail.nomor && b.ayah === ayah.nomorAyat
                      );
                      const ayahAudioUrl = pickAudioUrl(ayah.audio);

                      return (
                        <article
                          key={ayah.nomorAyat}
                          id={`ayat-${ayah.nomorAyat}`}
                          className={`quran-ayah-card ${isLastRead ? 'is-highlighted' : ''}`}
                        >
                          <div className="quran-ayah-top">
                            <span className="quran-ayah-num">{ayah.nomorAyat}</span>
                            <div className="quran-ayah-actions">
                              {ayahAudioUrl && (
                                <button
                                  type="button"
                                  className={`quran-ayah-btn ${playingKey === ayahKey ? 'is-active' : ''}`}
                                  onClick={() => toggleAudio(ayahKey, ayahAudioUrl)}
                                >
                                  {playingKey === ayahKey ? '⏸' : '▶'} Audio
                                </button>
                              )}
                              <button
                                type="button"
                                className={`quran-ayah-btn ${isLastRead ? 'is-active' : ''}`}
                                onClick={() => markLastRead(surahDetail, ayah.nomorAyat)}
                              >
                                {isLastRead ? '✓ Terakhir Dibaca' : 'Tandai'}
                              </button>
                              <button
                                type="button"
                                className={`quran-ayah-btn ${isBookmarked ? 'is-active' : ''}`}
                                onClick={() => toggleBookmark(surahDetail, ayah.nomorAyat)}
                              >
                                {isBookmarked ? '★ Tersimpan' : '☆ Simpan'}
                              </button>
                              <a
                                href={buildShareUrl(surahDetail, ayah)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="quran-ayah-btn"
                              >
                                Share WA
                              </a>
                            </div>
                          </div>

                          <p className="quran-ayah-ar" style={{ fontSize: `${arabicSize}px` }}>
                            {ayah.teksArab}
                          </p>
                          {showLatin && ayah.teksLatin && (
                            <p className="quran-ayah-latin">{ayah.teksLatin}</p>
                          )}
                          {showTranslation && (
                            <p className="quran-ayah-id">{ayah.teksIndonesia}</p>
                          )}
                        </article>
                      );
                    })}
                  </div>

                  <div className="quran-nav-footer">
                    {surahDetail.nomor > 1 ? (
                      <Link to={`/quran/${surahDetail.nomor - 1}`} className="quran-tool-btn">
                        ← Surah Sebelumnya
                      </Link>
                    ) : <span />}
                    {surahDetail.nomor < 114 ? (
                      <Link to={`/quran/${surahDetail.nomor + 1}`} className="quran-tool-btn is-active">
                        Surah Berikutnya →
                      </Link>
                    ) : <span />}
                  </div>
                </>
              )}
            </Container>
          </section>
        </main>
        <Footer />
      </div>
    );
  }

  // ── Surah Directory View ──
  return (
    <div className="quran-page">
      <Header />
      <main>
        <section className="quran-hero">
          <Container>
            <div className="quran-hero-top">
              <div>
                <div className="quran-hero-kicker">Al-Qur&apos;an Digital · Masjid Al Ikhlas CGV</div>
                <h1>Al-Qur&apos;an &amp; Terjemah</h1>
                <p>
                  114 surah lengkap teks Arab, latin, terjemah Kemenag RI, audio murottal, dan penanda baca otomatis.
                </p>
              </div>
            </div>

            <div className="quran-search-bar">
              <span aria-hidden="true">🔍</span>
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari surah (contoh: Al-Kahfi, Yasin, 36)..."
                aria-label="Cari surah Al-Qur'an"
              />
            </div>

            <div className="quran-filter-pills" role="tablist" aria-label="Filter surah">
              {['Semua', 'Mekah', 'Madinah', 'Bookmark'].map((pill) => (
                <button
                  key={pill}
                  type="button"
                  role="tab"
                  aria-selected={filterPlace === pill}
                  className={`quran-pill ${filterPlace === pill ? 'is-active' : ''}`}
                  onClick={() => setFilterPlace(pill)}
                >
                  {pill === 'Bookmark' ? `★ Tersimpan (${bookmarks.length})` : pill}
                </button>
              ))}
            </div>
          </Container>
        </section>

        <section className="quran-body">
          <Container>
            {lastRead && (
              <Link to={`/quran/${lastRead.surah}`} className="quran-last-read">
                <div>
                  <div className="quran-last-read-label">Terakhir Dibaca</div>
                  <div className="quran-last-read-title">
                    QS. {lastRead.namaLatin} · Ayat {lastRead.ayah}
                  </div>
                </div>
                <span className="quran-last-read-cta">Lanjutkan Baca →</span>
              </Link>
            )}

            {listStatus && <div className="quran-status-note">{listStatus}</div>}

            {listLoading && !surahList.length ? (
              <div className="quran-empty">Memuat daftar 114 surah...</div>
            ) : filteredSurahs.length === 0 ? (
              <div className="quran-empty">
                {filterPlace === 'Bookmark'
                  ? 'Belum ada ayat yang disimpan. Buka sebuah surah lalu tekan "Simpan".'
                  : 'Surah tidak ditemukan. Coba kata kunci atau nomor lain.'}
              </div>
            ) : (
              <div className="quran-surah-grid">
                {filteredSurahs.map((s) => (
                  <Link key={s.nomor} to={`/quran/${s.nomor}`} className="quran-surah-card">
                    <span className="quran-num-badge">{s.nomor}</span>
                    <div className="quran-surah-meta">
                      <div className="quran-surah-name">{s.namaLatin}</div>
                      <div className="quran-surah-sub">
                        {s.arti} · {s.tempatTurun} · {s.jumlahAyat} ayat
                      </div>
                    </div>
                    <span className="quran-surah-ar" lang="ar">{s.nama}</span>
                  </Link>
                ))}
              </div>
            )}
          </Container>
        </section>
      </main>
      <Footer />
    </div>
  );
}
