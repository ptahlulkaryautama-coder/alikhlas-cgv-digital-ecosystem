/**
 * Sidebar.jsx — DKM Dashboard sidebar navigation
 *
 * Fixed left sidebar with:
 * - Mosque brand + DKM badge
 * - Section-grouped nav items with routing
 *   Active now: overview (/app), keuangan (/app/keuangan)
 *   Placeholder: program, agenda, tpq, donasi
 * - User area with logout button
 *
 * Logout closes the active Supabase session.
 */

import { useNavigate } from 'react-router-dom';
import logoUrl from '../../assets/official-logo.png';
import { useAuth } from '../../context/AuthContext.jsx';
import { hasPermission, ROUTE_PERMISSIONS } from '../../services/accessPolicy.js';
import AdminIcon from './AdminIcons.jsx';

// Modules that have been fully implemented and should be navigable
const ACTIVE_MODULES = new Set([
  'overview',
  'keuangan',
  'laporan',
  'program',
  'agenda',
  'donasi',
  'kabar',
  'inventaris',
  'dokumen',
  'pengaturan',
  'tpq',
  'tpqPengampu',
]);

const NAV_GROUPS = [
  {
    label: 'Utama',
    items: [
      {
        id: 'overview',
        label: 'Dashboard',
        route: '/app',
      },
    ],
  },
  {
    label: 'Pengelolaan',
    items: [
      {
        id: 'keuangan',
        label: 'Keuangan',
        route: '/app/keuangan',
      },
      {
        id: 'laporan',
        label: 'Laporan & Arsip',
        route: '/app/laporan',
      },
      {
        id: 'program',
        label: 'Program & Kegiatan',
        route: '/app/program',
      },
      {
        id: 'agenda',
        label: 'Agenda & Kalender',
        route: '/app/agenda',
      },
      {
        id: 'kabar',
        label: 'Kabar Masjid',
        route: '/app/kabar',
      },
      {
        id: 'tpq',
        label: 'TPQ & Pendidikan',
        route: '/app/tpq',
      },
      {
        id: 'tpqPengampu',
        label: 'App Pengampu',
        route: '/app/tpq/pengampu',
        pill: 'Baru',
      },
      {
        id: 'donasi',
        label: 'Donasi & Infaq',
        route: '/app/donasi',
      },
    ],
  },
  {
    label: 'Aset & System',
    items: [
      {
        id: 'inventaris',
        label: 'Inventaris',
        route: '/app/inventaris',
      },
      {
        id: 'dokumen',
        label: 'Dokumen & Arsip',
        route: '/app/dokumen',
      },
      {
        id: 'pengaturan',
        label: 'Pengaturan',
        route: '/app/pengaturan',
      },
    ],
  },
];

export default function Sidebar({ activeId = 'overview', isMobileOpen, onClose }) {
  const navigate = useNavigate();
  const { profile, roles, permissions, signOut } = useAuth();

  async function handleLogout() {
    await signOut();
    navigate('/login', { replace: true });
  }

  function handleNavClick(item) {
    if (!ACTIVE_MODULES.has(item.id)) return;
    if (onClose) onClose();
    if (item.route) navigate(item.route);
  }

  return (
    <aside className={`db-sidebar${isMobileOpen ? ' is-open' : ''}`} aria-label="Navigasi Dashboard DKM">
      {/* Brand */}
      <div className="db-sb-brand">
        <div className="db-sb-logo">
          <img src={logoUrl} alt="Logo Masjid Al Ikhlas" />
        </div>
        <div>
          <div className="db-sb-brand-name">Al Ikhlas CGV</div>
          <div className="db-sb-brand-url">Dashboard Internal</div>
        </div>
        <div className="db-sb-brand-badge" aria-label="DKM Al Ikhlas">DKM</div>
      </div>

      {/* Nav groups */}
      <nav className="db-sb-nav">
        {NAV_GROUPS.map((group) => {
          const visibleItems = group.items.filter((item) => hasPermission(permissions, ROUTE_PERMISSIONS[item.route]));
          if (visibleItems.length === 0) return null;
          return (
          <div key={group.label}>
            <div className="db-sb-group-label">{group.label}</div>
            {visibleItems.map((item) => {
              const isActive = ACTIVE_MODULES.has(item.id);
              return (
                <button
                  key={item.id}
                  className={`db-sb-item${item.id === activeId ? ' active' : ''}${item.id === 'tpqPengampu' ? ' db-sb-item-featured' : ''}`}
                  onClick={() => handleNavClick(item)}
                  aria-current={item.id === activeId ? 'page' : undefined}
                  disabled={!isActive}
                  title={!isActive ? 'Modul ini akan tersedia di fase berikutnya' : undefined}
                >
                  <span className="db-sb-icon-wrap" aria-hidden="true">
                    <AdminIcon name={item.id} className="db-sb-ico" size={16} />
                  </span>
                  <span className="db-sb-label">{item.label}</span>
                  {item.pill && <span className="db-sb-pill">{item.pill}</span>}
                </button>
              );
            })}
            <div className="db-sb-divider" />
          </div>
          );
        })}
      </nav>

      {/* User / logout */}
      <div className="db-sb-footer">
        <div className="db-sb-user">
          <div className="db-sb-avatar" aria-hidden="true">DK</div>
          <div>
            <div className="db-sb-user-name">{profile?.display_name || 'Pengurus DKM'}</div>
            <div className="db-sb-user-role">{roles.join(', ').replaceAll('_', ' ')}</div>
          </div>
        </div>

        <button
          className="db-logout-btn"
          onClick={handleLogout}
          type="button"
          aria-label="Keluar dari sesi admin"
        >
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
            <path d="M5 11H2.5A1.5 1.5 0 011 9.5v-6A1.5 1.5 0 012.5 2H5M8.5 9.5L12 6.5 8.5 3.5M12 6.5H5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Keluar
        </button>
      </div>
    </aside>
  );
}
