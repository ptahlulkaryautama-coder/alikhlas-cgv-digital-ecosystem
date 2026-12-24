import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import logoUrl from '../../assets/official-logo.png';
import '../../styles/pwaInstallPrompt.css';

const DISMISS_KEY = 'pwa_prompt_dismissed_time';
const PILL_DISMISS_KEY = 'pwa_floating_pill_closed';
const DISMISS_DURATION_MS = 3 * 24 * 60 * 60 * 1000; // 3 days before banner re-prompts

export default function PWAInstallPrompt() {
  const location = useLocation();
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isStandalone, setIsStandalone] = useState(false);
  const [showBanner, setShowBanner] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [isPillDismissed, setIsPillDismissed] = useState(() => {
    try {
      return window.sessionStorage.getItem(PILL_DISMISS_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [platform, setPlatform] = useState('android'); // 'ios' | 'android' | 'desktop'
  const [activeTab, setActiveTab] = useState('android');
  const [isInstalled, setIsInstalled] = useState(false);

  // Do not show inside admin console or login screen
  const isExcludedRoute = location.pathname.startsWith('/app') || location.pathname === '/login';

  useEffect(() => {
    // 1. Detect if running standalone (already installed)
    const checkStandalone = () => {
      const isStandaloneMode =
        window.matchMedia('(display-mode: standalone)').matches ||
        window.navigator.standalone === true ||
        document.referrer.includes('android-app://');
      setIsStandalone(isStandaloneMode);
      return isStandaloneMode;
    };

    if (checkStandalone()) {
      return;
    }

    // 2. Detect platform
    const ua = window.navigator.userAgent.toLowerCase();
    const isIos = /iphone|ipad|ipod/.test(ua) && !window.MSStream;
    const isAndroid = /android/.test(ua);

    let detectedPlatform = 'desktop';
    if (isIos) {
      detectedPlatform = 'ios';
    } else if (isAndroid) {
      detectedPlatform = 'android';
    }
    setPlatform(detectedPlatform);
    setActiveTab(detectedPlatform);

    // 3. Check if user dismissed banner recently
    const dismissedTime = localStorage.getItem(DISMISS_KEY);
    const hasRecentDismissal =
      dismissedTime && Date.now() - parseInt(dismissedTime, 10) < DISMISS_DURATION_MS;

    // 4. Capture beforeinstallprompt (Android / Chromium / Desktop Chrome)
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      if (!hasRecentDismissal) {
        setShowBanner(true);
      }
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    // 5. If iOS and not dismissed recently, show banner after a friendly delay
    let iosTimer = null;
    if (isIos && !hasRecentDismissal) {
      iosTimer = setTimeout(() => {
        setShowBanner(true);
      }, 2500);
    } else if (!hasRecentDismissal && !deferredPrompt) {
      // On desktop or android where beforeinstallprompt hasn't fired yet, show banner after 3.5s
      const fallbackTimer = setTimeout(() => {
        setShowBanner(true);
      }, 3500);
      return () => {
        window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
        clearTimeout(fallbackTimer);
        if (iosTimer) clearTimeout(iosTimer);
      };
    }

    // 6. Listen for appinstalled event
    const handleAppInstalled = () => {
      setIsInstalled(true);
      setShowBanner(false);
      setShowModal(false);
      setDeferredPrompt(null);
    };
    window.addEventListener('appinstalled', handleAppInstalled);

    // 7. Custom global event to open prompt/guide from any button (e.g. Header, Footer, Guide)
    const handleOpenTrigger = () => {
      setShowModal(true);
    };
    window.addEventListener('open-pwa-install-prompt', handleOpenTrigger);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
      window.removeEventListener('open-pwa-install-prompt', handleOpenTrigger);
      if (iosTimer) clearTimeout(iosTimer);
    };
  }, []);

  // Native or manual install trigger
  const handleInstallClick = async () => {
    if (deferredPrompt) {
      try {
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === 'accepted') {
          setIsInstalled(true);
          setShowBanner(false);
          setShowModal(false);
        }
      } catch (err) {
        console.warn('[PWA] Prompt error, falling back to guide:', err);
        setShowModal(true);
      }
      setDeferredPrompt(null);
    } else {
      // If browser cannot prompt programmatically (iOS Safari or unsupported), show guide modal
      setShowModal(true);
    }
  };

  const handleDismissBanner = () => {
    setShowBanner(false);
    localStorage.setItem(DISMISS_KEY, Date.now().toString());
  };

  const handleDismissPill = () => {
    setShowBanner(false);
    setIsPillDismissed(true);
    try {
      window.sessionStorage.setItem(PILL_DISMISS_KEY, '1');
    } catch {
      // Ignore storage errors
    }
    localStorage.setItem(DISMISS_KEY, Date.now().toString());
  };

  // If already running inside installed standalone app, or route is excluded, hide completely
  if (isStandalone || isInstalled || isExcludedRoute) {
    return null;
  }

  return (
    <>
      {/* ── 1. DISMISSIBLE FLOATING INSTALL PILL ── */}
      {!showBanner && !showModal && !isPillDismissed && (
        <div className="pwa-floating-wrap" role="region" aria-label="Pasang aplikasi">
          <button
            type="button"
            className="pwa-floating-btn focus-ring"
            onClick={() => {
              if (deferredPrompt) {
                handleInstallClick();
              } else {
                setShowModal(true);
              }
            }}
            aria-label="Pasang Aplikasi Masjid Al Ikhlas CGV"
            title="Pasang Aplikasi Masjid Al Ikhlas CGV"
          >
            <span className="pwa-floating-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
                <line x1="12" y1="18" x2="12.01" y2="18" />
              </svg>
            </span>
            <span className="pwa-floating-text">
              <strong>Pasang App</strong>
              <small>Akses Cepat</small>
            </span>
            <span className="pwa-floating-pulse" aria-hidden="true" />
          </button>
          <button
            type="button"
            className="pwa-floating-close-btn focus-ring"
            onClick={handleDismissPill}
            aria-label="Tutup tombol pasang aplikasi"
            title="Tutup"
          >
            ✕
          </button>
        </div>
      )}

      {/* ── 2. EXPANDED FLOATING BANNER (Initial welcoming prompt) ── */}
      {showBanner && !showModal && !isPillDismissed && (
        <div className="pwa-install-banner" role="dialog" aria-label="Pasang Aplikasi Masjid Al Ikhlas">
          <div className="pwa-install-header">
            <div className="pwa-brand-info">
              <img src={logoUrl} alt="Logo Masjid Al Ikhlas" className="pwa-app-icon" />
              <div className="pwa-title-group">
                <h4>Pasang Aplikasi Al-Ikhlas</h4>
                <p>Jadwal salat, kajian & transparansi di layar utama HP</p>
              </div>
            </div>
            <button
              type="button"
              className="pwa-close-btn focus-ring"
              onClick={handleDismissBanner}
              aria-label="Tutup banner"
              title="Tutup banner"
            >
              ✕
            </button>
          </div>

          <div className="pwa-install-actions">
            <button
              type="button"
              className="pwa-btn-dismiss focus-ring"
              onClick={handleDismissPill}
            >
              Nanti Saja
            </button>
            <button
              type="button"
              className="pwa-btn-install focus-ring"
              onClick={handleInstallClick}
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              <span>{deferredPrompt ? 'Pasang Sekarang' : 'Pasang Aplikasi'}</span>
            </button>
          </div>
        </div>
      )}

      {/* ── 3. INTERACTIVE INSTALL GUIDE MODAL ── */}
      {showModal && (
        <div className="pwa-modal-backdrop" onClick={() => setShowModal(false)} role="presentation">
          <div
            className="pwa-modal-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="pwa-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="pwa-modal-header">
              <div className="pwa-modal-title-wrap">
                <img src={logoUrl} alt="Logo Masjid Al Ikhlas" className="pwa-modal-logo" />
                <div>
                  <h3 id="pwa-modal-title">Pasang Aplikasi Masjid Al Ikhlas</h3>
                  <p>Aplikasi web resmi (PWA) tanpa perlu download dari Play Store</p>
                </div>
              </div>
              <button
                type="button"
                className="pwa-modal-close focus-ring"
                onClick={() => setShowModal(false)}
                aria-label="Tutup panduan instalasi"
              >
                ✕
              </button>
            </div>

            {/* Platform Tabs */}
            <div className="pwa-modal-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'android'}
                className={`pwa-tab-btn ${activeTab === 'android' ? 'is-active' : ''}`}
                onClick={() => setActiveTab('android')}
              >
                🤖 Android
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'ios'}
                className={`pwa-tab-btn ${activeTab === 'ios' ? 'is-active' : ''}`}
                onClick={() => setActiveTab('ios')}
              >
                🍎 iPhone / iPad
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'desktop'}
                className={`pwa-tab-btn ${activeTab === 'desktop' ? 'is-active' : ''}`}
                onClick={() => setActiveTab('desktop')}
              >
                💻 Komputer / Laptop
              </button>
            </div>

            {/* Step-by-step Content */}
            <div className="pwa-modal-content">
              {activeTab === 'android' && (
                <div className="pwa-step-list">
                  {deferredPrompt && (
                    <div className="pwa-direct-install-box">
                      <p>Browser Anda mendukung instalasi langsung 1-klik:</p>
                      <button
                        type="button"
                        className="pwa-btn-install pwa-btn-large"
                        onClick={handleInstallClick}
                      >
                        ⚡ Klik untuk Pasang Sekarang
                      </button>
                    </div>
                  )}
                  <div className="pwa-step-item">
                    <span className="pwa-step-num">1</span>
                    <div>
                      <strong>Buka di Google Chrome</strong>
                      <p>Pastikan Anda membuka website ini melalui browser Chrome di smartphone.</p>
                    </div>
                  </div>
                  <div className="pwa-step-item">
                    <span className="pwa-step-num">2</span>
                    <div>
                      <strong>Ketuk Menu Titik Tiga (⋮)</strong>
                      <p>Ikon berada di pojok kanan atas layar browser Chrome.</p>
                    </div>
                  </div>
                  <div className="pwa-step-item">
                    <span className="pwa-step-num">3</span>
                    <div>
                      <strong>Pilih "Instal Aplikasi" atau "Tambahkan ke Layar Utama"</strong>
                      <p>Ikon aplikasi Masjid Al Ikhlas CGV akan langsung terpasang di layar HP Anda.</p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'ios' && (
                <div className="pwa-step-list">
                  <div className="pwa-step-item">
                    <span className="pwa-step-num">1</span>
                    <div>
                      <strong>Buka di Safari iPhone / iPad</strong>
                      <p>Fitur instalasi aplikasi iOS memerlukan browser bawaan Safari.</p>
                    </div>
                  </div>
                  <div className="pwa-step-item">
                    <span className="pwa-step-num">2</span>
                    <div>
                      <strong>Ketuk Tombol Bagikan (Share ⎘)</strong>
                      <p>Ikon kotak berpanah ke atas yang terletak di bilah navigasi bawah Safari.</p>
                    </div>
                  </div>
                  <div className="pwa-step-item">
                    <span className="pwa-step-num">3</span>
                    <div>
                      <strong>Pilih "Tambah ke Layar Utama" (Add to Home Screen ➕)</strong>
                      <p>Gulir ke bawah pada menu menu share, lalu ketuk "Tambah / Add" di pojok kanan atas.</p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'desktop' && (
                <div className="pwa-step-list">
                  {deferredPrompt && (
                    <div className="pwa-direct-install-box">
                      <p>Browser Anda siap menginstal aplikasi ke desktop:</p>
                      <button
                        type="button"
                        className="pwa-btn-install pwa-btn-large"
                        onClick={handleInstallClick}
                      >
                        ⚡ Klik untuk Pasang ke Desktop
                      </button>
                    </div>
                  )}
                  <div className="pwa-step-item">
                    <span className="pwa-step-num">1</span>
                    <div>
                      <strong>Gunakan Chrome atau Edge</strong>
                      <p>Buka portal di Google Chrome atau Microsoft Edge pada laptop atau PC Anda.</p>
                    </div>
                  </div>
                  <div className="pwa-step-item">
                    <span className="pwa-step-num">2</span>
                    <div>
                      <strong>Klik Ikon Pasang di Kolom URL</strong>
                      <p>Di sebelah kanan bilah alamat (address bar), klik ikon layar monitor dengan panah ke bawah.</p>
                    </div>
                  </div>
                  <div className="pwa-step-item">
                    <span className="pwa-step-num">3</span>
                    <div>
                      <strong>Klik "Instal"</strong>
                      <p>Aplikasi akan terbuka mandiri di jendela terpisah seperti program bawaan Windows/Mac.</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Benefits highlight */}
              <div className="pwa-benefits-row">
                <div className="pwa-benefit-chip">⚡ Sangat Cepat</div>
                <div className="pwa-benefit-chip">📴 Berfungsi Saat Offline</div>
                <div className="pwa-benefit-chip">💾 Hemat Kuota & Memori</div>
              </div>
            </div>

            <div className="pwa-modal-footer">
              <button
                type="button"
                className="pwa-btn-dismiss"
                onClick={() => setShowModal(false)}
              >
                Tutup Panduan
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
