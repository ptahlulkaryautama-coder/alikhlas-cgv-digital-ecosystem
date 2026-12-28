/**
 * AdminIcons.jsx — Bespoke 24x24 duotone SVG icon system
 * Styled for Masjid Al Ikhlas CGV (deep forest & warm gold aesthetic).
 */

export default function AdminIcon({ name, className = '', size = 18 }) {
  const props = {
    viewBox: '0 0 24 24',
    width: size,
    height: size,
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className: className || undefined,
    'aria-hidden': true,
  };

  switch (name) {
    case 'overview':
      return (
        <svg {...props}>
          <rect x="3" y="3" width="8" height="8" rx="2.2" fill="currentColor" fillOpacity="0.18" />
          <rect x="13" y="3" width="8" height="5" rx="2" />
          <rect x="13" y="10" width="8" height="11" rx="2.2" fill="currentColor" fillOpacity="0.12" />
          <rect x="3" y="13" width="8" height="8" rx="2.2" />
        </svg>
      );
    case 'keuangan':
    case 'wallet':
      return (
        <svg {...props}>
          <rect x="2.5" y="5" width="19" height="14" rx="3" fill="currentColor" fillOpacity="0.14" />
          <path d="M2.5 9.5h19" />
          <path d="M15.5 14h3.5" />
          <circle cx="15.5" cy="14" r="0.6" fill="currentColor" stroke="none" />
          <path d="M6.5 5V4.2A1.7 1.7 0 0 1 8.2 2.5h7.6a1.7 1.7 0 0 1 1.7 1.7V5" />
        </svg>
      );
    case 'laporan':
      return (
        <svg {...props}>
          <path d="M6 2.8h8.5L19 7.3V19a2.2 2.2 0 0 1-2.2 2.2H6A2.2 2.2 0 0 1 3.8 19V5A2.2 2.2 0 0 1 6 2.8z" fill="currentColor" fillOpacity="0.13" />
          <path d="M14 2.8V7.5h4.8" />
          <path d="M8 17v-3.5" />
          <path d="M11.5 17v-6" />
          <path d="M15 17v-2" />
        </svg>
      );
    case 'program':
    case 'mosque':
      return (
        <svg {...props}>
          <path d="M12 2.5v2" />
          <path d="M12 4.5c-3.2 2.1-5.5 4.4-5.5 7h11c0-2.6-2.3-4.9-5.5-7z" fill="currentColor" fillOpacity="0.18" />
          <path d="M3.5 21v-7.5L6 12l2.5 1.5V21" />
          <path d="M15.5 21v-7.5L18 12l2.5 1.5V21" />
          <path d="M6.5 11.5V21h11v-9.5" fill="currentColor" fillOpacity="0.08" />
          <path d="M10.2 21v-3.8a1.8 1.8 0 0 1 3.6 0V21" />
          <path d="M2.5 21h19" />
        </svg>
      );
    case 'agenda':
      return (
        <svg {...props}>
          <rect x="3" y="4.5" width="18" height="16.5" rx="3" fill="currentColor" fillOpacity="0.13" />
          <path d="M8 2.5v4M16 2.5v4M3 9.5h18" />
          <path d="M8.5 15.2l2.2 2.2 4.8-4.8" />
        </svg>
      );
    case 'kabar':
      return (
        <svg {...props}>
          <rect x="3" y="4" width="14" height="16" rx="2.2" fill="currentColor" fillOpacity="0.14" />
          <path d="M17 8.5h2.2A1.8 1.8 0 0 1 21 10.3v7.5A2.2 2.2 0 0 1 18.8 20H5.5" />
          <path d="M6.5 8.5h7M6.5 12h7M6.5 15.5h4.5" />
        </svg>
      );
    case 'tpq':
    case 'bookOpen':
      return (
        <svg {...props}>
          <path d="M2.5 5.2h5.8A3.7 3.7 0 0 1 12 8.9V19a2.8 2.8 0 0 0-2.8-2.8H2.5V5.2z" fill="currentColor" fillOpacity="0.14" />
          <path d="M21.5 5.2h-5.8A3.7 3.7 0 0 0 12 8.9V19a2.8 2.8 0 0 1 2.8-2.8h6.7V5.2z" fill="currentColor" fillOpacity="0.14" />
          <path d="M6 9.5h2.8M15.2 9.5H18" />
          <path d="M7.5 21.2L12 18.5l4.5 2.7" />
        </svg>
      );
    case 'tpqPengampu':
      return (
        <svg {...props}>
          <rect x="5" y="2.2" width="14" height="19.6" rx="3" fill="currentColor" fillOpacity="0.18" />
          <path d="M9.5 5.2h5" />
          <path d="M8.5 10.2l1.5 1.5 2.8-2.8" />
          <path d="M14.8 10.5h1.8" />
          <path d="M8.5 15l1.5 1.5 2.8-2.8" />
          <path d="M14.8 15.3h1.8" />
          <path d="M10.5 19.2h3" />
        </svg>
      );
    case 'donasi':
      return (
        <svg {...props}>
          <path
            d="M19.8 6.2a4.8 4.8 0 0 0-6.8 0l-1 1-1-1a4.8 4.8 0 0 0-6.8 6.8l1 1L12 20.8l6.8-6.8 1-1a4.8 4.8 0 0 0 0-6.8z"
            fill="currentColor"
            fillOpacity="0.16"
          />
          <path d="M12 9.5v4M10 11.5h4" />
        </svg>
      );
    case 'inventaris':
      return (
        <svg {...props}>
          <path d="M12 2.6l8.5 4.7v9.4L12 21.4l-8.5-4.7V7.3L12 2.6z" fill="currentColor" fillOpacity="0.13" />
          <path d="M3.5 7.3L12 12l8.5-4.7" />
          <path d="M12 12v9.4" />
          <path d="M7.7 5l8.5 4.7" />
        </svg>
      );
    case 'dokumen':
      return (
        <svg {...props}>
          <path d="M3 6.5A2.2 2.2 0 0 1 5.2 4.3h4.1l2 2.2h7.5A2.2 2.2 0 0 1 21 8.7v9.1a2.2 2.2 0 0 1-2.2 2.2H5.2A2.2 2.2 0 0 1 3 17.8V6.5z" fill="currentColor" fillOpacity="0.14" />
          <path d="M12 10.6l3 1.2v2.1c0 1.8-1.3 3.2-3 3.8-1.7-.6-3-2-3-3.8v-2.1l3-1.2z" />
        </svg>
      );
    case 'pengaturan':
      return (
        <svg {...props}>
          <line x1="4" y1="6.5" x2="20" y2="6.5" />
          <line x1="4" y1="12" x2="20" y2="12" />
          <line x1="4" y1="17.5" x2="20" y2="17.5" />
          <circle cx="9" cy="6.5" r="2.2" fill="currentColor" fillOpacity="0.22" />
          <circle cx="15.5" cy="12" r="2.2" fill="currentColor" fillOpacity="0.22" />
          <circle cx="10.5" cy="17.5" r="2.2" fill="currentColor" fillOpacity="0.22" />
        </svg>
      );
    case 'lock':
      return (
        <svg {...props}>
          <rect x="4.5" y="10.5" width="15" height="10.5" rx="2.5" fill="currentColor" fillOpacity="0.16" />
          <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
          <circle cx="12" cy="15.6" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'income':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9.2" fill="currentColor" fillOpacity="0.14" />
          <path d="M15.2 8.8l-6.4 6.4" />
          <path d="M14.2 15.2H8.8V9.8" />
        </svg>
      );
    case 'expense':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9.2" fill="currentColor" fillOpacity="0.14" />
          <path d="M8.8 15.2l6.4-6.4" />
          <path d="M9.8 8.8h5.4v5.4" />
        </svg>
      );
    case 'receipt':
      return (
        <svg {...props}>
          <path d="M6 3h12a1.5 1.5 0 0 1 1.5 1.5V21l-2.5-1.5L14.5 21 12 19.5 9.5 21 7 19.5 4.5 21V4.5A1.5 1.5 0 0 1 6 3z" fill="currentColor" fillOpacity="0.13" />
          <path d="M8.5 8.2h7M8.5 12h7M8.5 15.5h4.2" />
        </svg>
      );
    case 'scale':
      return (
        <svg {...props}>
          <path d="M12 4v16M7 20h10" />
          <path d="M4.5 7.5h15" />
          <path d="M6 7.5L3.8 13a2.4 2.4 0 0 0 4.4 0L6 7.5z" fill="currentColor" fillOpacity="0.16" />
          <path d="M18 7.5L15.8 13a2.4 2.4 0 0 0 4.4 0L18 7.5z" fill="currentColor" fillOpacity="0.16" />
        </svg>
      );
    case 'chart':
      return (
        <svg {...props}>
          <path d="M3.5 19.5h17" />
          <rect x="5.5" y="12.5" width="3.2" height="7" rx="1" fill="currentColor" fillOpacity="0.16" />
          <rect x="10.4" y="8" width="3.2" height="11.5" rx="1" fill="currentColor" fillOpacity="0.22" />
          <rect x="15.3" y="4.5" width="3.2" height="15" rx="1" fill="currentColor" fillOpacity="0.16" />
        </svg>
      );
    case 'search':
      return (
        <svg {...props}>
          <circle cx="11" cy="11" r="7" fill="currentColor" fillOpacity="0.12" />
          <path d="M20 20l-4.2-4.2" />
        </svg>
      );
    case 'excel':
      return (
        <svg {...props}>
          <path d="M6 2.8h8.5L19 7.3V19a2.2 2.2 0 0 1-2.2 2.2H6A2.2 2.2 0 0 1 3.8 19V5A2.2 2.2 0 0 1 6 2.8z" fill="currentColor" fillOpacity="0.14" />
          <path d="M14 2.8V7.5h4.8" />
          <path d="M8.5 12h7M8.5 15.5h7M12 12v6.5" />
        </svg>
      );
    case 'printer':
      return (
        <svg {...props}>
          <path d="M7 8V3.5h10V8" />
          <rect x="3" y="8" width="18" height="9" rx="2.2" fill="currentColor" fillOpacity="0.14" />
          <rect x="7" y="14" width="10" height="7" rx="1" fill="#fff" fillOpacity="0.85" />
          <circle cx="17.5" cy="11.2" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'plus':
      return (
        <svg {...props}>
          <path d="M12 5v14M5 12h14" strokeWidth={2.2} />
        </svg>
      );
    case 'heartHand':
      return (
        <svg {...props}>
          <path d="M12 11.2c2.5-1.8 4-3.4 4-5.1a2.3 2.3 0 0 0-4-1.5 2.3 2.3 0 0 0-4 1.5c0 1.7 1.5 3.3 4 5.1z" fill="currentColor" fillOpacity="0.22" />
          <path d="M3 16.5h4.2l2.6 2.2a2 2 0 0 0 1.3.5h5.7a1.8 1.8 0 0 0 0-3.6h-3.6" />
          <path d="M7.2 16.5l2.2-1.8a2 2 0 0 1 1.3-.4h3" />
        </svg>
      );
    case 'building':
      return (
        <svg {...props}>
          <rect x="4" y="3.5" width="16" height="17.5" rx="2" fill="currentColor" fillOpacity="0.13" />
          <path d="M9 8h1.5M13.5 8H15M9 12h1.5M13.5 12H15" />
          <path d="M10 21v-4.2h4V21" />
        </svg>
      );
    case 'sparkle':
      return (
        <svg {...props}>
          <path d="M12 3l1.9 5.3L19.2 10l-5.3 1.9L12 17.2l-1.9-5.3L4.8 10l5.3-1.7L12 3z" fill="currentColor" fillOpacity="0.18" />
          <path d="M19 16.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8z" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8" fill="currentColor" fillOpacity="0.14" />
        </svg>
      );
  }
}
