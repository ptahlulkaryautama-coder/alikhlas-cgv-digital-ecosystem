import DashboardLayout from '../components/dashboard/DashboardLayout.jsx';
import DonationKpi from '../components/donation/DonationKpi.jsx';
import { donationInfo, donationPrograms, ramadhan1448hCampaign } from '../data/siteContent.js';
import qrisUrl from '../assets/qris-alikhlas.png';
import '../styles/dashboard.css';
import '../styles/financeAdmin.css';

export default function DonationAdmin() {
  return (
    <DashboardLayout
      title="Donasi & Infaq"
      subtitle="Monitoring Saluran Donasi"
      activeId="donasi"
      period="Desember 2026"
    >
      <div className="db-page-container">
        {/* ── Top Module Banner ────────────────────────────────────────── */}
        <div className="db-top-banner">
          <div className="db-banner-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
          </div>
          <div className="db-banner-content">
            <div className="db-banner-title">Monitoring Saluran &amp; Penggalangan Donasi</div>
            <div className="db-banner-sub">Masjid Al Ikhlas Cipta Greenville · DKM Al Ikhlas CGV</div>
          </div>
        </div>

        {/* ── Page Header ────────────────────────────────────────────── */}
        <div className="db-pg-header" style={{ flexWrap: 'wrap', gap: '16px', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div className="db-pg-eyebrow">MONITORING INFAQ</div>
            <h1 className="db-pg-title">
              Pengelolaan Donasi<br />
              <em>Amanah &amp; Akuntabel</em>
            </h1>
            <p className="db-pg-desc">Informasi rekapitulasi penggalangan dana dan transparansi masuk bulanan</p>
          </div>
          
          {/* Action buttons (Disabled) */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button className="fin-btn" disabled style={{ cursor: 'not-allowed', color: 'var(--db-text-3)', borderColor: 'rgba(12,24,16,.15)' }}>
              ➕ Tambah Program <span style={{ fontSize: '9px', fontWeight: 600, color: 'var(--db-warn-text)', background: 'var(--db-warn-bg)', padding: '1px 4px', borderRadius: '3px', marginLeft: '4px' }}>belum aktif</span>
            </button>
            <button className="fin-btn" disabled style={{ cursor: 'not-allowed', color: 'var(--db-text-3)', borderColor: 'rgba(12,24,16,.15)' }}>
              📥 Export Donasi <span style={{ fontSize: '9px', fontWeight: 600, color: 'var(--db-warn-text)', background: 'var(--db-warn-bg)', padding: '1px 4px', borderRadius: '3px', marginLeft: '4px' }}>belum aktif</span>
            </button>
            <button className="fin-btn" disabled style={{ cursor: 'not-allowed', color: 'var(--db-text-3)', borderColor: 'rgba(12,24,16,.15)' }}>
              🔄 Sinkronisasi <span style={{ fontSize: '9px', fontWeight: 600, color: 'var(--db-up-text)', background: 'var(--db-up-bg)', padding: '1px 4px', borderRadius: '3px', marginLeft: '4px' }}>read-only</span>
            </button>
          </div>
        </div>

        {/* ── Read-only Notice Card ────────────────────────────────────── */}
        <div 
          className="db-card" 
          style={{ 
            background: 'var(--db-warn-bg)', 
            border: '1px solid rgba(122,75,10,.18)', 
            borderRadius: '12px', 
            padding: '16px 20px', 
            marginBottom: '24px',
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
          }}
        >
          <span style={{ fontSize: '22px' }}>🔒</span>
          <div>
            <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--db-warn-text)' }}>
              Privasi &amp; Keamanan Data Jamaah
            </div>
            <div style={{ fontSize: '12px', color: 'var(--db-text-2)', marginTop: '2px', lineHeight: 1.5 }}>
              Nama donatur, nomor telepon, dan catatan pribadi tidak ditampilkan pada modul monitoring publik. Pencatatan rinci transaksi keuangan dikelola oleh Bendahara di buku kas internal (`/app/keuangan`).
            </div>
          </div>
        </div>

        {/* ── Public Donation Page Preview / Link ──────────────────────── */}
        <div 
          className="db-card" 
          style={{ 
            background: 'var(--db-up-bg)', 
            border: '1px solid rgba(15,97,48,.15)', 
            borderRadius: '12px', 
            padding: '16px 20px', 
            marginBottom: '28px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '20px' }}>🌐</span>
            <div style={{ fontSize: '13px', color: 'var(--db-up-text)', lineHeight: 1.5 }}>
              Halaman publik Donasi &amp; Infaq menyediakan informasi rekening dan QRIS untuk jamaah.
            </div>
          </div>
          <a 
            href="/donasi" 
            className="db-chip g"
            style={{ textDecoration: 'none', fontWeight: 700, padding: '6px 16px', borderRadius: '6px', fontSize: '12px', boxShadow: 'var(--db-sh-sm)' }}
          >
            Pratinjau Halaman Donasi Publik →
          </a>
        </div>

        {/* ── KPI Summary Cards ────────────────────────────────────────── */}
        <DonationKpi />

        {/* ── Account Overview & QRIS / Rekening Display ───────────────── */}
        <div className="db-sec-eyebrow" style={{ marginTop: '24px' }}>Saluran Penerimaan Infaq &amp; Rekening Resmi</div>
        <div className="fin-info-grid" style={{ marginTop: '12px', marginBottom: '28px' }}>
          <div className="fin-info-card">
            <div className="fin-info-label">REKENING BANK DKM AL IKHLAS</div>
            <div className="fin-info-title" style={{ fontSize: '18px', color: '#0c2b1d' }}>BSI · 1500600069</div>
            <div className="fin-info-value" style={{ marginTop: '10px', fontSize: '12.5px', lineHeight: 1.6 }}>
              <strong>a.n. Masjid Al Ikhlas Cipta Green Ville</strong><br />
              Rekening utama penerimaan infaq dan donasi jamaah. Seluruh saldo terhubung ke laporan buku kas bulanan DKM.<br /><br />
              <strong>Kontak Konfirmasi Transfer (WhatsApp):</strong><br />
              <a href="https://wa.me/62811170014" target="_blank" rel="noopener noreferrer" style={{ color: '#0c2b1d', fontWeight: 600, textDecoration: 'none' }}>
                +62 811-170-014
              </a> (Bambang S. - Bendahara DKM)
            </div>
          </div>

          <div className="fin-info-card" style={{ display: 'flex', alignItems: 'center', gap: '20px', justifyContent: 'space-between' }}>
            <div style={{ flex: 1 }}>
              <div className="fin-info-label">QRIS STANDAR NASIONAL</div>
              <div className="fin-info-title" style={{ fontSize: '16px', color: '#0c2b1d' }}>MASJID AL IKHLAS CGV</div>
              <div className="fin-info-value" style={{ fontSize: '11.5px', color: '#6b7f74', marginTop: '6px', lineHeight: 1.6 }}>
                NMID: ID1024337942592<br />
                Menerima donasi digital via GoPay, OVO, ShopeePay, Dana, LinkAja, &amp; Mobile Banking.
              </div>
            </div>
            <img 
              src={qrisUrl} 
              alt="QRIS Donasi Masjid" 
              style={{ width: '96px', height: '96px', objectFit: 'contain', border: '1px solid #E5E5E5', borderRadius: '8px', padding: '4px', background: '#fff' }} 
            />
          </div>
        </div>

        {/* ── Featured Campaign: Semarak Ramadhan 1448 H ────────────────── */}
        <div className="db-sec-eyebrow" style={{ marginTop: '24px' }}>Kampanye Utama Aktif</div>
        <div
          className="db-card"
          style={{
            marginTop: '12px',
            marginBottom: '24px',
            padding: '20px',
            background: 'linear-gradient(155deg, #0b2d1d 0%, #14432d 100%)',
            color: '#f8f5ec',
            border: '1px solid rgba(201, 165, 90, 0.35)',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', alignItems: 'center' }}>
            <img
              src={ramadhan1448hCampaign.bannerImage}
              alt="Banner Semarak Ramadhan 1448 H"
              style={{
                width: '260px',
                maxWidth: '100%',
                borderRadius: '12px',
                border: '1px solid rgba(255,255,255,0.16)',
                objectFit: 'cover',
              }}
            />
            <div style={{ flex: 1, minWidth: '240px' }}>
              <span className="db-chip o" style={{ fontSize: '10px', marginBottom: '8px', display: 'inline-block' }}>
                Aktif · Ramadhan 1448 H
              </span>
              <h3 style={{ margin: '0 0 6px 0', fontSize: '18px', color: '#ffffff' }}>
                {ramadhan1448hCampaign.title}
              </h3>
              <p style={{ margin: '0 0 12px 0', fontSize: '12.5px', color: 'rgba(248,245,236,0.85)', lineHeight: 1.55 }}>
                “{ramadhan1448hCampaign.tagline}” · Target: <strong>{ramadhan1448hCampaign.targetFormatted}</strong> ({ramadhan1448hCampaign.pillars.length} program · {ramadhan1448hCampaign.rabItems.length} pos RAB).
                Konfirmasi WA: <strong>{donationInfo.confirmationPhone} ({donationInfo.confirmationName})</strong>.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                <a
                  href="/donasi#ramadhan-1448h"
                  className="db-chip g"
                  style={{ textDecoration: 'none', padding: '6px 14px', fontSize: '11.5px', fontWeight: 700 }}
                >
                  Lihat di Halaman Donasi →
                </a>
                <a
                  href={`/kabar/${ramadhan1448hCampaign.articleSlug}`}
                  className="db-chip"
                  style={{ textDecoration: 'none', padding: '6px 14px', fontSize: '11.5px', fontWeight: 700, background: 'rgba(255,255,255,0.12)', color: '#f8f5ec' }}
                >
                  Buka Artikel Ajakan →
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ── Live Allocation Pillars (Synced with siteContent.donationPrograms) ── */}
        <div className="db-sec-eyebrow" style={{ marginTop: '24px' }}>Pos Penyaluran Infaq Resmi</div>
        <div className="db-grid-2" style={{ marginTop: '12px', marginBottom: '28px' }}>
          {donationPrograms.map((item) => (
            <div className="db-card" key={item.title} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '18px 20px' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                  <div className="db-card-title" style={{ fontSize: '14.5px', fontWeight: 700 }}>{item.title}</div>
                  <span className="db-chip g" style={{ fontSize: '10px', padding: '2px 8px' }}>
                    Aktif
                  </span>
                </div>
                <div style={{ fontSize: '12.5px', color: 'var(--db-text-3)', lineHeight: 1.6 }}>
                  {item.description}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ── Context links / Quick Navigation ─────────────────────────── */}
        <div className="db-sec-eyebrow" style={{ marginTop: '32px' }}>Tautan Cepat</div>
        <div className="db-quick-link-grid">
          {[
            {
              icon: '🌐',
              label: 'Portal Donasi (Website)',
              href: '/donasi',
              desc: 'Buka halaman Donasi publik untuk warga.',
            },
            {
              icon: '📋',
              label: 'Buku Kas Keuangan',
              href: '/app/keuangan',
              desc: 'Lihat buku kas keuangan internal DKM.',
            },
            {
              icon: '📊',
              label: 'Dashboard Utama',
              href: '/app',
              desc: 'Kembali ke ringkasan panel admin utama.',
            },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="db-quick-link-card"
            >
              <div className="card-icon-wrapper">
                {link.icon}
              </div>
              <div className="card-title">{link.label}</div>
              <div className="card-desc">{link.desc}</div>
            </a>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
