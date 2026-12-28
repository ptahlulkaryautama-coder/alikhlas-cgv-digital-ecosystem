import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logoUrl from '../../assets/official-logo.png';
import Button from '../common/Button.jsx';
import Container from '../common/Container.jsx';
import LiveKajianBanner from './LiveKajianBanner.jsx';
import '../../styles/liveKajian.css';

const defaultNavItems = [
  { label: 'Beranda', href: '/', iconKey: 'home', desc: 'Halaman Utama Portal' },
  { label: "Al-Qur'an", href: '/quran', iconKey: 'quran', desc: "Baca Al-Qur'an & Terjemah" },
  { label: 'Kiblat', href: '/kiblat', iconKey: 'kiblat', desc: 'Kompas & Arah Kiblat Akurat' },
  { label: 'Program', href: '/program', iconKey: 'program', desc: 'Kajian & Kegiatan Umat' },
  { label: 'Agenda', href: '/agenda', iconKey: 'agenda', desc: 'Jadwal Acara & Sholat' },
  { label: 'TPQ', href: '/tpq', iconKey: 'tpq', desc: "Pendidikan Al-Qur'an Santri" },
  { label: 'Kabar', href: '/kabar', iconKey: 'kabar', desc: 'Warta & Pengumuman DKM' },
  { label: 'Transparansi', href: '/transparansi', iconKey: 'transparansi', desc: 'Laporan Kas Terbuka & JPU' },
  { label: 'Donasi', href: '/donasi', iconKey: 'donasi', desc: 'Infaq Digital & QRIS' },
  { label: 'Kontak', href: '/kontak', iconKey: 'kontak', desc: 'Alamat & Hubungi DKM' },
];

