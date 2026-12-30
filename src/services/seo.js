/**
 * seo.js — Route-level SEO metadata & DOM updater for Masjid Al Ikhlas CGV.
 */

export const SITE_URL = 'https://alikhlascgv.com';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-masjid-al-ikhlas.jpg`;

export const ROUTE_SEO = {
  '/': {
    title: 'Masjid Al Ikhlas Cipta Greenville Batam — Jadwal Sholat, Kajian & TPQ',
    description:
      'Portal resmi Masjid Al Ikhlas Cipta Greenville, Tembesi, Batam. Jadwal sholat Kemenag Batam, kajian rutin, TPQ Al Mardhotillah, Al-Qur\'an, arah kiblat, & transparansi kas.',
  },
  '/program': {
    title: 'Program & Jadwal Kajian Rutin — Masjid Al Ikhlas Cipta Greenville Batam',
    description:
      'Jadwal lengkap kajian kitab, Bahasa Arab dasar, tahsin muslimah, kajian ummahat, parenting anak, dan kegiatan dakwah rutin Masjid Al Ikhlas CGV Batam.',
  },
  '/agenda': {
    title: 'Agenda & Kalender Kegiatan — Masjid Al Ikhlas Cipta Greenville Batam',
    description:
      'Kalender kegiatan warga, rapat DKM, gotong royong, dan peringatan hari besar Islam di Masjid Al Ikhlas Perumahan Cipta Greenville, Tembesi, Batam.',
  },
  '/tpq': {
    title: 'TPQ Al Mardhotillah Cipta Greenville — Pendidikan Al-Qur\'an Batam',
    description:
      'Informasi program belajar, jadwal kelas Senin–Jumat ba\'da Ashar–Maghrib, dan prestasi santri TPQ Al Mardhotillah Masjid Al Ikhlas Cipta Greenville Batam.',
  },
  '/tpq/daftar': {
    title: 'Pendaftaran Santri TPQ Al Mardhotillah — Masjid Al Ikhlas CGV Batam',
    description:
      'Informasi dan formulir pendaftaran santri baru TPQ Al Mardhotillah di lingkungan Masjid Al Ikhlas Perumahan Cipta Greenville, Tembesi, Batam.',
  },
  '/kabar': {
    title: 'Kabar Masjid, Poster & Renungan — Masjid Al Ikhlas Cipta Greenville Batam',
    description:
      'Warta kegiatan jamaah, pengumuman resmi DKM, informasi Ramadhan 1448 H, poster dakwah, dan renungan singkat Masjid Al Ikhlas Cipta Greenville Batam.',
  },
  '/quran': {
    title: 'Al-Qur\'an Digital & Terjemah Indonesia — Masjid Al Ikhlas CGV',
    description:
      'Baca Al-Qur\'an 114 surah lengkap dengan teks Arab dan terjemahan Bahasa Indonesia langsung dari portal resmi Masjid Al Ikhlas Cipta Greenville Batam.',
  },
  '/kiblat': {
    title: 'Kompas & Arah Kiblat Batam Akurat — Masjid Al Ikhlas CGV',
    description:
      'Petunjuk arah kiblat presisi untuk Masjid Al Ikhlas Cipta Greenville Batam (~293,1° Barat Laut) dilengkapi kompas live iOS/Android dan koordinat GPS lokal.',
  },
  '/transparansi': {
    title: 'Transparansi Laporan Kas Masjid & JPU — Masjid Al Ikhlas CGV Batam',
    description:
      'Laporan kas operasional masjid, arus infaq jamaah, dan dana sosial Jumat Peduli Umat (JPU) Masjid Al Ikhlas Cipta Greenville yang disahkan DKM.',
  },
  '/donasi': {
    title: 'Donasi, Infaq & QRIS Resmi — Masjid Al Ikhlas Cipta Greenville Batam',
    description:
      'Salurkan infaq, sedekah, dan donasi kegiatan Ramadhan melalui rekening resmi BSI 1500600069 a.n. Masjid AL IKHLAS CGV atau scan QRIS resmi DKM.',
  },
  '/kontak': {
    title: 'Kontak & Lokasi Masjid Al Ikhlas Cipta Greenville — Tembesi, Batam',
    description:
      'Alamat lengkap Masjid Al Ikhlas Perumahan Cipta Greenville Blok Townhouse, Tembesi, Batam, nomor WhatsApp pengurus DKM, dan petunjuk Google Maps.',
  },
};

function normalizePath(pathname = '/') {
  if (!pathname || pathname === '/') return '/';
  return pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
}

export function resolveRouteSeo(pathname = '/', articles = []) {
  const cleanPath = normalizePath(pathname);
  const canonical = `${SITE_URL}${cleanPath === '/' ? '/' : cleanPath}`;

  if (cleanPath.startsWith('/app') || cleanPath === '/login') {
    return {
      title: 'Portal Pengurus DKM — Masjid Al Ikhlas CGV',
      description: 'Area internal pengurus DKM Masjid Al Ikhlas Cipta Greenville.',
      canonical,
      robots: 'noindex, nofollow',
      ogType: 'website',
      image: DEFAULT_OG_IMAGE,
    };
  }

  if (cleanPath.startsWith('/kabar/')) {
    const slug = cleanPath.slice('/kabar/'.length);
    const article = Array.isArray(articles)
      ? articles.find((item) => item?.slug === slug)
      : null;

    if (article) {
      return {
        title: article.seoTitle || `${article.title} — Masjid Al Ikhlas CGV`,
        description: article.seoDescription || article.excerpt || ROUTE_SEO['/kabar'].description,
        canonical,
        robots: 'index, follow',
        ogType: 'article',
        image: DEFAULT_OG_IMAGE,
      };
    }
  }

  if (cleanPath.startsWith('/quran/')) {
    return {
      title: 'Baca Al-Qur\'an & Terjemah — Masjid Al Ikhlas CGV',
      description: ROUTE_SEO['/quran'].description,
      canonical,
      robots: 'index, follow',
      ogType: 'website',
      image: DEFAULT_OG_IMAGE,
    };
  }

  const matched = ROUTE_SEO[cleanPath] || ROUTE_SEO['/'];
  return {
    title: matched.title,
    description: matched.description,
    canonical,
    robots: 'index, follow',
    ogType: 'website',
    image: DEFAULT_OG_IMAGE,
  };
}

function upsertMeta(selector, attrs, content) {
  if (typeof document === 'undefined' || !content) return;
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, value));
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href) {
  if (typeof document === 'undefined' || !href) return;
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function applyDocumentSeo(meta) {
  if (typeof document === 'undefined' || !meta) return;
  if (meta.title) document.title = meta.title;
  upsertMeta('meta[name="description"]', { name: 'description' }, meta.description);
  upsertMeta('meta[name="robots"]', { name: 'robots' }, meta.robots || 'index, follow');
  upsertLink('canonical', meta.canonical);
  upsertMeta('meta[property="og:title"]', { property: 'og:title' }, meta.title);
  upsertMeta('meta[property="og:description"]', { property: 'og:description' }, meta.description);
  upsertMeta('meta[property="og:url"]', { property: 'og:url' }, meta.canonical);
  upsertMeta('meta[property="og:type"]', { property: 'og:type' }, meta.ogType || 'website');
  upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title' }, meta.title);
  upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description' }, meta.description);
}
