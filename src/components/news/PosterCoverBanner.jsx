/**
 * PosterCoverBanner.jsx — Editorial typographic Sanctuary poster visual
 * Used automatically when Poster / Renungan / Hikmah articles have no uploaded photo.
 */

const CATEGORY_THEME = {
  Poster: 'sand',
  Renungan: 'emerald',
  Hikmah: 'warm',
};

function resolveTheme(artikel) {
  if (artikel?.posterTheme && ['sand', 'emerald', 'warm'].includes(artikel.posterTheme)) {
    return artikel.posterTheme;
  }
  return CATEGORY_THEME[artikel?.category] || 'emerald';
}

export default function PosterCoverBanner({ artikel, variant = 'card' }) {
  const theme = resolveTheme(artikel);
  const category = artikel?.category || 'Poster';
  const title = artikel?.title || 'Warta Masjid Al Ikhlas';
  const citation = artikel?.citation || '';
  const isCompact = variant === 'compact';
  const showQuote = variant === 'featured' || variant === 'modal';
  const shortQuote = artikel?.excerpt
    ? String(artikel.excerpt).split('—')[0].trim()
    : '';

  if (isCompact) {
    return (
      <div
        className={`poster-cover-banner is-compact is-${theme}`}
        aria-hidden="true"
      >
        <span className="poster-cover-compact-cat">{category.slice(0, 1)}</span>
        <span className="poster-cover-compact-mark">✦</span>
      </div>
    );
  }

  return (
    <div
      className={`poster-cover-banner is-${variant} is-${theme}`}
      aria-hidden="true"
    >
      <div className="poster-cover-frame">
        <div className="poster-cover-top">
          <span className="poster-cover-brand">MASJID AL IKHLAS CGV</span>
          <span className="poster-cover-badge">{category}</span>
        </div>

        <div className="poster-cover-center">
          <span className="poster-cover-ornament">✦</span>
          <div className="poster-cover-title">{title}</div>
          {showQuote && shortQuote && shortQuote !== title && (
            <p className="poster-cover-quote">{shortQuote}</p>
          )}
        </div>

        <div className="poster-cover-bottom">
          {citation ? (
            <span className="poster-cover-citation">{citation}</span>
          ) : (
            <span className="poster-cover-citation">Dakwah · Cipta Greenville</span>
          )}
        </div>
      </div>
    </div>
  );
}
