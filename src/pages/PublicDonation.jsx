import { useState } from 'react';
import { Link } from 'react-router-dom';
import DonationSection from '../components/website/DonationSection.jsx';
import Footer from '../components/website/Footer.jsx';
import Header from '../components/website/Header.jsx';
import { donationInfo, ramadhan1448hCampaign } from '../data/siteContent.js';
import DonationInfo from '../components/transparency/DonationInfo.jsx';
import Container from '../components/common/Container.jsx';
import '../styles/home.css';
import '../styles/transparency.css';

const RAMADHAN_WA_URL = `https://wa.me/62811170014?text=${encodeURIComponent(
  "Assalamu'alaikum Pak Bambang S., saya ingin konfirmasi infaq/sedekah Program Semarak Ramadhan 1448 H Masjid Al Ikhlas CGV."
)}`;

export default function PublicDonation() {
  const [showRabDetail, setShowRabDetail] = useState(true);
  const [lightboxImage, setLightboxImage] = useState(null);

  return (
    <div className="home-page">
      <Header />
      <main>
        {/* Page Hero Section */}
        <section className="page-hero page-hero--donasi">
          <Container>
            <div className="page-hero-content animate-fade-in">
              <div className="page-hero-kicker">
                <span>Kanal Donasi dan Infaq</span>
                <span className="kicker-sep" aria-hidden="true">·</span>
                <span className="kicker-arabic">الصدقة والأمانة</span>
              </div>
              <h1>Kanal Donasi dan Infaq</h1>
              <p>
                Infaq jamaah membantu membiayai operasional masjid, kegiatan belajar TPQ, kajian rutin, program Ramadhan 1448 H, dan kebutuhan sosial warga.
              </p>
            </div>
          </Container>
        </section>

        {/* 0. Featured Campaign: Semarak Ramadhan 1448 H */}
        <section
          id="ramadhan-1448h"
          aria-labelledby="ramadhan-campaign-title"
          style={{ paddingBlock: '44px 16px' }}
        >
          <Container>
            <div
              style={{
                background: 'linear-gradient(155deg, #0b2d1d 0%, #123e29 60%, #0d2f20 100%)',
                borderRadius: '20px',
                padding: '28px',
                color: '#f8f5ec',
                boxShadow: '0 18px 40px rgba(12, 43, 29, 0.16)',
                border: '1px solid rgba(201, 165, 90, 0.35)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: '16px',
                  marginBottom: '20px',
                }}
              >
                <div style={{ maxWidth: '640px' }}>
                  <span
                    style={{
                      display: 'inline-block',
                      padding: '4px 12px',
                      borderRadius: '999px',
                      background: 'rgba(201, 165, 90, 0.2)',
                      border: '1px solid rgba(201, 165, 90, 0.5)',
                      color: '#f1d48f',
                      fontSize: '11.5px',
                      fontWeight: 700,
                      letterSpacing: '0.08em',
                      marginBottom: '10px',
                    }}
                  >
                    PROGRAM SPESIAL RAMADHAN 1448 H
                  </span>
                  <h2
                    id="ramadhan-campaign-title"
                    style={{ margin: '0 0 8px 0', fontSize: 'clamp(1.5rem, 3vw, 2.1rem)', color: '#ffffff' }}
                  >
                    {ramadhan1448hCampaign.title}
                  </h2>
                  <p style={{ margin: 0, color: 'rgba(248, 245, 236, 0.88)', fontSize: '15px', lineHeight: 1.6 }}>
                    “{ramadhan1448hCampaign.tagline}” — Mari doakan, dukung, dan ambil bagian dalam 6 program kebaikan Ramadhan di {ramadhan1448hCampaign.location}.
                  </p>
                </div>

                <div
                  style={{
                    background: 'rgba(201, 165, 90, 0.16)',
                    border: '1px solid rgba(201, 165, 90, 0.55)',
                    borderRadius: '14px',
                    padding: '14px 20px',
                    minWidth: '220px',
                  }}
                >
                  <div style={{ fontSize: '11.5px', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#f1d48f', fontWeight: 700 }}>
                    Kebutuhan Anggaran
                  </div>
                  <div style={{ fontSize: '1.65rem', fontWeight: 800, color: '#ffffff', marginTop: '4px' }}>
                    {ramadhan1448hCampaign.targetFormatted}
                  </div>
                  <div style={{ fontSize: '12px', color: 'rgba(248, 245, 236, 0.8)', marginTop: '4px' }}>
                    Konfirmasi WA: {donationInfo.confirmationPhone} ({donationInfo.confirmationName})
                  </div>
                </div>
              </div>

              {/* Banner Image */}
              <div
                onClick={() => setLightboxImage({ src: ramadhan1448hCampaign.bannerImage, alt: 'Banner Semarak Ramadhan 1448 H Masjid Al Ikhlas CGV' })}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setLightboxImage({ src: ramadhan1448hCampaign.bannerImage, alt: 'Banner Semarak Ramadhan 1448 H Masjid Al Ikhlas CGV' });
                  }
                }}
                style={{
                  borderRadius: '14px',
                  overflow: 'hidden',
                  border: '1px solid rgba(255, 255, 255, 0.16)',
                  cursor: 'zoom-in',
                  marginBottom: '18px',
                  background: '#081d13',
                }}
              >
                <img
                  src={ramadhan1448hCampaign.bannerImage}
                  alt="Banner Semarak Ramadhan 1448 H Masjid Al Ikhlas CGV"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                />
              </div>

              {/* 6 Pillar Chips */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px' }}>
                {ramadhan1448hCampaign.pillars.map((pillar) => (
                  <span
                    key={pillar}
                    style={{
                      background: 'rgba(255, 255, 255, 0.1)',
                      border: '1px solid rgba(255, 255, 255, 0.18)',
                      color: '#f8f5ec',
                      padding: '6px 12px',
                      borderRadius: '999px',
                      fontSize: '12.5px',
                      fontWeight: 600,
                    }}
                  >
                    ✓ {pillar}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
                <a
                  href="#donasi-transparansi"
                  className="transparency-hero-btn transparency-hero-btn-gold"
                  style={{ textDecoration: 'none' }}
                >
                  Transfer BSI / Scan QRIS
                </a>
                <a
                  href={RAMADHAN_WA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transparency-hero-btn transparency-hero-btn-outline"
                  style={{ textDecoration: 'none', color: '#f8f5ec', borderColor: 'rgba(248, 245, 236, 0.35)' }}
                >
                  Konfirmasi WA · {donationInfo.confirmationName} ({donationInfo.confirmationPhone})
                </a>
                <Link
                  to={`/kabar/${ramadhan1448hCampaign.articleSlug}`}
                  className="transparency-hero-btn transparency-hero-btn-outline"
                  style={{ textDecoration: 'none', color: '#f1d48f', borderColor: 'rgba(201, 165, 90, 0.45)' }}
                >
                  Baca Artikel Ajakan →
                </Link>
              </div>

              {/* Toggleable 14-item RAB & Poster Resmi */}
              <div style={{ marginTop: '22px', paddingTop: '18px', borderTop: '1px solid rgba(255, 255, 255, 0.14)' }}>
                <button
                  type="button"
                  onClick={() => setShowRabDetail((prev) => !prev)}
                  style={{
                    background: 'rgba(255, 255, 255, 0.08)',
                    border: '1px solid rgba(201, 165, 90, 0.45)',
                    color: '#f1d48f',
                    padding: '8px 16px',
                    borderRadius: '10px',
                    fontSize: '13px',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  {showRabDetail ? '▾ Sembunyikan Rincian RAB (14 Item) & Poster Resmi' : '▸ Lihat Rincian RAB (14 Item) & Poster Resmi'}
                </button>

                {showRabDetail && (
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
                      gap: '20px',
                      marginTop: '18px',
                      alignItems: 'start',
                    }}
                  >
                    {/* Zoomable Portrait RAB Poster */}
                    <figure
                      style={{
                        margin: 0,
                        background: '#ffffff',
                        borderRadius: '12px',
                        padding: '10px',
                        cursor: 'zoom-in',
                        boxShadow: '0 8px 20px rgba(0, 0, 0, 0.25)',
                      }}
                      onClick={() => setLightboxImage({ src: ramadhan1448hCampaign.rabImage, alt: 'Poster Rincian Anggaran Program Infaq Ramadhan 1448 H' })}
                    >
                      <img
                        src={ramadhan1448hCampaign.rabImage}
                        alt="Poster Rincian Anggaran Program Infaq Ramadhan 1448 H"
                        style={{ width: '100%', height: 'auto', borderRadius: '8px', display: 'block' }}
                        loading="lazy"
                      />
                      <figcaption style={{ marginTop: '8px', textAlign: 'center', fontSize: '12px', color: '#4a5d53', fontWeight: 600 }}>
                        Klik poster untuk memperbesar
                      </figcaption>
                    </figure>

                    {/* 14-item RAB Table */}
                    <div
                      style={{
                        background: '#ffffff',
                        color: '#1b2b22',
                        borderRadius: '12px',
                        overflowX: 'auto',
                        boxShadow: '0 8px 20px rgba(0, 0, 0, 0.2)',
                      }}
                    >
                      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12.5px' }}>
                        <thead>
                          <tr style={{ background: '#0c2b1d', color: '#f8f5ec', textAlign: 'left' }}>
                            <th style={{ padding: '10px 8px', width: '32px' }}>No</th>
                            <th style={{ padding: '10px 8px' }}>Rincian Program</th>
                            <th style={{ padding: '10px 8px', whiteSpace: 'nowrap' }}>Qty</th>
                            <th style={{ padding: '10px 10px', textAlign: 'right', whiteSpace: 'nowrap' }}>Total</th>
                          </tr>
                        </thead>
                        <tbody>
                          {ramadhan1448hCampaign.rabItems.map((row, idx) => (
                            <tr
                              key={row.no}
                              style={{
                                background: idx % 2 === 0 ? '#ffffff' : '#f4f8f5',
                                borderBottom: '1px solid #e3ebe6',
                              }}
                            >
                              <td style={{ padding: '8px', fontWeight: 700, color: '#0c2b1d' }}>{row.no}</td>
                              <td style={{ padding: '8px', lineHeight: 1.4 }}>{row.program}</td>
                              <td style={{ padding: '8px', whiteSpace: 'nowrap', color: '#4a5d53' }}>{row.qty}</td>
                              <td style={{ padding: '8px 10px', textAlign: 'right', fontWeight: 700, whiteSpace: 'nowrap' }}>{row.total}</td>
                            </tr>
                          ))}
                        </tbody>
                        <tfoot>
                          <tr style={{ background: '#f1d48f', color: '#0c2b1d', fontWeight: 800 }}>
                            <td colSpan={3} style={{ padding: '11px 10px' }}>TOTAL KEBUTUHAN ANGGARAN</td>
                            <td style={{ padding: '11px 10px', textAlign: 'right', whiteSpace: 'nowrap' }}>{ramadhan1448hCampaign.targetFormatted}</td>
                          </tr>
                        </tfoot>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </Container>
        </section>

        {/* 1. Payment Channels (Action First: Bank & QRIS) */}
        <div id="donasi-transparansi" style={{ paddingBlock: '40px 20px' }}>
          <DonationInfo donation={donationInfo} />
        </div>

        {/* 2. Usage Cards (Secondary Context) */}
        <div style={{ paddingBottom: '60px' }}>
          <DonationSection hideCta={true} />
        </div>

      </main>
      <Footer />

      {/* Simple Lightbox Modal */}
      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.alt}
          onClick={() => setLightboxImage(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(8, 22, 15, 0.88)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            zIndex: 1200,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ position: 'relative', maxWidth: '960px', maxHeight: '92vh', width: '100%' }}
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              aria-label="Tutup pratinjau gambar"
              style={{
                position: 'absolute',
                top: '-14px',
                right: '-14px',
                width: '36px',
                height: '36px',
                borderRadius: '999px',
                border: 'none',
                background: '#c9a55a',
                color: '#0c2b1d',
                fontWeight: 800,
                fontSize: '18px',
                cursor: 'pointer',
              }}
            >
              ×
            </button>
            <img
              src={lightboxImage.src}
              alt={lightboxImage.alt}
              style={{
                width: '100%',
                maxHeight: '88vh',
                objectFit: 'contain',
                borderRadius: '10px',
                display: 'block',
                marginInline: 'auto',
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

