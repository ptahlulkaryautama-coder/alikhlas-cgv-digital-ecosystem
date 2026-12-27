import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Container from '../common/Container.jsx';
import usePublicArticles from '../../hooks/usePublicArticles.js';
import '../../styles/hijrahFeed.css';

const FEED_PILLS = [
  { id: 'Semua', label: 'Semua', icon: 'all' },
  { id: 'Poster', label: 'Poster', icon: 'poster' },
  { id: 'Renungan', label: 'Renungan', icon: 'renungan' },
  { id: 'Hikmah', label: 'Hikmah', icon: 'hikmah' },
  { id: 'Ramadhan', label: 'Ramadhan', icon: 'ramadhan' },
  { id: 'Kajian', label: 'Kajian', icon: 'kajian' },
];

function PillIcon({ name }) {
  const props = {
    viewBox: '0 0 24 24',
    width: 15,
    height: 15,
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };
  switch (name) {
    case 'poster':
      return (
        <svg {...props}>
          <rect x="3" y="4" width="18" height="16" rx="2.5" />
          <circle cx="8.5" cy="9.5" r="1.5" />
          <path d="M21 15l-4.5-4.5L6 20" />
        </svg>
      );
    case 'renungan':
      return (
        <svg {...props}>
          <path d="M12 3a6.5 6.5 0 0 0 9 9 9 9 0 1 1-9-9z" />
        </svg>
      );
    case 'hikmah':
      return (
        <svg {...props}>
          <path d="M12 3l1.9 5.3L19.2 10l-5.3 1.9L12 17.2l-1.9-5.3L4.8 10l5.3-1.7z" />
        </svg>
      );
    case 'ramadhan':
      return (
        <svg {...props}>
          <path d="M12 4v2" />
          <path d="M12 6c-3 2-5 4-5 6h10c0-2-2-4-5-6z" />
          <path d="M5 20v-8h14v8" />
          <path d="M3 20h18" />
        </svg>
      );
    case 'kajian':
    case 'quran':
      return (
        <svg {...props}>
          <path d="M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2z" />
          <path d="M22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7z" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" />
        </svg>
      );
  }
}

const POSTER_THEMES = ['sand', 'emerald', 'warm'];

function buildWaShareUrl(article) {
  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://alikhlascgv.com';
  const text = `*${article.title}*\n\n${article.excerpt || ''}\n\nBaca selengkapnya di Masjid Al Ikhlas CGV:\n${origin}/kabar/${article.slug}`;
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

export default function HijrahFeedSection() {
  const { articles } = usePublicArticles();
  const [activeTab, setActiveTab] = useState('Semua');

  const counts = useMemo(() => {
    const map = { Semua: articles.length };
    for (const item of articles) {
      map[item.category] = (map[item.category] || 0) + 1;
    }
    return map;
  }, [articles]);

  const visibleItems = useMemo(() => {
    const base =
      activeTab === 'Semua'
        ? articles
        : articles.filter((item) => item.category === activeTab);
    return base.slice(0, 6);
  }, [articles, activeTab]);

  return (
    <section className="hijrah-feed-section" aria-labelledby="hijrah-feed-heading">
      <Container>
        <div className="hijrah-feed-head">
          <div>
            <div className="hijrah-feed-kicker">
              <span aria-hidden="true">●</span> Bacaan Singkat &amp; Poster Dakwah
            </div>
            <h2 id="hijrah-feed-heading" className="hijrah-feed-title">
              Inspirasi Harian Jamaah
            </h2>
          </div>
          <div className="hijrah-feed-head-links">
            <Link to="/quran" className="hijrah-feed-head-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
              <PillIcon name="quran" /> Buka Al-Qur&apos;an &amp; Terjemah →
            </Link>
          </div>
        </div>

        {/* HijrahApp-style Horizontal Category Pill Strip */}
        <div className="hijrah-pill-strip" role="tablist" aria-label="Filter bacaan & poster">
          {FEED_PILLS.map((pill) => {
            const isActive = activeTab === pill.id;
            const count = counts[pill.id] || 0;
            return (
              <button
                key={pill.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(pill.id)}
                className={`hijrah-pill ${isActive ? 'is-active' : ''}`}
              >
                <span className="hijrah-pill-icon" aria-hidden="true"><PillIcon name={pill.icon} /></span>
                <span>{pill.label}</span>
                {count > 0 && pill.id !== 'Semua' && (
                  <span className="hijrah-pill-count">{count}</span>
                )}
              </button>
            );
          })}
        </div>

        {/* Visual Feed Grid */}
        <div className="hijrah-feed-grid">
          {visibleItems.length === 0 ? (
            <div className="hijrah-feed-empty">
              Belum ada konten untuk kategori <strong>{activeTab}</strong>. Tambahkan lewat menu Admin Kabar (`/app/kabar`).
            </div>
          ) : (
            visibleItems.map((article, idx) => {
              const imageUrl = article.coverImage || article.image;
              const usePosterMode = !imageUrl || Boolean(article.posterCard);
              const theme = article.posterTheme || POSTER_THEMES[idx % POSTER_THEMES.length];

              return (
                <article
                  key={article.id || article.slug}
                  className={`hijrah-card ${usePosterMode ? `hijrah-card--${theme}` : 'hijrah-card--image'}`}
                >
                  <div className="hijrah-card-header">
                    <span className="hijrah-card-brand-chip">
                      <span className="hijrah-card-brand-dot" aria-hidden="true" />
                      {article.category}
                    </span>
                    <span className="hijrah-card-date">{article.date}</span>
                  </div>

                  {usePosterMode ? (
                    <div className="hijrah-card-poster-body">
                      <h3 className="hijrah-card-poster-title">{article.title}</h3>
                      {article.excerpt && (
                        <p className="hijrah-card-poster-quote">{article.excerpt}</p>
                      )}
                      {article.citation && (
                        <span className="hijrah-card-citation">{article.citation}</span>
                      )}
                    </div>
                  ) : (
                    <>
                      <img
                        src={imageUrl}
                        alt={article.title}
                        className="hijrah-card-bg-img"
                        loading="lazy"
                      />
                      <div className="hijrah-card-scrim" aria-hidden="true" />
                      <div className="hijrah-card-img-body">
                        <h3 className="hijrah-card-img-title">{article.title}</h3>
                        {article.excerpt && (
                          <p className="hijrah-card-img-excerpt">{article.excerpt}</p>
                        )}
                      </div>
                    </>
                  )}

                  <div className="hijrah-card-footer">
                    <span className="hijrah-card-meta">
                      {article.author || 'Masjid Al Ikhlas CGV'}
                    </span>
                    <div className="hijrah-card-actions">
                      <a
                        href={buildWaShareUrl(article)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hijrah-card-btn"
                        aria-label={`Bagikan ${article.title} ke WhatsApp`}
                      >
                        Share
                      </a>
                      <Link
                        to={`/kabar/${article.slug}`}
                        className="hijrah-card-btn hijrah-card-btn--primary"
                      >
                        Baca →
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>

        <div className="hijrah-feed-bottom-bar">
          <Link to="/kabar" className="hijrah-feed-head-link">
            Lihat Semua Artikel &amp; Poster →
          </Link>
          <span style={{ fontSize: '12px', color: '#5b6f64' }}>
            Dikelola langsung melalui Portal Admin Kabar Masjid
          </span>
        </div>
      </Container>
    </section>
  );
}
