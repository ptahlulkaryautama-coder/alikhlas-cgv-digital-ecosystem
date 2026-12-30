import React from 'react';

export default class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    if (typeof console !== 'undefined') {
      console.error('[AppErrorBoundary]', error);
    }
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          style={{
            minHeight: '100dvh',
            display: 'grid',
            placeItems: 'center',
            padding: '24px',
            background: '#f5f1e8',
            color: '#0c2b1d',
            textAlign: 'center',
            fontFamily: 'system-ui, -apple-system, sans-serif',
          }}
        >
          <div
            style={{
              maxWidth: '420px',
              background: '#fffdf8',
              border: '1px solid rgba(201, 165, 90, 0.35)',
              borderRadius: '20px',
              padding: '32px 24px',
              boxShadow: '0 16px 40px rgba(12, 43, 29, 0.08)',
            }}
          >
            <div style={{ fontSize: '28px', marginBottom: '12px' }} aria-hidden="true">🕌</div>
            <h1 style={{ fontSize: '20px', margin: '0 0 8px', color: '#0c2b1d' }}>
              Halaman perlu dimuat ulang
            </h1>
            <p style={{ fontSize: '14px', lineHeight: 1.6, color: '#4a6357', margin: '0 0 20px' }}>
              Tampilan sempat terganggu saat memuat versi terbaru. Klik tombol di bawah untuk memuat ulang dengan bersih.
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              style={{
                background: '#0c2b1d',
                color: '#fffcf5',
                border: 'none',
                borderRadius: '10px',
                padding: '11px 20px',
                fontSize: '14px',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Muat Ulang Halaman
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
