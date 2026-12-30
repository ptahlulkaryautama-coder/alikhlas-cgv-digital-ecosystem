import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Footer from '../components/website/Footer.jsx';
import Header from '../components/website/Header.jsx';
import Container from '../components/common/Container.jsx';
import usePublicArticles from '../hooks/usePublicArticles.js';
import { SITE_URL, DEFAULT_OG_IMAGE, applyDocumentSeo } from '../services/seo.js';
import '../styles/home.css';
import '../styles/news.css';

// Category colour accent map — restrained, editorial
const CAT_COLORS = {
  Poster:   { bg: '#FDE8EC', text: '#9F1224' },
  Renungan: { bg: '#E6F4F2', text: '#0C5B54' },
  Hikmah:   { bg: '#FEF6E0', text: '#8A5A00' },
  TPQ:      { bg: '#E8F5EE', text: '#1A7A50' },
  Kajian:   { bg: '#FEF3E2', text: '#8A6200' },
  Sosial:   { bg: '#FDF4E3', text: '#8A6200' },
  Kegiatan: { bg: '#F0F4FF', text: '#2B4CB0' },
  Ramadhan: { bg: '#F5E8FE', text: '#6B2BA6' },
  Qurban:   { bg: '#FFF0E8', text: '#A63D1A' },
};

