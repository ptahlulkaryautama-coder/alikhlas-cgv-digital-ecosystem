import React from 'react';
import { useNavigate } from 'react-router-dom';
import usePublicArticles from '../../hooks/usePublicArticles.js';
import Container from '../common/Container.jsx';
import Button from '../common/Button.jsx';
import PosterCoverBanner from './PosterCoverBanner.jsx';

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

export default function KabarMasjidPreview() {
  const navigate = useNavigate();
  const { articles } = usePublicArticles();

  // Filter only public and published articles, sorted by date desc
  const latestArticles = React.useMemo(() => {
    const parseIndoDate = (dateStr = '') => {
      const months = {
        'Januari': 0, 'Februari': 1, 'Maret': 2, 'April': 3, 'Mei': 4, 'Juni': 5,
        'Juli': 6, 'Agustus': 7, 'September': 8, 'Oktober': 9, 'November': 10, 'Desember': 11
      };
      const parts = String(dateStr).split(' ');
      if (parts.length === 3 && months[parts[1]] !== undefined) {
        return new Date(parseInt(parts[2], 10), months[parts[1]], parseInt(parts[0], 10));
      }
      const parsed = new Date(dateStr);
      return Number.isNaN(parsed.getTime()) ? new Date(0) : parsed;
    };

    return [...articles]
      .sort((a, b) => parseIndoDate(b.date) - parseIndoDate(a.date))
      .slice(0, 3);
  }, [articles]);

  return (
    <section id="kabar" className="kabar-section" aria-labelledby="kabar-title">
      <Container>
        <div className="section-kicker-block wide">
          <p className="label">Warta dan Aktivitas</p>
          <h2 id="kabar-title" className="section-title">
            Kabar Terbaru
          </h2>
          <p className="section-copy">
            Cerita kegiatan warga, catatan pengajian, dan pengumuman DKM Masjid Al Ikhlas Cipta Greenville.
          </p>
        </div>
        <div className="kabar-layout">
          {latestArticles[0] && (() => {
            const artikel = latestArticles[0];
            const catStyle = CAT_COLORS[artikel.category];
            const imageUrl = artikel.coverImage || artikel.image;
            return (
              <article 
                className="kabar-card kabar-card-featured"
                key={artikel.id}
                onClick={() => navigate(`/kabar/${artikel.slug}`)}
                tabIndex={0}
                role="button"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    navigate(`/kabar/${artikel.slug}`);
                  }
                }}
                aria-label={`Baca artikel: ${artikel.title}`}
              >
                <div className="kabar-card-body">
                  {imageUrl ? (
                    <img
                      className="kabar-card-image"
                      src={imageUrl}
                      alt=""
                      loading="eager"
                      onError={(event) => { event.currentTarget.hidden = true; }}
                    />
                  ) : artikel.posterCard ? (
                    <PosterCoverBanner artikel={artikel} variant="featured" />
                  ) : null}
                  <div className="kabar-card-meta">
                    <span 
                      className="kabar-card-category"
                      style={{
                        background: catStyle?.bg ?? '#E8F5EE',
                        color: catStyle?.text ?? '#1A7A50',
                        padding: '3px 10px',
                        borderRadius: '999px',
                        fontWeight: 700
                      }}
                    >
                      {artikel.category}
                    </span>
                    <span className="kabar-card-date">{artikel.date}</span>
                  </div>
                  <h3 className="kabar-card-title">
                    {artikel.title}
                  </h3>
                  <p className="kabar-card-excerpt">
                    {artikel.excerpt}
                  </p>
                </div>
                <span className="kabar-card-link">
                  Baca selengkapnya <span aria-hidden="true">→</span>
                </span>
              </article>
            );
          })()}

          <div className="kabar-secondary-list">
            {latestArticles.slice(1, 3).map((artikel) => {
              const catStyle = CAT_COLORS[artikel.category];
              const imageUrl = artikel.coverImage || artikel.image;
              return (
                <article
                  className="kabar-card kabar-card-secondary"
                  key={artikel.id}
                  onClick={() => navigate(`/kabar/${artikel.slug}`)}
                  tabIndex={0}
                  role="button"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      navigate(`/kabar/${artikel.slug}`);
                    }
                  }}
                  aria-label={`Baca artikel: ${artikel.title}`}
                >
                  <div className="kabar-card-body">
                    {imageUrl ? (
                      <img
                        className="kabar-card-image kabar-card-image-secondary"
                        src={imageUrl}
                        alt=""
                        loading="eager"
                        onError={(event) => { event.currentTarget.hidden = true; }}
                      />
                    ) : artikel.posterCard ? (
                      <PosterCoverBanner artikel={artikel} variant="card" />
                    ) : null}
                    <div className="kabar-card-meta">
                      <span
                        className="kabar-card-category"
                        style={{
                          background: catStyle?.bg ?? '#E8F5EE',
                          color: catStyle?.text ?? '#1A7A50',
                          padding: '3px 10px',
                          borderRadius: '999px',
                          fontWeight: 700
                        }}
                      >
                        {artikel.category}
                      </span>
                      <span className="kabar-card-date">{artikel.date}</span>
                    </div>
                    <h3 className="kabar-card-title">
                      {artikel.title}
                    </h3>
                    <p className="kabar-card-excerpt">
                      {artikel.excerpt}
                    </p>
                  </div>
                  <span className="kabar-card-link">
                    Baca selengkapnya <span aria-hidden="true">→</span>
                  </span>
                </article>
              );
            })}
          </div>
        </div>
        <div className="kabar-section-footer">
          <Button href="/kabar" variant="primary">
            Lihat Semua Kabar
          </Button>
        </div>
      </Container>
    </section>
  );
}