function NavIcon({ name }) {
  const props = {
    viewBox: '0 0 24 24',
    width: 20,
    height: 20,
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };

  switch (name) {
    case 'home':
      return (
        <svg {...props}>
          <path d="M3 10.5L12 3l9 7.5" />
          <path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5" fill="currentColor" fillOpacity="0.12" />
          <path d="M9.5 21v-5.5a2.5 2.5 0 0 1 5 0V21" />
        </svg>
      );
    case 'quran':
      return (
        <svg {...props}>
          <path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z" fill="currentColor" fillOpacity="0.12" />
          <path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z" fill="currentColor" fillOpacity="0.12" />
          <path d="M5.5 9h3M5.5 12.5h3M15.5 9h3M15.5 12.5h3" />
        </svg>
      );
    case 'kiblat':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9.2" fill="currentColor" fillOpacity="0.12" />
          <polygon points="16.2 7.8 13.8 13.8 7.8 16.2 10.2 10.2 16.2 7.8" fill="currentColor" fillOpacity="0.22" />
          <circle cx="12" cy="12" r="1" fill="currentColor" />
        </svg>
      );
    case 'program':
      return (
        <svg {...props}>
          <path d="M12 3v2" />
          <path d="M12 5c-3 2-5 4.2-5 6.5h10C17 9.2 15 7 12 5z" fill="currentColor" fillOpacity="0.14" />
          <path d="M4 21v-7.5L6.5 12 9 13.5V21" />
          <path d="M15 21v-7.5L17.5 12 20 13.5V21" />
          <path d="M3 21h18" />
          <path d="M10.5 21v-3.5a1.5 1.5 0 0 1 3 0V21" />
        </svg>
      );
    case 'agenda':
      return (
        <svg {...props}>
          <rect x="3" y="4.5" width="18" height="16.5" rx="2.5" fill="currentColor" fillOpacity="0.12" />
          <path d="M16 2.5v4M8 2.5v4M3 9.5h18" />
          <circle cx="8" cy="13.5" r="1" fill="currentColor" />
          <circle cx="12" cy="13.5" r="1" fill="currentColor" />
          <circle cx="16" cy="13.5" r="1" fill="currentColor" />
          <circle cx="8" cy="17" r="1" fill="currentColor" />
          <circle cx="12" cy="17" r="1" fill="currentColor" />
        </svg>
      );
    case 'tpq':
      return (
        <svg {...props}>
          <path d="M22 10L12 5 2 10l10 5 10-5z" fill="currentColor" fillOpacity="0.14" />
          <path d="M6 12v5c0 1.8 2.7 3 6 3s6-1.2 6-3v-5" />
          <path d="M22 10v5" />
        </svg>
      );
    case 'kabar':
      return (
        <svg {...props}>
          <rect x="3" y="4" width="14" height="16" rx="2" fill="currentColor" fillOpacity="0.12" />
          <path d="M17 8h2a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5" />
          <path d="M7 8.5h6M7 12h6M7 15.5h4" />
        </svg>
      );
    case 'transparansi':
      return (
        <svg {...props}>
          <path d="M12 2.5l8 3.2v5.8c0 4.8-3.4 8.5-8 10-4.6-1.5-8-5.2-8-10V5.7l8-3.2z" fill="currentColor" fillOpacity="0.12" />
          <path d="M8.5 12.2l2.3 2.3 4.7-4.8" />
        </svg>
      );
    case 'donasi':
      return (
        <svg {...props}>
          <path
            d="M19.8 5.6a4.9 4.9 0 0 0-7 0L12 6.4l-.8-.8a4.9 4.9 0 0 0-7 7l.8.8L12 20.4l7-7 .8-.8a4.9 4.9 0 0 0 0-7z"
            fill="currentColor"
            fillOpacity="0.14"
          />
        </svg>
      );
    case 'kontak':
      return (
        <svg {...props}>
          <path
            d="M21 15.8v2.6a1.8 1.8 0 0 1-2 1.8 17.8 17.8 0 0 1-7.8-2.8 17.5 17.5 0 0 1-5.4-5.4A17.8 17.8 0 0 1 3 4.2a1.8 1.8 0 0 1 1.8-2h2.6a1.8 1.8 0 0 1 1.8 1.5c.1.9.3 1.8.6 2.6a1.8 1.8 0 0 1-.4 1.9l-1.1 1.1a14.4 14.4 0 0 0 5.4 5.4l1.1-1.1a1.8 1.8 0 0 1 1.9-.4c.8.3 1.7.5 2.6.6a1.8 1.8 0 0 1 1.5 2z"
            fill="currentColor"
            fillOpacity="0.12"
          />
        </svg>
      );
    case 'pwa':
      return (
        <svg {...props} width={18} height={18}>
          <rect x="6" y="2.5" width="12" height="19" rx="2.5" fill="currentColor" fillOpacity="0.1" />
          <path d="M12 8v6M9.5 11.5L12 14l2.5-2.5" />
          <path d="M10.5 18h3" />
        </svg>
      );
    case 'whatsapp':
      return (
        <svg {...props} width={18} height={18}>
          <path
            d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.6A8.5 8.5 0 1 1 20.5 11.5z"
            fill="currentColor"
            fillOpacity="0.12"
          />
          <path d="M9.5 9.2c.2-.3.5-.3.7-.3h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .5-.1.6l-.5.6c.5.9 1.2 1.6 2.1 2.1l.6-.5c.2-.2.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.5c0 .3-.1.5-.3.7-.4.4-1.2.6-2 .4a8.2 8.2 0 0 1-4.8-4.8c-.2-.8 0-1.6.4-2z" />
        </svg>
      );
    default:
      return null;
  }
}

