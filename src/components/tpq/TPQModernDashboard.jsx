import React, { useState } from 'react';
import useTpqAppStore from '../../hooks/useTpqAppStore.js';
import TPQBerandaTab from './TPQBerandaTab.jsx';
import TPQSantriTab from './TPQSantriTab.jsx';
import TPQAbsensiTab from './TPQAbsensiTab.jsx';
import TPQProgresTab from './TPQProgresTab.jsx';
import TPQRaportTab from './TPQRaportTab.jsx';
import TPQKelasPengampuTab from './TPQKelasPengampuTab.jsx';
import TPQKasTab from './TPQKasTab.jsx';
import TPQAgendaLaporanTab from './TPQAgendaLaporanTab.jsx';
import '../../styles/tpqModern.css';

export default function TPQModernDashboard() {
  const store = useTpqAppStore();
  const [activeTab, setActiveTab] = useState('beranda');
  const [preselectedSantriId, setPreselectedSantriId] = useState(null);

  const handleSelectSantriForProgres = (santriId) => {
    setPreselectedSantriId(santriId);
    setActiveTab('progres');
  };

  const tabs = [
    { id: 'beranda', label: 'Beranda', icon: '📊' },
    { id: 'santri', label: 'Santri', icon: '👥', badge: store.santri.length },
    { id: 'absensi', label: 'Absensi', icon: '📅' },
    { id: 'progres', label: 'Progres Belajar', icon: '📈' },
    { id: 'raport', label: 'Raport 14 Mapel', icon: '📜' },
    { id: 'kelas', label: 'Kelas & Pengampu', icon: '🏫', badge: store.kelas.length },
    { id: 'kas', label: 'Kas TPQ', icon: '💰' },
    { id: 'agenda', label: 'Agenda & Laporan', icon: '📖' },
  ];

  return (
    <div className="tpq-workspace">
      {/* ── Main Tab Navigation Bar ── */}
      <nav className="tpq-nav-bar" aria-label="Navigasi TPQ">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              className={`tpq-nav-tab ${isActive ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
              {tab.badge !== undefined && (
                <span className="tab-badge">{tab.badge}</span>
              )}
            </button>
          );
        })}
      </nav>

      {/* ── Active Tab View ── */}
      <div className="tpq-tab-content">
        {activeTab === 'beranda' && (
          <TPQBerandaTab store={store} onNavigateTab={setActiveTab} />
        )}
        {activeTab === 'santri' && (
          <TPQSantriTab
            store={store}
            onSelectSantriForProgres={handleSelectSantriForProgres}
          />
        )}
        {activeTab === 'absensi' && <TPQAbsensiTab store={store} />}
        {activeTab === 'progres' && (
          <TPQProgresTab
            store={store}
            preselectedSantriId={preselectedSantriId}
          />
        )}
        {activeTab === 'raport' && <TPQRaportTab store={store} />}
        {activeTab === 'kelas' && <TPQKelasPengampuTab store={store} />}
        {activeTab === 'kas' && <TPQKasTab store={store} />}
        {activeTab === 'agenda' && <TPQAgendaLaporanTab store={store} />}
      </div>
    </div>
  );
}

