import { Link } from 'react-router-dom';
import Container from '../common/Container.jsx';

export default function Footer() {
  return (
    <footer className="site-footer">
      <Container className="footer-grid">
        <div>
          <span className="footer-arabic">سُبْحَانَ اللَّهِ وَبِحَمْدِهِ</span>
          <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
            <strong>Masjid Al Ikhlas CGV</strong>
          </Link>
          <p>
            Rumah ibadah, tempat pengajian, kegiatan belajar TPQ, dan pelayanan sosial 
            bagi warga Perumahan Cipta Greenville, Tembesi, Batam.
          </p>
        </div>
        <div className="footer-links">
          <div>
            <strong>Navigasi Utama</strong>
            <Link to="/kiblat">Arah Kiblat</Link>
            <Link to="/program">Program Kajian</Link>
            <Link to="/agenda">Agenda Masjid</Link>
            <Link to="/kabar">Kabar Masjid</Link>
            <Link to="/transparansi">Transparansi</Link>
            <Link to="/donasi">Donasi dan Infaq</Link>
            <Link to="/kontak">Kontak DKM</Link>
          </div>
          <div>
            <strong>Infaq dan Akses</strong>
            <Link to="/donasi">Rekening BSI dan QRIS</Link>
            <a
              href="https://wa.me/62811170014?text=Assalamu'alaikum%20Pak%20Bambang%20S.%2C%20saya%20ingin%20konfirmasi%20infaq%2Fdonasi%20Masjid%20Al%20Ikhlas%20CGV."
              target="_blank"
              rel="noopener noreferrer"
            >
              Konfirmasi Infaq (Bambang S.)
            </a>
            <Link to="/transparansi">Status Verifikasi Kas</Link>
            <Link to="/login">Portal Pengurus</Link>
          </div>
          <div>
            <strong>Kontak dan Alamat</strong>
            <a href="https://wa.me/6281375410997" target="_blank" rel="noopener noreferrer">WhatsApp Pengurus</a>
            <a href="https://maps.google.com/?q=Cipta%20Greenville%20Tembesi%20Batam" target="_blank" rel="noopener noreferrer">Petunjuk Lokasi Maps</a>
            <span style={{ display: 'block', color: 'rgba(255, 255, 255, 0.45)', marginTop: '12px', fontSize: '12px', lineHeight: 1.5 }}>
              Perumahan Cipta Greenville, Blok Townhouse, Tembesi, Batam, Kepri.
            </span>
          </div>
        </div>
      </Container>
      <Container className="footer-bottom" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', paddingBottom: '88px' }}>
        <span>
          © {new Date().getFullYear()} DKM Masjid Al Ikhlas Cipta Greenville Batam.
        </span>
        <span style={{ color: 'rgba(255, 255, 255, 0.55)', fontSize: '13px', fontWeight: 600 }}>
          Bank Syariah Indonesia (BSI) 1500600069 · a.n Masjid Al Ikhlas CGV
        </span>
        <span style={{ color: 'rgba(255, 255, 255, 0.65)', fontSize: '13px' }}>
          Made by{' '}
          <a
            href="https://ahlulfirdaus.com"
            target="_blank"
            rel="noopener"
            style={{ color: '#c9a55a', fontWeight: 700, textDecoration: 'underline', textUnderlineOffset: '3px' }}
          >
            ahlulfirdaus.com
          </a>
        </span>
      </Container>
    </footer>
  );
}