export default function Header({ navItems = defaultNavItems, ctaHref = '/donasi' }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  // Close mobile menu automatically on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const closeMenu = () => setIsOpen(false);

  // Desktop navigation excludes Home (logo already points to /)
  const desktopNavItems = navItems.filter((item) => item.href !== '/');

  return (
    <>
      <LiveKajianBanner />
      <header className={`site-header ${isScrolled ? 'scrolled' : ''}`}>
        <Container as="nav" size="xl" className="site-nav" aria-label="Navigasi utama">
          <Link className="site-brand focus-ring" to="/" aria-label="Masjid Al Ikhlas Beranda">
            <span className="site-brand-logo">
              <img src={logoUrl} alt="Logo resmi Masjid Al Ikhlas" />
            </span>
            <span className="site-brand-text">
              <strong>Masjid Al Ikhlas</strong>
              <small>Cipta Greenville Batam</small>
            </span>
          </Link>

          <div className="site-nav-links">
            {desktopNavItems.map((item) => {
              const isActive = location.pathname === item.href || (item.href !== '/' && location.pathname.startsWith(item.href));
              if (item.href.startsWith('http')) {
                return (
                  <a key={item.href} href={item.href} className={isActive ? 'active' : ''}>
                    {item.label}
                  </a>
                );
              }
              return (
                <Link 
                  key={item.href} 
                  to={item.href} 
                  className={isActive ? 'active' : ''}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <Button href={ctaHref} variant="gold" className="site-nav-cta">
            Dukung Masjid
          </Button>

          <button
            className="menu-toggle focus-ring"
            type="button"
            aria-label={isOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsOpen((value) => !value)}
          >
            <span aria-hidden="true" />
          </button>
        </Container>
      </header>

      <div className={`mobile-menu ${isOpen ? 'is-open' : ''}`} id="mobile-menu" aria-hidden={!isOpen}>
          <div className="mobile-menu-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span className="mobile-brand-logo">
                <img src={logoUrl} alt="Logo resmi Masjid Al Ikhlas" />
              </span>
              <div>
                <strong>Masjid Al Ikhlas CGV</strong>
                <small>Cipta Greenville · Batam</small>
              </div>
            </div>
            <button
              type="button"
              className="mobile-menu-close-btn focus-ring"
              onClick={closeMenu}
              aria-label="Tutup menu navigasi"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          <div className="mobile-menu-section-label">
            <span>Jelajah Topik &amp; Layanan</span>
          </div>

          <nav className="mobile-menu-links" aria-label="Navigasi mobile">
            {navItems.map((item) => {
              const isActive = item.href === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(item.href);

              if (item.href.startsWith('http')) {
                return (
                  <a key={item.href} href={item.href} className={`mobile-nav-card ${isActive ? 'is-active' : ''}`} onClick={closeMenu}>
                    <span className="mobile-nav-card-icon" aria-hidden="true">
                      {item.iconKey ? <NavIcon name={item.iconKey} /> : (item.icon || <NavIcon name="home" />)}
                    </span>
                    <div className="mobile-nav-card-content">
                      <div className="mobile-nav-card-title">{item.label}</div>
                      {item.desc && <div className="mobile-nav-card-desc">{item.desc}</div>}
                    </div>
                  </a>
                );
              }
              return (
                <Link 
                  key={item.href} 
                  to={item.href} 
                  className={`mobile-nav-card ${isActive ? 'is-active' : ''}`} 
                  aria-current={isActive ? 'page' : undefined}
                  onClick={closeMenu}
                >
                  <span className="mobile-nav-card-icon" aria-hidden="true">
                    {item.iconKey ? <NavIcon name={item.iconKey} /> : (item.icon || <NavIcon name="home" />)}
                  </span>
                  <div className="mobile-nav-card-content">
                    <div className="mobile-nav-card-title">
                      <span>{item.label}</span>
                      {isActive && <span className="mobile-nav-card-badge">Aktif</span>}
                    </div>
                    {item.desc && <div className="mobile-nav-card-desc">{item.desc}</div>}
                  </div>
                </Link>
              );
            })}
          </nav>

          <div className="mobile-menu-footer-actions">
            <button
              type="button"
              className="mobile-menu-install-btn"
              onClick={() => {
                closeMenu();
                window.dispatchEvent(new CustomEvent('open-pwa-install-prompt'));
              }}
            >
              <NavIcon name="pwa" /> Pasang Aplikasi di HP (PWA)
            </button>
            <a 
              href="https://wa.me/6281375410997?text=Assalamu'alaikum%20DKM%20Masjid%20Al%20Ikhlas%20CGV" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="mobile-menu-wa-btn"
              onClick={closeMenu}
            >
              <NavIcon name="whatsapp" /> Hubungi Pengurus via WhatsApp
            </a>
            <Button href={ctaHref} variant="gold" className="mobile-menu-cta" onClick={closeMenu}>
              <NavIcon name="donasi" /> Dukung Masjid &amp; Infaq
            </Button>
          </div>
        </div>
    </>
  );
}