function renderInlineBold(text, keyPrefix = 'b') {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={`${keyPrefix}-${idx}`}>{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

function renderInlineText(text, { boldLeadIn = false } = {}) {
  const hasExplicitBold = /\*\*[^*]+\*\*/.test(text);
  if (boldLeadIn && !hasExplicitBold) {
    const colonIdx = text.indexOf(':');
    if (colonIdx > 0 && colonIdx <= 60) {
      const lead = text.slice(0, colonIdx + 1);
      const rest = text.slice(colonIdx + 1);
      return (
        <>
          <strong>{lead}</strong>
          {rest}
        </>
      );
    }
  }
  if (boldLeadIn && hasExplicitBold) {
    const colonIdx = text.indexOf(':');
    if (colonIdx > 0 && colonIdx <= 60 && !text.slice(0, colonIdx).includes('**')) {
      const lead = text.slice(0, colonIdx + 1);
      const rest = text.slice(colonIdx + 1);
      return (
        <>
          <strong>{lead}</strong>
          {renderInlineBold(rest, 'lead')}
        </>
      );
    }
  }
  return renderInlineBold(text);
}

function isSectionHeading(line) {
  if (line.startsWith('## ')) return true;
  if (line.length > 85 || line.endsWith('.') || line.endsWith(',')) return false;
  if (/^[•\-*]\s+/.test(line) || /^\d+\.\s+/.test(line)) return false;
  const upperWords = line
    .split(/\s+/)
    .filter((w) => /[A-Z]{2,}/.test(w) && w === w.toUpperCase());
  return upperWords.length >= 2 && /^[A-Z]/.test(line);
}

function parseArticleBlocks(rawBody) {
  if (!rawBody) return [];
  const lines = rawBody.split(/\r?\n/);
  const blocks = [];
  let paragraphLines = [];
  let currentList = null;

  const flushParagraph = () => {
    if (paragraphLines.length > 0) {
      const joined = paragraphLines.join(' ').trim();
      if (joined) {
        blocks.push({ type: 'paragraph', text: joined });
      }
      paragraphLines = [];
    }
  };

  const flushList = () => {
    if (currentList) {
      blocks.push(currentList);
      currentList = null;
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      flushParagraph();
      flushList();
      continue;
    }

    if (/^#{1,3}\s+/.test(line)) {
      flushParagraph();
      flushList();
      blocks.push({ type: 'heading', text: line.replace(/^#{1,3}\s+/, '').trim() });
      continue;
    }

    if (/^(Assalamu['’]alaikum|Wassalamu['’]alaikum)/i.test(line)) {
      flushParagraph();
      flushList();
      blocks.push({ type: 'greeting', text: line });
      continue;
    }

    if (/^[•\-]\s+/.test(line)) {
      flushParagraph();
      const item = line.replace(/^[•\-]\s+/, '').trim();
      if (!currentList || currentList.type !== 'ul') {
        flushList();
        currentList = { type: 'ul', items: [] };
      }
      currentList.items.push(item);
      continue;
    }

    if (/^\d+\.\s+/.test(line)) {
      flushParagraph();
      const item = line.replace(/^\d+\.\s+/, '').trim();
      if (!currentList || currentList.type !== 'ol') {
        flushList();
        currentList = { type: 'ol', items: [] };
      }
      currentList.items.push(item);
      continue;
    }

    if (isSectionHeading(line)) {
      flushParagraph();
      flushList();
      blocks.push({ type: 'heading', text: line });
      continue;
    }

    flushList();
    paragraphLines.push(line);
  }

  flushParagraph();
  flushList();
  return blocks;
}

export default function PublicNewsDetail() {
  const { slug } = useParams();
  const { articles: publicArticles, isLoading } = usePublicArticles();
  const [lightboxImg, setLightboxImg] = useState(null);

  const article = useMemo(() => {
    return publicArticles.find((item) => item.slug === slug) ?? null;
  }, [slug, publicArticles]);

  useEffect(() => {
    if (!article) return;
    applyDocumentSeo({
      title: article.seoTitle || `${article.title} — Masjid Al Ikhlas CGV`,
      description: article.seoDescription || article.excerpt || '',
      canonical: `${SITE_URL}/kabar/${article.slug}`,
      robots: 'index, follow',
      ogType: 'article',
      image: DEFAULT_OG_IMAGE,
    });
  }, [article]);

  const relatedArticles = useMemo(() => {
    if (!article) return [];
    
    // Explicitly related articles excluding current article and enforcing public status
    let list = (article.relatedSlugs || [])
      .map((s) => publicArticles.find((a) => a.slug === s && a.slug !== article.slug))
      .filter(Boolean);

    // Fallback matching category if list is short
    if (list.length < 2) {
      const categoryMatches = publicArticles.filter(
        (a) => a.category === article.category && a.slug !== article.slug && !list.some((existing) => existing.slug === a.slug)
      );
      list = [...list, ...categoryMatches];
    }

    return list.slice(0, 3);
  }, [article, publicArticles]);

  const galleryImages = useMemo(() => {
    if (!article?.galleryImages) return [];
    return article.galleryImages.filter((url) => typeof url === 'string' && url.length > 0);
  }, [article]);

  // Dynamic Contextual CTA block — based on article category
  const ctaData = useMemo(() => {
    if (!article) return null;
    if (article.category === 'TPQ') {
      return {
        title: 'Tertarik Mendaftarkan Santri ke TPQ?',
        description: 'TPQ Al Ikhlas CGV membuka kelas mengaji untuk anak-anak warga perumahan Cipta Greenville.',
        label: 'Lihat Program TPQ',
        href: '/program',
      };
    }
    if (article.category === 'Kajian') {
      return {
        title: 'Ikuti Jadwal Pengajian Rutin',
        description: 'Lihat jadwal kajian dan pengajian keluarga di Masjid Al Ikhlas Cipta Greenville.',
        label: 'Lihat Jadwal Kajian',
        href: '/program',
      };
    }
    if (article.category === 'Ramadhan') {
      return {
        title: 'Ambil Bagian dalam Semarak Ramadhan 1448 H',
        description: 'Salurkan infaq & sedekah terbaik Anda melalui BSI 1500600069 atau QRIS Masjid Al Ikhlas CGV, lalu konfirmasi via WhatsApp ke Bapak Bambang S. (+62 811-170-014).',
        label: article.ctaLabel || 'Salurkan Infaq Ramadhan 1448 H',
        href: article.ctaHref || '/donasi',
        waHref: `https://wa.me/62811170014?text=${encodeURIComponent("Assalamu'alaikum Pak Bambang S., saya ingin konfirmasi infaq/donasi Program Ramadhan 1448 H Masjid Al Ikhlas CGV.")}`,
        waLabel: 'Konfirmasi WA · Bambang S.',
      };
    }
    if (['Poster', 'Renungan', 'Hikmah'].includes(article.category)) {
      return {
        title: "Lanjutkan Tilawah & Bacaan Harian",
        description: "Baca Al-Qur'an lengkap dengan terjemah Bahasa Indonesia atau jelajahi artikel singkat dan poster dakwah lainnya.",
        label: article.ctaLabel || "Buka Al-Qur'an & Terjemah",
        href: article.ctaHref || '/quran',
      };
    }
    if (article.category === 'Sosial' || article.category === 'Donasi') {
      return {
        title: 'Salurkan Donasi & Sedekah Warga',
        description: 'Setiap infaq jamaah dipakai langsung untuk operasional TPQ anak-anak dan kegiatan sosial warga Cipta Greenville.',
        label: 'Lihat Kanal Donasi',
        href: '/donasi',
      };
    }
    return {
      title: 'Ikuti Agenda Kegiatan Masjid',
      description: 'Ikut kerja bakti, shalat Id, dan kegiatan warga lainnya di Masjid Al Ikhlas.',
      label: 'Lihat Agenda Masjid',
      href: '/agenda',
    };
  }, [article]);

  // Format structured blocks (headings, greetings, lists, paragraphs) from body text
  // MUST run before any early return to preserve React hook order.
  const articleBlocks = useMemo(() => {
    return parseArticleBlocks(article?.body || '');
  }, [article]);

  // ── Loading state while fetching remote Supabase article ─────────────────────
  if (!article && isLoading) {
    return (
      <div className="home-page">
        <Header />
        <main>
          <section className="page-hero">
            <Container>
              <div className="page-hero-content news-notfound-content">
                <h1>Memuat Artikel…</h1>
                <p>Sedang mengambil isi artikel terbaru dari server Masjid Al Ikhlas CGV.</p>
              </div>
            </Container>
          </section>
        </main>
        <Footer />
      </div>
    );
  }

  // ── Not-found state ──────────────────────────────────────────────────────────
  if (!article) {
    return (
      <div className="home-page">
        <Header />
        <main>
          <section className="page-hero">
            <Container>
              <div className="page-hero-content news-notfound-content">
                <span className="news-notfound-icon" aria-hidden="true">🔍</span>
                <h1>Kabar Belum Tersedia</h1>
                <p>Kabar ini belum tersedia atau masih dalam peninjauan.</p>
                <Link to="/kabar" className="button button-gold" style={{ marginTop: '24px', textDecoration: 'none' }}>
                  Kembali ke Kabar Masjid
                </Link>
              </div>
            </Container>
          </section>
        </main>
        <Footer />
      </div>
    );
  }

  const catStyle = CAT_COLORS[article.category];

  return (
    <div className="home-page">
      <Header />
      <main>

        {/* ── Article Hero ── */}
        <section className="page-hero page-hero--kabar" aria-labelledby="article-title">
          <Container>
            <div className="page-hero-content animate-fade-in">
              <div className="page-hero-kicker">
                <span
                  className="news-detail-cat-badge"
                  style={{
                    background: catStyle?.bg ?? '#E8F5EE',
                    color: catStyle?.text ?? '#1A7A50',
                    padding: '4px 14px',
                    borderRadius: '999px',
                    fontWeight: 700,
                    fontSize: '0.8rem',
                    letterSpacing: '0.05em'
                  }}
                >
                  {article.category}
                </span>
                <span className="kicker-sep" aria-hidden="true">·</span>
                <span style={{ fontWeight: 600, letterSpacing: '0.04em', fontSize: '0.85rem' }}>
                  {article.date}
                </span>
              </div>
              <h1 id="article-title">{article.title}</h1>
              <p>{article.excerpt}</p>
              {article.author && (
                <p className="news-detail-author-line">
                  Ditulis oleh <strong>{article.author}</strong>
                </p>
              )}
            </div>
          </Container>
        </section>

        {/* ── Cover Image — lifts out from hero ── */}
        {(article.coverImage || article.image) && (
          <div className="news-detail-cover-wrap">
            <img
              src={article.coverImage || article.image}
              alt={article.title}
              className="news-detail-cover-img"
            />
          </div>
        )}

        {/* ── Article Body ── */}
        <section className="news-detail-body-section">
          <Container>

            {/* Back link */}
            <Link to="/kabar" className="news-detail-back-link">
              <span aria-hidden="true">←</span> Kembali ke Kabar Masjid
            </Link>

            {/* Excerpt pull-quote */}
            {article.excerpt && (
              <blockquote className="news-detail-pullquote">
                "{article.excerpt}"
              </blockquote>
            )}

            {/* Body content — structured headings, lists, and paragraphs */}
            <article className="news-detail-content" aria-label={`Isi artikel: ${article.title}`}>
              {articleBlocks.map((block, idx) => {
                if (block.type === 'heading') {
                  return (
                    <h3 key={idx} className="news-detail-subheading">
                      {renderInlineText(block.text)}
                    </h3>
                  );
                }
                if (block.type === 'greeting') {
                  return (
                    <p key={idx} className="news-detail-greeting">
                      {block.text}
                    </p>
                  );
                }
                if (block.type === 'ul') {
                  return (
                    <ul key={idx} className="news-detail-list">
                      {block.items.map((item, i) => (
                        <li key={i}>{renderInlineText(item, { boldLeadIn: true })}</li>
                      ))}
                    </ul>
                  );
                }
                if (block.type === 'ol') {
                  return (
                    <ol key={idx} className="news-detail-olist">
                      {block.items.map((item, i) => (
                        <li key={i}>{renderInlineText(item, { boldLeadIn: true })}</li>
                      ))}
                    </ol>
                  );
                }
                return <p key={idx}>{renderInlineText(block.text)}</p>;
              })}
            </article>

            {/* Tags */}
            {article.tags?.length > 0 && (
              <div className="news-detail-tags" aria-label="Tag artikel">
                {article.tags.map((tag) => (
                  <span key={tag} className="news-detail-tag-chip">#{tag}</span>
                ))}
              </div>
            )}

            {/* Gallery — Render ONLY when valid galleryImages exist */}
            {galleryImages.length > 0 && (
              <section className="news-detail-gallery" aria-label="Foto kegiatan">
                <h3 className="news-detail-gallery-title">Dokumentasi &amp; Poster Resmi</h3>
                <div className="news-detail-gallery-grid">
                  {galleryImages.map((imgUrl, idx) => (
                    <button
                      key={idx}
                      type="button"
                      className="news-detail-gallery-item news-detail-gallery-btn"
                      onClick={() =>
                        setLightboxImg({
                          src: imgUrl,
                          alt: `Dokumentasi ${article.title} - Gambar ${idx + 1}`,
                        })
                      }
                      aria-label={`Perbesar gambar ${idx + 1}`}
                    >
                      <img
                        src={imgUrl}
                        alt={`Dokumentasi ${article.title} - Foto ${idx + 1}`}
                        loading="lazy"
                      />
                    </button>
                  ))}
                </div>
              </section>
            )}

            {/* Contextual CTA */}
            {ctaData && (
              <div className="page-cta-block animate-fade-in news-detail-cta">
                <h3>{ctaData.title}</h3>
                <p>{ctaData.description}</p>
                <div className="news-detail-cta-buttons">
                  <Link to={ctaData.href} className="button button-gold" style={{ textDecoration: 'none' }}>
                    {ctaData.label}
                  </Link>
                  {ctaData.waHref && (
                    <a
                      href={ctaData.waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="button button-outline"
                      style={{ textDecoration: 'none' }}
                    >
                      {ctaData.waLabel}
                    </a>
                  )}
                  <Link to="/kabar" className="button button-outline" style={{ textDecoration: 'none' }}>
                    Kembali ke Kabar Masjid
                  </Link>
                </div>
              </div>
            )}

          </Container>
        </section>

        {/* ── Related Articles ── */}
        {relatedArticles.length > 0 && (
          <section className="news-related-section" aria-label="Kabar terkait">
            <Container>
              <h2 className="news-related-title">Kabar Terkait</h2>
              <div className="kabar-grid news-related-grid">
                {relatedArticles.map((rel) => {
                  const relCat = CAT_COLORS[rel.category];
                  return (
                    <Link
                      key={rel.id}
                      to={`/kabar/${rel.slug}`}
                      style={{ textDecoration: 'none' }}
                    >
                      <article className="kabar-card">
                        {(rel.image || rel.coverImage) && (
                          <img
                            src={rel.image || rel.coverImage}
                            alt={rel.title}
                            className="kabar-card-image"
                            loading="lazy"
                          />
                        )}
                        <div className="kabar-card-body">
                          <div className="kabar-card-meta">
                            <span
                              className="kabar-card-category"
                              style={{
                                background: relCat?.bg ?? '#E8F5EE',
                                color: relCat?.text ?? '#1A7A50',
                                padding: '3px 10px',
                                borderRadius: '999px',
                                fontWeight: 700,
                              }}
                            >
                              {rel.category}
                            </span>
                            <span className="kabar-card-date">{rel.date}</span>
                          </div>
                          <h3 className="kabar-card-title">{rel.title}</h3>
                          <p className="kabar-card-excerpt">{rel.excerpt}</p>
                        </div>
                        <span className="kabar-card-link">
                          Baca selengkapnya <span aria-hidden="true">→</span>
                        </span>
                      </article>
                    </Link>
                  );
                })}
              </div>
            </Container>
          </section>
        )}

      </main>
      <Footer />

      {lightboxImg && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImg.alt}
          onClick={() => setLightboxImg(null)}
          className="news-lightbox-backdrop"
        >
          <div className="news-lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="news-lightbox-close"
              onClick={() => setLightboxImg(null)}
              aria-label="Tutup pratinjau gambar"
            >
              ×
            </button>
            <img src={lightboxImg.src} alt={lightboxImg.alt} className="news-lightbox-img" />
          </div>
        </div>
      )}
    </div>
  );
}
