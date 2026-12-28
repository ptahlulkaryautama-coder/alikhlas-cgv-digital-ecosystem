import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Container from '../components/common/Container.jsx';
import Footer from '../components/website/Footer.jsx';
import Header from '../components/website/Header.jsx';
import {
  KAABA_COORDS,
  QIBLA_PRESETS,
  calculateDistanceToKaabaKm,
  calculateQiblaBearing,
  getCardinalDirectionId,
  shortestAngleDelta,
} from '../services/qibla.js';
import '../styles/qibla.css';

const TICKS = Array.from({ length: 72 }, (_, idx) => idx * 5);
const CARDINALS = [
  { deg: 0, label: 'U', major: true },
  { deg: 45, label: 'TL', major: false },
  { deg: 90, label: 'T', major: true },
  { deg: 135, label: 'TG', major: false },
  { deg: 180, label: 'S', major: true },
  { deg: 225, label: 'BD', major: false },
  { deg: 270, label: 'B', major: true },
  { deg: 315, label: 'BL', major: false },
];

export default function PublicQibla() {
  const [location, setLocation] = useState(QIBLA_PRESETS[0]);
  const [gpsLoading, setGpsLoading] = useState(false);
  const [compassActive, setCompassActive] = useState(false);
  const [heading, setHeading] = useState(null);
  const [sensorNote, setSensorNote] = useState('');
  const smoothedHeadingRef = useRef(null);
  const wasAlignedRef = useRef(false);

  const qiblaBearing = useMemo(
    () => calculateQiblaBearing(location.lat, location.lng),
    [location.lat, location.lng],
  );
  const distanceKm = useMemo(
    () => Math.round(calculateDistanceToKaabaKm(location.lat, location.lng)),
    [location.lat, location.lng],
  );
  const cardinalLabel = useMemo(
    () => getCardinalDirectionId(qiblaBearing),
    [qiblaBearing],
  );

  const alignmentDelta = heading !== null ? shortestAngleDelta(heading, qiblaBearing) : null;
  const isAligned = compassActive && alignmentDelta !== null && Math.abs(alignmentDelta) <= 5;

  useEffect(() => {
    if (isAligned && !wasAlignedRef.current) {
      navigator.vibrate?.(35);
    }
    wasAlignedRef.current = isAligned;
  }, [isAligned]);

  const handleOrientation = useCallback((event) => {
    let rawHeading = null;
    if (typeof event.webkitCompassHeading === 'number' && Number.isFinite(event.webkitCompassHeading)) {
      rawHeading = event.webkitCompassHeading;
    } else if (typeof event.alpha === 'number' && Number.isFinite(event.alpha)) {
      rawHeading = (360 - event.alpha) % 360;
    }
    if (rawHeading === null) return;

    if (smoothedHeadingRef.current === null) {
      smoothedHeadingRef.current = rawHeading;
    } else {
      const delta = shortestAngleDelta(smoothedHeadingRef.current, rawHeading);
      smoothedHeadingRef.current = (smoothedHeadingRef.current + delta * 0.2 + 360) % 360;
    }
    setHeading(smoothedHeadingRef.current);
  }, []);

  const stopCompass = useCallback(() => {
    window.removeEventListener('deviceorientationabsolute', handleOrientation, true);
    window.removeEventListener('deviceorientation', handleOrientation, true);
    setCompassActive(false);
    setHeading(null);
    smoothedHeadingRef.current = null;
  }, [handleOrientation]);

  useEffect(() => () => stopCompass(), [stopCompass]);

  async function toggleCompass() {
    if (compassActive) {
      stopCompass();
      setSensorNote('Kompas live dimatikan. Menampilkan sudut referensi arah utara.');
      return;
    }

    if (typeof window === 'undefined' || typeof window.DeviceOrientationEvent === 'undefined') {
      setSensorNote('Perangkat atau browser ini tidak menyediakan sensor kompas magnetometer. Gunakan sudut referensi Barat Laut (293° dari Utara).');
      return;
    }

    try {
      if (typeof window.DeviceOrientationEvent.requestPermission === 'function') {
        const permission = await window.DeviceOrientationEvent.requestPermission();
        if (permission !== 'granted') {
          setSensorNote('Izin sensor arah ditolak. Aktifkan izin Gerak & Orientasi di pengaturan browser untuk mode kompas live.');
          return;
        }
      }

      smoothedHeadingRef.current = null;
      const supportsAbsolute = 'ondeviceorientationabsolute' in window;
      window.addEventListener(
        supportsAbsolute ? 'deviceorientationabsolute' : 'deviceorientation',
        handleOrientation,
        true,
      );
      setCompassActive(true);
      setSensorNote('Letakkan ponsel mendatar sejajar lantai. Putar perlahan hingga ikon Ka\'bah sejajar dengan penunjuk atas.');

      window.setTimeout(() => {
        if (smoothedHeadingRef.current === null) {
          setSensorNote('Sensor belum mengirim data heading. Pada laptop/desktop biasanya tidak tersedia magnetometer — gunakan sudut referensi dari arah Utara.');
        }
      }, 1500);
    } catch {
      setSensorNote('Sensor kompas belum dapat diakses pada browser ini. Gunakan sudut referensi dari arah Utara.');
    }
  }

  function useCurrentGps() {
    if (!navigator.geolocation) {
      setSensorNote('Browser tidak mendukung GPS. Silakan pilih lokasi preset yang tersedia.');
      return;
    }
    setGpsLoading(true);
    setSensorNote('');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({
          id: 'gps',
          label: 'Lokasi GPS Anda',
          area: `Akurasi ±${Math.round(pos.coords.accuracy)} m`,
          lat: Number(pos.coords.latitude.toFixed(5)),
          lng: Number(pos.coords.longitude.toFixed(5)),
        });
        setSensorNote('Koordinat GPS dihitung lokal di browser Anda dan tidak dikirim ke server.');
        setGpsLoading(false);
      },
      (err) => {
        const msg = err.code === 1
          ? 'Izin lokasi ditolak. Tetap gunakan preset Masjid Al Ikhlas CGV (Batam).'
          : 'Lokasi GPS belum dapat ditentukan. Pastikan GPS aktif atau pilih preset kota.';
        setSensorNote(msg);
        setGpsLoading(false);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 },
    );
  }

  // Dial rotation: in live mode, rotate compass ring so North matches real North.
  const dialRotation = compassActive && heading !== null ? -heading : 0;

  let deltaHint = 'Arah diukur searah jarum jam dari Utara Sejati (0°).';
  if (compassActive && alignmentDelta !== null) {
    if (isAligned) {
      deltaHint = 'Tepat sejajar dengan arah Ka\'bah di Makkah Al-Mukarramah.';
    } else if (alignmentDelta > 0) {
      deltaHint = `Putar ponsel ke kanan sekitar ${Math.round(Math.abs(alignmentDelta))}°`;
    } else {
      deltaHint = `Putar ponsel ke kiri sekitar ${Math.round(Math.abs(alignmentDelta))}°`;
    }
  }

  // Reference arc on static mode from 0° (North) counter-clockwise or clockwise
  const qiblaRad = ((qiblaBearing - 90) * Math.PI) / 180;
  const arcX = 160 + 82 * Math.cos(qiblaRad);
  const arcY = 160 + 82 * Math.sin(qiblaRad);

  return (
    <div className="qibla-page">
      <Header />

      <section className="qibla-hero" aria-labelledby="qibla-title">
        <Container size="xl" className="qibla-hero-inner">
          <div className="qibla-eyebrow">
            <span className="qibla-eyebrow-line" aria-hidden="true" />
            LAYANAN IBADAH JAMAAH
          </div>
          <h1 id="qibla-title">Kompas &amp; Arah Kiblat</h1>
          <p>
            Petunjuk arah Ka&apos;bah presisi untuk jamaah Masjid Al Ikhlas Cipta Greenville Batam dan musafir.
            Seluruh perhitungan koordinat dijalankan lokal di perangkat Anda.
          </p>
        </Container>
      </section>

      <main className="qibla-main">
        <Container size="xl">
          <div className="qibla-layout">
            {/* Left: Interactive Compass */}
            <section
              className={`qibla-compass-card${isAligned ? ' is-aligned' : ''}`}
              aria-label="Kompas arah kiblat"
            >
              <span className={`qibla-status-pill${isAligned ? ' is-aligned' : ''}`} role="status">
                {isAligned
                  ? '✓ Menghadap Arah Kiblat'
                  : compassActive && heading !== null
                    ? 'Mode Kompas Live Aktif'
                    : 'Mode Sudut Referensi (Utara di Atas)'}
              </span>

              <div className="qibla-dial-wrap">
                <div className="qibla-dial-top-pointer" aria-hidden="true" />
                <svg viewBox="0 0 320 320" className="qibla-dial-svg" role="img" aria-label={`Arah kiblat ${qiblaBearing.toFixed(1)} derajat ${cardinalLabel}`}>
                  <defs>
                    <radialGradient id="qiblaDialBg" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#174430" />
                      <stop offset="78%" stopColor="#0c281b" />
                      <stop offset="100%" stopColor="#071911" />
                    </radialGradient>
                    <linearGradient id="qiblaNeedleGold" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#f5dfa4" />
                      <stop offset="100%" stopColor="#c49a45" />
                    </linearGradient>
                  </defs>

                  {/* Outer sanctuary circle */}
                  <circle cx="160" cy="160" r="148" fill="url(#qiblaDialBg)" stroke="rgba(201,165,90,0.42)" strokeWidth="2" />
                  <circle cx="160" cy="160" r="118" fill="none" stroke="rgba(248,245,238,0.09)" strokeWidth="1" strokeDasharray="3,4" />
                  <circle cx="160" cy="160" r="82" fill="none" stroke="rgba(201,165,90,0.16)" strokeWidth="1" />

                  {/* Crosshair axes */}
                  <line x1="160" y1="42" x2="160" y2="278" stroke="rgba(248,245,238,0.06)" strokeWidth="1" />
                  <line x1="42" y1="160" x2="278" y2="160" stroke="rgba(248,245,238,0.06)" strokeWidth="1" />

                  {/* Rotating dial ring (North + ticks + Qibla pointer) */}
                  <g
                    className="qibla-dial-ring"
                    style={{ transform: `rotate(${dialRotation}deg)` }}
                  >
                    {/* Degree ticks */}
                    {TICKS.map((deg) => {
                      const isMajor = deg % 30 === 0;
                      const isQuarter = deg % 90 === 0;
                      return (
                        <line
                          key={deg}
                          x1="160"
                          y1={isQuarter ? 16 : isMajor ? 18 : 22}
                          x2="160"
                          y2={isQuarter ? 30 : isMajor ? 28 : 27}
                          stroke={deg === 0 ? '#f87171' : isMajor ? 'rgba(231,200,126,0.75)' : 'rgba(248,245,238,0.25)'}
                          strokeWidth={isQuarter ? 2.5 : isMajor ? 1.8 : 1}
                          transform={`rotate(${deg} 160 160)`}
                        />
                      );
                    })}

                    {/* Cardinal labels */}
                    {CARDINALS.map(({ deg, label, major }) => (
                      <text
                        key={label}
                        x="160"
                        y="46"
                        textAnchor="middle"
                        fontSize={major ? '13' : '9.5'}
                        fontWeight={major ? '800' : '600'}
                        fill={deg === 0 ? '#fca5a5' : major ? '#f8f5ee' : 'rgba(248,245,238,0.5)'}
                        transform={`rotate(${deg} 160 160)`}
                      >
                        {label}
                      </text>
                    ))}

                    {/* Subtle angle arc when static */}
                    {!compassActive && (
                      <path
                        d={`M 160 78 A 82 82 0 0 0 ${arcX.toFixed(1)} ${arcY.toFixed(1)}`}
                        fill="none"
                        stroke="rgba(231,200,126,0.45)"
                        strokeWidth="2.2"
                        strokeDasharray="4,4"
                      />
                    )}

                    {/* Qibla Pointer & Ka'bah Emblem */}
                    <g transform={`rotate(${qiblaBearing} 160 160)`}>
                      {/* Alignment glow line */}
                      <line
                        x1="160"
                        y1="160"
                        x2="160"
                        y2="52"
                        stroke={isAligned ? '#34d399' : 'url(#qiblaNeedleGold)'}
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                      {/* Arrowhead */}
                      <polygon
                        points="160,36 149,58 160,52 171,58"
                        fill={isAligned ? '#34d399' : '#f3d796'}
                      />
                      {/* Ka'bah square emblem */}
                      <g transform="translate(148, 63)">
                        <rect
                          x="0"
                          y="0"
                          width="24"
                          height="24"
                          rx="5"
                          fill="#111815"
                          stroke={isAligned ? '#34d399' : '#e7c87e'}
                          strokeWidth="1.8"
                        />
                        <rect x="0" y="6" width="24" height="3.2" fill="#e7c87e" />
                        <rect x="9.5" y="13.5" width="5" height="7" rx="1" fill="#c9a55a" opacity="0.85" />
                      </g>
                    </g>
                  </g>

                  {/* Fixed center hub */}
                  <circle cx="160" cy="160" r="10" fill="#0c2b1d" stroke={isAligned ? '#34d399' : '#e7c87e'} strokeWidth="2.5" />
                  <circle cx="160" cy="160" r="3.2" fill={isAligned ? '#34d399' : '#e7c87e'} />
                </svg>
              </div>

              <div className="qibla-readout-row">
                <strong className="qibla-degree-value">{qiblaBearing.toFixed(1)}°</strong>
                <span className="qibla-cardinal-text">{cardinalLabel}</span>
              </div>
              <p className="qibla-delta-hint">{deltaHint}</p>

              <div className="qibla-controls">
                <button
                  type="button"
                  className={`qibla-btn qibla-btn-gold${compassActive ? ' is-active' : ''}`}
                  onClick={toggleCompass}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="9.5" />
                    <polygon points="16.2 7.8 13.8 13.8 7.8 16.2 10.2 10.2 16.2 7.8" />
                  </svg>
                  {compassActive ? 'Matikan Kompas' : 'Aktifkan Kompas Live'}
                </button>
                <button
                  type="button"
                  className="qibla-btn qibla-btn-outline"
                  onClick={useCurrentGps}
                  disabled={gpsLoading}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  {gpsLoading ? 'Mencari GPS...' : 'Gunakan GPS Saya'}
                </button>
              </div>

              {sensorNote && (
                <p className="qibla-sensor-note" role="status">{sensorNote}</p>
              )}
            </section>

            {/* Right: Data, Presets & Calibration Tips */}
            <div className="qibla-info-stack">
              <section className="qibla-panel" aria-labelledby="qibla-data-title">
                <h2 className="qibla-panel-title" id="qibla-data-title">Rincian Arah &amp; Jarak</h2>
                <div className="qibla-metrics-grid">
                  <div className="qibla-metric-box">
                    <span>Sudut Azimuth</span>
                    <strong>{qiblaBearing.toFixed(1)}°</strong>
                  </div>
                  <div className="qibla-metric-box">
                    <span>Jarak ke Ka&apos;bah</span>
                    <strong>{distanceKm.toLocaleString('id-ID')} km</strong>
                  </div>
                  <div className="qibla-metric-box">
                    <span>Titik Lokasi</span>
                    <strong>{location.label}</strong>
                  </div>
                  <div className="qibla-metric-box">
                    <span>Koordinat Referensi</span>
                    <strong>{location.lat.toFixed(4)}, {location.lng.toFixed(4)}</strong>
                  </div>
                </div>
                <p className="qibla-privacy-note">
                  Target perhitungan: Masjidil Haram, Makkah ({KAABA_COORDS.lat.toFixed(4)}° LU, {KAABA_COORDS.lng.toFixed(4)}° BT) dengan metode trigonometri bola (great-circle bearing).
                </p>
              </section>

              <section className="qibla-panel" aria-labelledby="qibla-preset-title">
                <h2 className="qibla-panel-title" id="qibla-preset-title">Pilih Lokasi Preset</h2>
                <div className="qibla-presets">
                  {QIBLA_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      className={`qibla-preset-chip${location.id === preset.id ? ' is-active' : ''}`}
                      onClick={() => {
                        setLocation(preset);
                        setSensorNote('');
                      }}
                    >
                      <strong>{preset.label}</strong>
                      <small>{preset.area}</small>
                    </button>
                  ))}
                </div>
                <p className="qibla-privacy-note">
                  Privasi terjaga: koordinat GPS Anda tidak pernah disimpan atau dikirim ke server mana pun.
                </p>
              </section>

              <section className="qibla-panel" aria-labelledby="qibla-tips-title">
                <h2 className="qibla-panel-title" id="qibla-tips-title">Panduan Kalibrasi Kompas</h2>
                <ol className="qibla-tips-list">
                  <li>
                    <span className="qibla-tip-num">1</span>
                    <span>Letakkan ponsel secara <strong>datar (horizontal)</strong> sejajar lantai dan hindari benda logam, speaker, atau casing bermagnet.</span>
                  </li>
                  <li>
                    <span className="qibla-tip-num">2</span>
                    <span>Jika arah terasa bergeser, gerakkan ponsel membentuk <strong>angka delapan (∞)</strong> beberapa kali untuk kalibrasi sensor magnetometer.</span>
                  </li>
                  <li>
                    <span className="qibla-tip-num">3</span>
                    <span>Untuk kepastian saf shalat di dalam ruangan Masjid Al Ikhlas CGV, tetap merujuk pada garis saf resmi yang telah dikalibrasi DKM.</span>
                  </li>
                </ol>
              </section>
            </div>
          </div>
        </Container>
      </main>

      <Footer />
    </div>
  );
}
