import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import Container from '../components/common/Container.jsx';
import Footer from '../components/website/Footer.jsx';
import Header from '../components/website/Header.jsx';
import {
  QURAN_FONTS,
  QURAN_PREFS_KEY,
  QURAN_QARIS,
  QURAN_THEMES,
  QUICK_SURAH_SHORTCUTS,
  buildAyahPath,
  getQuranFont,
  normalizeBookmarks,
  normalizePreferences,
  parseTargetAyah,
  pickQariAudioUrl,
  toArabicDigits,
} from '../services/quranPreferences.js';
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

function copyTextFallback(text) {
  if (typeof document === 'undefined') return false;
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  textarea.remove();
  return ok;
}

export default function PublicQuran() {
  const { nomor } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const surahNumber = nomor ? parseInt(nomor, 10) : null;
  const targetAyah = useMemo(
    () => parseTargetAyah(location.search, location.hash),
    [location.search, location.hash]
  );

  // Shared user state
  const [prefs, setPrefs] = useState(() => normalizePreferences(readStorageJson(QURAN_PREFS_KEY, null)));
  const [lastRead, setLastRead] = useState(() => readStorageJson(LAST_READ_KEY, null));
  const [bookmarks, setBookmarks] = useState(() => normalizeBookmarks(readStorageJson(BOOKMARKS_KEY, [])));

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
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [flashedAyah, setFlashedAyah] = useState(null);
  const [copiedKey, setCopiedKey] = useState('');
  const [playingState, setPlayingState] = useState(null);
  const audioRef = useRef(null);
  const flashTimerRef = useRef(null);
  const copyTimerRef = useRef(null);

  const activeFont = useMemo(() => getQuranFont(prefs.fontId), [prefs.fontId]);
  const activeQari = useMemo(
    () => QURAN_QARIS.find((item) => item.id === prefs.qariId) ?? QURAN_QARIS[0],
    [prefs.qariId]
  );
  const pageStyle = useMemo(() => ({
    '--quran-ar-font': activeFont.family,
    '--quran-ar-lh': String(activeFont.lineHeight),
  }), [activeFont]);

  function updatePref(patch) {
    setPrefs((prev) => {
      const next = normalizePreferences({ ...prev, ...patch });
      writeStorageJson(QURAN_PREFS_KEY, next);
      return next;
    });
  }

  function flashAyah(ayahNumber) {
    if (flashTimerRef.current) window.clearTimeout(flashTimerRef.current);
    setFlashedAyah(ayahNumber);
    flashTimerRef.current = window.setTimeout(() => {
      setFlashedAyah(null);
      flashTimerRef.current = null;
    }, 3200);
  }

  function scrollToAyah(ayahNumber) {
    const el = document.getElementById(`ayat-${ayahNumber}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      flashAyah(ayahNumber);
      return true;
    }
    return false;
  }

  useEffect(() => () => {
    if (flashTimerRef.current) window.clearTimeout(flashTimerRef.current);
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
  }, []);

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
        setListStatus("Sedang offline atau API Al-Qur'an belum terjangkau. Menampilkan surah pilihan sementara.");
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
      setPlayingState(null);
    }
    if (!targetAyah) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }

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

  // Scroll cleanly to bookmarked / last-read ayah after surah renders
  useEffect(() => {
    if (!surahDetail || surahDetail.nomor !== surahNumber || !targetAyah) return undefined;

    let timer = null;
    const rafId = window.requestAnimationFrame(() => {
      if (!scrollToAyah(targetAyah)) {
        timer = window.setTimeout(() => {
          scrollToAyah(targetAyah);
        }, 120);
      }
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      if (timer) window.clearTimeout(timer);
    };
  }, [surahNumber, surahDetail?.nomor, targetAyah]);

  const filteredSurahs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return surahList.filter((s) => {
      if (filterPlace === 'Mekah' && s.tempatTurun !== 'Mekah') return false;
      if (filterPlace === 'Madinah' && s.tempatTurun !== 'Madinah') return false;
      if (!q) return true;
      return (
        String(s.nomor) === q ||
        (s.namaLatin || '').toLowerCase().includes(q) ||
        (s.arti || '').toLowerCase().includes(q)
      );
    });
  }, [surahList, search, filterPlace]);

  const filteredBookmarks = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return bookmarks;
    return bookmarks.filter((item) => (
      String(item.surah) === q ||
      String(item.ayah) === q ||
      `${item.surah}:${item.ayah}`.includes(q) ||
      (item.namaLatin || '').toLowerCase().includes(q) ||
      (item.excerpt || '').toLowerCase().includes(q)
    ));
  }, [bookmarks, search]);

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

  function toggleBookmark(surah, ayah) {
    const ayahNumber = typeof ayah === 'object' ? ayah.nomorAyat : ayah;
    const excerpt = typeof ayah === 'object' ? String(ayah.teksIndonesia ?? '').trim().slice(0, 96) : '';
    const key = `${surah.nomor}:${ayahNumber}`;
    setBookmarks((prev) => {
      const exists = prev.some((item) => `${item.surah}:${item.ayah}` === key);
      const next = exists
        ? prev.filter((item) => `${item.surah}:${item.ayah}` !== key)
        : normalizeBookmarks([
            {
              surah: surah.nomor,
              namaLatin: surah.namaLatin,
              ayah: ayahNumber,
              ...(excerpt ? { excerpt } : {}),
              savedAt: new Date().toISOString(),
            },
            ...prev,
          ]);
      writeStorageJson(BOOKMARKS_KEY, next);
      return next;
    });
  }

  function removeBookmark(surahNum, ayahNum) {
    const key = `${surahNum}:${ayahNum}`;
    setBookmarks((prev) => {
      const next = prev.filter((item) => `${item.surah}:${item.ayah}` !== key);
      writeStorageJson(BOOKMARKS_KEY, next);
      return next;
    });
  }

  function jumpToAyah(ayahNum) {
    const parsed = Number.parseInt(String(ayahNum), 10);
    if (!Number.isFinite(parsed) || parsed <= 0 || !surahNumber) return;
    navigate(buildAyahPath(surahNumber, parsed), { replace: true });
    scrollToAyah(parsed);
  }

  function stopAudio() {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setPlayingState(null);
  }

  function toggleAudio(mode, key, url, ayahNum = null) {
    if (!url || !audioRef.current) return;
    if (playingState?.key === key) {
      stopAudio();
      return;
    }
    audioRef.current.src = url;
    audioRef.current
      .play()
      .then(() => setPlayingState({ mode, key, ayahNum }))
      .catch(() => setPlayingState(null));
  }

  function handleAudioEnded() {
    if (playingState?.mode === 'ayah' && prefs.autoPlayNext && surahDetail?.ayat?.length) {
      const nextNum = playingState.ayahNum + 1;
      const nextAyah = surahDetail.ayat.find((item) => item.nomorAyat === nextNum);
      const nextUrl = pickQariAudioUrl(nextAyah?.audio, prefs.qariId);
      if (nextAyah && nextUrl && audioRef.current) {
        audioRef.current.src = nextUrl;
        audioRef.current
          .play()
          .then(() => {
            setPlayingState({
              mode: 'ayah',
              key: `${surahDetail.nomor}:${nextNum}`,
              ayahNum: nextNum,
            });
            scrollToAyah(nextNum);
          })
          .catch(() => setPlayingState(null));
        return;
      }
    }
    setPlayingState(null);
  }

  function handleQariChange(nextQariId) {
    updatePref({ qariId: nextQariId });
    if (playingState) stopAudio();
  }

  function buildShareText(surah, ayah) {
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://alikhlascgv.com';
    return `${ayah.teksArab}\n\n"${ayah.teksIndonesia}"\n(QS. ${surah.namaLatin}: ${ayah.nomorAyat})\n\n${origin}${buildAyahPath(surah.nomor, ayah.nomorAyat)}`;
  }

  function buildShareUrl(surah, ayah) {
    return `https://wa.me/?text=${encodeURIComponent(buildShareText(surah, ayah))}`;
  }

  async function handleCopyAyah(surah, ayah) {
    const key = `${surah.nomor}:${ayah.nomorAyat}`;
    const text = buildShareText(surah, ayah);
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        copied = true;
      } else {
        copied = copyTextFallback(text);
      }
    } catch {
      copied = copyTextFallback(text);
    }
    if (!copied) return;
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    setCopiedKey(key);
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedKey('');
      copyTimerRef.current = null;
    }, 2000);
  }

  // ── Surah Reader View ──
  if (surahNumber) {
    const fullAudioUrl = pickQariAudioUrl(surahDetail?.audioFull, prefs.qariId);
    return (
      <div className="quran-page" data-theme={prefs.theme} style={pageStyle}>
        <Header />
        <audio ref={audioRef} onEnded={handleAudioEnded} />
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

          <section className={`quran-body ${playingState ? 'has-mini-player' : ''}`}>
            <Container>
              <div className="quran-reader-toolbar">
                <div className="quran-toolbar-group quran-toolbar-compact">
                  <Link to="/quran" className="quran-tool-btn">
                    ← Daftar
                  </Link>
                  {surahDetail?.ayat?.length > 0 && (
                    <select
                      className="quran-jump-select"
                      aria-label="Lompat ke ayat"
                      defaultValue=""
                      onChange={(e) => {
                        if (!e.target.value) return;
                        jumpToAyah(e.target.value);
                        e.target.value = '';
                      }}
                    >
                      <option value="">Lompat Ayat</option>
                      {surahDetail.ayat.map((ayah) => (
                        <option key={ayah.nomorAyat} value={ayah.nomorAyat}>
                          Ayat {ayah.nomorAyat}
                        </option>
                      ))}
                    </select>
                  )}
                </div>
                <div className="quran-toolbar-group quran-toolbar-compact">
                  {fullAudioUrl && (
                    <button
                      type="button"
                      className={`quran-tool-btn ${playingState?.mode === 'full' ? 'is-active' : ''}`}
                      onClick={() => toggleAudio('full', 'full', fullAudioUrl)}
                    >
                      {playingState?.mode === 'full' ? '⏸ Jeda' : '▶ Surah'}
                    </button>
                  )}
                  <button
                    type="button"
                    className={`quran-tool-btn ${settingsOpen ? 'is-active' : ''}`}
                    aria-expanded={settingsOpen}
                    aria-controls="quran-settings-panel"
                    onClick={() => setSettingsOpen((v) => !v)}
                  >
                    Aa Tampilan
                  </button>
                </div>
              </div>

              {settingsOpen && (
                <section id="quran-settings-panel" className="quran-settings-panel" aria-label="Pengaturan baca Al-Qur'an">
                  <div className="quran-settings-block">
                    <span className="quran-settings-label">Jenis Huruf Arab</span>
                    <div className="quran-font-grid">
                      {QURAN_FONTS.map((font) => (
                        <button
                          key={font.id}
                          type="button"
                          className={`quran-font-option ${prefs.fontId === font.id ? 'is-active' : ''}`}
                          onClick={() => updatePref({ fontId: font.id })}
                        >
                          <span className="quran-font-sample" style={{ fontFamily: font.family }}>
                            بِسْمِ اللّٰهِ
                          </span>
                          <strong>{font.label}</strong>
                          <small>{font.desc}</small>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="quran-settings-row">
                    <div className="quran-settings-block">
                      <span className="quran-settings-label">Ukuran Huruf</span>
                      <div className="quran-size-control">
                        <button
                          type="button"
                          className="quran-tool-btn"
                          onClick={() => updatePref({ arabicSize: prefs.arabicSize - 2 })}
                          aria-label="Perkecil huruf Arab"
                        >
                          A-
                        </button>
                        <span className="quran-size-value">{prefs.arabicSize}px</span>
                        <button
                          type="button"
                          className="quran-tool-btn"
                          onClick={() => updatePref({ arabicSize: prefs.arabicSize + 2 })}
                          aria-label="Perbesar huruf Arab"
                        >
                          A+
                        </button>
                      </div>
                    </div>

                    <div className="quran-settings-block">
                      <span className="quran-settings-label">Tema Baca</span>
                      <div className="quran-theme-group">
                        {QURAN_THEMES.map((theme) => (
                          <button
                            key={theme.id}
                            type="button"
                            className={`quran-tool-btn ${prefs.theme === theme.id ? 'is-active' : ''}`}
                            onClick={() => updatePref({ theme: theme.id })}
                          >
                            {theme.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="quran-settings-row">
                    <div className="quran-settings-block">
                      <span className="quran-settings-label">Teks Pendamping</span>
                      <div className="quran-theme-group">
                        <button
                          type="button"
                          className={`quran-tool-btn ${prefs.showLatin ? 'is-active' : ''}`}
                          onClick={() => updatePref({ showLatin: !prefs.showLatin })}
                        >
                          Latin {prefs.showLatin ? 'ON' : 'OFF'}
                        </button>
                        <button
                          type="button"
                          className={`quran-tool-btn ${prefs.showTranslation ? 'is-active' : ''}`}
                          onClick={() => updatePref({ showTranslation: !prefs.showTranslation })}
                        >
                          Terjemah {prefs.showTranslation ? 'ON' : 'OFF'}
                        </button>
                      </div>
                    </div>

                    <div className="quran-settings-block">
                      <span className="quran-settings-label">Qari Murottal</span>
                      <div className="quran-qari-row">
                        <select
                          className="quran-jump-select quran-qari-select"
                          aria-label="Pilih Qari Murottal"
                          value={prefs.qariId}
                          onChange={(e) => handleQariChange(e.target.value)}
                        >
                          {QURAN_QARIS.map((qari) => (
                            <option key={qari.id} value={qari.id}>
                              {qari.label}
                            </option>
                          ))}
                        </select>
                        <label className="quran-autoplay-toggle">
                          <input
                            type="checkbox"
                            checked={prefs.autoPlayNext}
                            onChange={(e) => updatePref({ autoPlayNext: e.target.checked })}
                          />
                          <span>Auto-lanjut ayat</span>
                        </label>
                      </div>
                    </div>
                  </div>
                </section>
              )}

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
                      const isFlashed = flashedAyah === ayah.nomorAyat;
                      const isPlayingAyah =
                        playingState?.mode === 'ayah' && playingState.ayahNum === ayah.nomorAyat;
                      const ayahAudioUrl = pickQariAudioUrl(ayah.audio, prefs.qariId);

                      return (
                        <article
                          key={ayah.nomorAyat}
                          id={`ayat-${ayah.nomorAyat}`}
                          className={`quran-ayah-card ${isLastRead ? 'is-highlighted' : ''} ${isFlashed ? 'is-target-flash' : ''} ${isPlayingAyah ? 'is-playing' : ''}`}
                        >
                          <div className="quran-ayah-top">
                            <span className="quran-ayah-num">{ayah.nomorAyat}</span>
                            <div className="quran-ayah-actions">
                              {ayahAudioUrl && (
                                <button
                                  type="button"
                                  className={`quran-ayah-btn ${isPlayingAyah ? 'is-active' : ''}`}
                                  onClick={() => toggleAudio('ayah', ayahKey, ayahAudioUrl, ayah.nomorAyat)}
                                >
                                  {isPlayingAyah ? '⏸' : '▶'} Audio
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
                                onClick={() => toggleBookmark(surahDetail, ayah)}
                              >
                                {isBookmarked ? '★ Tersimpan' : '☆ Simpan'}
                              </button>
                              <button
                                type="button"
                                className={`quran-ayah-btn ${copiedKey === ayahKey ? 'is-active' : ''}`}
                                onClick={() => handleCopyAyah(surahDetail, ayah)}
                              >
                                {copiedKey === ayahKey ? '✓ Tersalin' : 'Salin'}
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

                          <p className="quran-ayah-ar" style={{ fontSize: `${prefs.arabicSize}px` }}>
                            {ayah.teksArab}
                            <span className="quran-ayah-end" aria-hidden="true">
                              {' '}۝{toArabicDigits(ayah.nomorAyat)}
                            </span>
                          </p>
                          {prefs.showLatin && ayah.teksLatin && (
                            <p className="quran-ayah-latin">{ayah.teksLatin}</p>
                          )}
                          {prefs.showTranslation && (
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

          {playingState && surahDetail && (
            <div className="quran-mini-player" role="status" aria-live="polite">
              <div className="quran-mini-meta">
                <strong>
                  {surahDetail.namaLatin}
                  {playingState.mode === 'ayah' ? ` · Ayat ${playingState.ayahNum}` : ' · Surah Penuh'}
                </strong>
                <span>{activeQari.label}</span>
              </div>
              <button type="button" className="quran-mini-stop" onClick={stopAudio}>
                ⏸ Hentikan
              </button>
            </div>
          )}
        </main>
        <Footer />
      </div>
    );
  }

  // ── Surah Directory View ──
  return (
    <div className="quran-page" data-theme={prefs.theme} style={pageStyle}>
      <Header />
      <main>
        <section className="quran-hero">
          <Container>
            <div className="quran-hero-top">
              <div>
                <div className="quran-hero-kicker">Al-Qur&apos;an Digital · Masjid Al Ikhlas CGV</div>
                <h1>Al-Qur&apos;an &amp; Terjemah</h1>
                <p>
                  114 surah lengkap pilihan font Utsmani, terjemah Kemenag RI, audio 5 qari, dan bookmark ayat akurat.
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
              <Link to={buildAyahPath(lastRead.surah, lastRead.ayah)} className="quran-last-read">
                <div>
                  <div className="quran-last-read-label">Terakhir Dibaca</div>
                  <div className="quran-last-read-title">
                    QS. {lastRead.namaLatin} · Ayat {lastRead.ayah}
                  </div>
                </div>
                <span className="quran-last-read-cta">Lanjutkan Baca →</span>
              </Link>
            )}

            <div className="quran-shortcuts" aria-label="Pintasan surah pilihan harian">
              <span className="quran-shortcuts-label">Surah Pilihan:</span>
              <div className="quran-shortcuts-row">
                {QUICK_SURAH_SHORTCUTS.map((item) => (
                  <Link
                    key={item.label}
                    to={buildAyahPath(item.surah, item.ayah)}
                    className="quran-shortcut-chip"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            {filterPlace === 'Bookmark' ? (
              filteredBookmarks.length === 0 ? (
                <div className="quran-empty">
                  {bookmarks.length === 0
                    ? 'Belum ada ayat yang disimpan. Buka sebuah surah lalu tekan "Simpan".'
                    : 'Tidak ada bookmark yang cocok dengan kata kunci pencarian.'}
                </div>
              ) : (
                <div className="quran-bookmark-list">
                  {filteredBookmarks.map((item) => (
                    <article key={`${item.surah}:${item.ayah}`} className="quran-bookmark-card">
                      <Link to={buildAyahPath(item.surah, item.ayah)} className="quran-bookmark-main">
                        <span className="quran-num-badge quran-bookmark-badge">
                          {item.surah}:{item.ayah}
                        </span>
                        <div className="quran-surah-meta">
                          <div className="quran-surah-name">
                            QS. {item.namaLatin} · Ayat {item.ayah}
                          </div>
                          {item.excerpt && (
                            <p className="quran-bookmark-excerpt">{item.excerpt}…</p>
                          )}
                        </div>
                      </Link>
                      <div className="quran-bookmark-actions">
                        <Link to={buildAyahPath(item.surah, item.ayah)} className="quran-tool-btn is-active">
                          Buka Ayat →
                        </Link>
                        <button
                          type="button"
                          className="quran-ayah-btn"
                          onClick={() => removeBookmark(item.surah, item.ayah)}
                          aria-label={`Hapus bookmark ${item.namaLatin} ayat ${item.ayah}`}
                        >
                          Hapus
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )
            ) : (
              <>
                {listStatus && <div className="quran-status-note">{listStatus}</div>}

                {listLoading && !surahList.length ? (
                  <div className="quran-empty">Memuat daftar 114 surah...</div>
                ) : filteredSurahs.length === 0 ? (
                  <div className="quran-empty">
                    Surah tidak ditemukan. Coba kata kunci atau nomor lain.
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
              </>
            )}
          </Container>
        </section>
      </main>
      <Footer />
    </div>
  );
}
