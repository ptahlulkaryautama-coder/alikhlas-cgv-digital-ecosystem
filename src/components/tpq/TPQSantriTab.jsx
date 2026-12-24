import React, { useState } from 'react';
import TPQRegistrationInbox from './TPQRegistrationInbox.jsx';
import { KELAS_PALETTE } from '../../data/tpqAppStore.js';

export default function TPQSantriTab({ store, onSelectSantriForProgres }) {
  const { santri, kelas, addSantri, updateSantri, deleteSantri } = store;

  const [filterKelas, setFilterKelas] = useState('');
  const [filterStatus, setFilterStatus] = useState('aktif');
  const [searchQuery, setSearchQuery] = useState('');
  const [showInbox, setShowInbox] = useState(false);

  // Modal States
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedSantriDetail, setSelectedSantriDetail] = useState(null);

  // Form State for Add/Edit
  const [formData, setFormData] = useState({
    nama: '',
    nis: '',
    kelas: kelas[0]?.id || 'madinah',
    gender: 'L',
    tglLahir: '',
    namaWali: '',
    telepon: '',
    level: 'Iqro 1',
    status: 'aktif',
    bintang: 2,
    catatan: '',
  });

  const filteredSantri = santri.filter((s) => {
    if (filterKelas && s.kelas !== filterKelas) return false;
    if (filterStatus && s.status !== filterStatus) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchName = s.nama.toLowerCase().includes(q);
      const matchNis = s.nis.toLowerCase().includes(q);
      const matchWali = (s.namaWali || '').toLowerCase().includes(q);
      if (!matchName && !matchNis && !matchWali) return false;
    }
    return true;
  });

  const handleOpenAddModal = () => {
    setFormData({
      nama: '',
      nis: `MARD-${new Date().getFullYear().toString().slice(-2)}-0${santri.length + 1}`,
      kelas: kelas[0]?.id || 'madinah',
      gender: 'L',
      tglLahir: '2016-01-01',
      namaWali: '',
      telepon: '',
      level: 'Iqro 1',
      status: 'aktif',
      bintang: 2,
      catatan: '',
    });
    setIsAddModalOpen(true);
  };

  const handleSaveSantri = (e) => {
    e.preventDefault();
    if (!formData.nama.trim()) {
      alert('Mohon isi nama santri.');
      return;
    }
    addSantri(formData);
    setIsAddModalOpen(false);
  };

  return (
    <div className="tpq-santri-tab" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* ── Top Bar with Actions ── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h2 style={{ fontFamily: 'serif', fontSize: '20px', margin: 0, color: 'var(--tpq-forest)' }}>
            Direktori Santri
          </h2>
          <p style={{ margin: '2px 0 0', fontSize: '12px', color: 'var(--tpq-text-3)' }}>
            Kelola data induk santri, status kelas, dan kontak wali murid.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="tpq-btn"
            onClick={() => setShowInbox(!showInbox)}
            style={{
              background: showInbox ? 'var(--tpq-forest)' : 'var(--tpq-bg-card)',
              color: showInbox ? 'var(--tpq-gold)' : 'var(--tpq-text-1)',
            }}
          >
            📬 Pendaftaran Online {showInbox ? '▲' : '▼'}
          </button>

          <button
            type="button"
            className="tpq-btn tpq-btn-primary"
            onClick={handleOpenAddModal}
          >
            ➕ Tambah Santri Baru
          </button>
        </div>
      </div>

      {/* ── Collapsible Online Registration Inbox ── */}
      {showInbox && (
        <div style={{ background: '#fff', borderRadius: '16px', padding: '16px', border: '1.5px solid var(--tpq-gold-border)' }}>
          <TPQRegistrationInbox />
        </div>
      )}

      {/* ── Filters Bar ── */}
      <div className="tpq-filter-bar">
        <span className="tpq-filter-label">Status:</span>
        <div className="tpq-chips">
          <button
            type="button"
            className={`tpq-chip ${filterStatus === 'aktif' ? 'active' : ''}`}
            onClick={() => setFilterStatus('aktif')}
          >
            Aktif
          </button>
          <button
            type="button"
            className={`tpq-chip ${filterStatus === 'nonaktif' ? 'active' : ''}`}
            onClick={() => setFilterStatus('nonaktif')}
          >
            Non-Aktif
          </button>
          <button
            type="button"
            className={`tpq-chip ${filterStatus === '' ? 'active' : ''}`}
            onClick={() => setFilterStatus('')}
          >
            Semua
          </button>
        </div>

        <span className="tpq-filter-label" style={{ marginLeft: '8px' }}>Kelas:</span>
        <select
          className="tpq-select-input"
          value={filterKelas}
          onChange={(e) => setFilterKelas(e.target.value)}
        >
          <option value="">Semua Kelompok</option>
          {kelas.map((k) => (
            <option key={k.id} value={k.id}>
              {k.nama}
            </option>
          ))}
        </select>

        <div style={{ marginLeft: 'auto', display: 'flex', gap: '8px', alignItems: 'center' }}>
          <input
            type="text"
            className="tpq-search-input"
            placeholder="Cari santri / NIS / wali…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* ── Santri List Table ── */}
      <div className="tpq-table-wrap">
        <table className="tpq-table">
          <thead>
            <tr>
              <th style={{ width: '40px', textAlign: 'center' }}>No</th>
              <th>Nama Lengkap & NIS</th>
              <th>Kelompok Kelas</th>
              <th>Capaian Kurikulum</th>
              <th style={{ textAlign: 'center' }}>Bintang</th>
              <th>Wali Santri & Kontak</th>
              <th style={{ textAlign: 'center' }}>Status</th>
              <th style={{ textAlign: 'right' }}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filteredSantri.length === 0 ? (
              <tr>
                <td colSpan="8" style={{ textAlign: 'center', padding: '32px', color: 'var(--tpq-text-3)' }}>
                  Tidak ada santri yang sesuai dengan filter pencarian.
                </td>
              </tr>
            ) : (
              filteredSantri.map((s, idx) => {
                const kInfo = kelas.find((k) => k.id === s.kelas);
                const pal = KELAS_PALETTE[s.kelas] || { bg: '#E8F5EE', border: '#1A7A50' };
                return (
                  <tr key={s.id}>
                    <td style={{ textAlign: 'center', color: 'var(--tpq-text-3)', fontWeight: 600 }}>
                      {idx + 1}
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div
                          style={{
                            width: '32px',
                            height: '32px',
                            borderRadius: '50%',
                            background: s.gender === 'P' ? '#FDECEA' : '#E8EEF8',
                            color: s.gender === 'P' ? '#9B2113' : '#1B3A7A',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 700,
                            fontSize: '11px',
                          }}
                        >
                          {s.gender === 'P' ? '🧕' : '👦'}
                        </div>
                        <div>
                          <div style={{ fontWeight: 700, color: 'var(--tpq-text-1)' }}>
                            {s.nama}
                          </div>
                          <div style={{ fontSize: '10.5px', color: 'var(--tpq-text-3)' }}>
                            NIS: {s.nis}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span
                        style={{
                          fontSize: '11px',
                          fontWeight: 700,
                          padding: '3px 8px',
                          borderRadius: '6px',
                          background: pal.bg,
                          color: pal.border,
                        }}
                      >
                        {kInfo?.nama || s.kelas}
                      </span>
                    </td>
                    <td>
                      <span style={{ fontWeight: 600, fontSize: '12px' }}>{s.level}</span>
                    </td>
                    <td style={{ textAlign: 'center' }}>
                      <span title={`${s.bintang} Bintang`}>
                        {'⭐'.repeat(s.bintang || 2)}
                      </span>
                    </td>
                    <td>
                      <div style={{ fontSize: '12px', fontWeight: 600 }}>{s.namaWali || '-'}</div>
                      <div style={{ fontSize: '11px', color: 'var(--tpq-text-3)' }}>
                        {s.telepon || '-'}
                      </div>
                    </td>
                    <td style={{ textAlign: 'center' }}>
                      <span
                        style={{
                          fontSize: '10.5px',
                          fontWeight: 700,
                          padding: '3px 8px',
                          borderRadius: '99px',
                          background: s.status === 'aktif' ? '#E8F5EE' : '#EDE9DF',
                          color: s.status === 'aktif' ? '#0F6130' : '#6B7F74',
                        }}
                      >
                        {s.status === 'aktif' ? 'Aktif' : 'Non-Aktif'}
                      </span>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <div style={{ display: 'inline-flex', gap: '6px' }}>
                        <button
                          type="button"
                          className="tpq-btn tpq-btn-sm"
                          onClick={() => setSelectedSantriDetail(s)}
                          title="Lihat Detail Santri"
                        >
                          Detail
                        </button>
                        <button
                          type="button"
                          className="tpq-btn tpq-btn-sm tpq-btn-primary"
                          onClick={() => onSelectSantriForProgres(s.id)}
                          title="Buka Lembar Progres Belajar"
                        >
                          Progres →
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* ── Modal Tambah Santri Baru ── */}
      {isAddModalOpen && (
        <div className="tpq-modal-backdrop" onClick={() => setIsAddModalOpen(false)}>
          <div className="tpq-modal" onClick={(e) => e.stopPropagation()}>
            <h3 className="tpq-modal-title">Pendaftaran Santri Baru</h3>
            <p className="tpq-modal-sub">
              Tambahkan santri ke basis data akademik TPQ Al Mardhotillah.
            </p>

            <form onSubmit={handleSaveSantri}>
              <div className="tpq-form-row">
                <div className="tpq-form-group">
                  <label className="tpq-form-label">Nama Lengkap Santri *</label>
                  <input
                    type="text"
                    required
                    value={formData.nama}
                    onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                    placeholder="Contoh: Muhammad Farhan"
                  />
                </div>
                <div className="tpq-form-group">
                  <label className="tpq-form-label">Nomor Induk Santri (NIS)</label>
                  <input
                    type="text"
                    value={formData.nis}
                    onChange={(e) => setFormData({ ...formData, nis: e.target.value })}
                  />
                </div>
              </div>

              <div className="tpq-form-row">
                <div className="tpq-form-group">
                  <label className="tpq-form-label">Kelompok Kelas</label>
                  <select
                    value={formData.kelas}
                    onChange={(e) => setFormData({ ...formData, kelas: e.target.value })}
                  >
                    {kelas.map((k) => (
                      <option key={k.id} value={k.id}>
                        {k.nama} ({k.sesi})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="tpq-form-group">
                  <label className="tpq-form-label">Jenis Kelamin</label>
                  <select
                    value={formData.gender}
                    onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                  >
                    <option value="L">Laki-laki (Ikhwan)</option>
                    <option value="P">Perempuan (Akhwat)</option>
                  </select>
                </div>
              </div>

              <div className="tpq-form-row">
                <div className="tpq-form-group">
                  <label className="tpq-form-label">Level Awal Masuk</label>
                  <input
                    type="text"
                    value={formData.level}
                    onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                    placeholder="Contoh: Iqro 1"
                  />
                </div>
                <div className="tpq-form-group">
                  <label className="tpq-form-label">Capaian Bintang</label>
                  <select
                    value={formData.bintang}
                    onChange={(e) => setFormData({ ...formData, bintang: Number(e.target.value) })}
                  >
                    <option value="3">⭐⭐⭐ (Mumtaz)</option>
                    <option value="2">⭐⭐ (Jayyid Jiddan)</option>
                    <option value="1">⭐ (Jayyid)</option>
                  </select>
                </div>
              </div>

              <div className="tpq-form-row">
                <div className="tpq-form-group">
                  <label className="tpq-form-label">Nama Orang Tua / Wali</label>
                  <input
                    type="text"
                    value={formData.namaWali}
                    onChange={(e) => setFormData({ ...formData, namaWali: e.target.value })}
                    placeholder="Contoh: Bapak Ahmad"
                  />
                </div>
                <div className="tpq-form-group">
                  <label className="tpq-form-label">No. Telepon / WhatsApp</label>
                  <input
                    type="text"
                    value={formData.telepon}
                    onChange={(e) => setFormData({ ...formData, telepon: e.target.value })}
                    placeholder="0812xxxx"
                  />
                </div>
              </div>

              <div className="tpq-modal-actions">
                <button
                  type="button"
                  className="tpq-btn"
                  onClick={() => setIsAddModalOpen(false)}
                >
                  Batal
                </button>
                <button type="submit" className="tpq-btn tpq-btn-primary">
                  Simpan Santri
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── Modal Detail Santri ── */}
      {selectedSantriDetail && (
        <div className="tpq-modal-backdrop" onClick={() => setSelectedSantriDetail(null)}>
          <div className="tpq-modal" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '16px' }}>
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '50%',
                  background: 'var(--tpq-forest)',
                  color: 'var(--tpq-gold)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '20px',
                  fontWeight: 700,
                }}
              >
                {selectedSantriDetail.gender === 'P' ? '🧕' : '👦'}
              </div>
              <div>
                <h3 className="tpq-modal-title" style={{ margin: 0 }}>
                  {selectedSantriDetail.nama}
                </h3>
                <div style={{ fontSize: '12px', color: 'var(--tpq-text-3)' }}>
                  NIS: {selectedSantriDetail.nis} · {selectedSantriDetail.status === 'aktif' ? 'Santri Aktif' : 'Non-Aktif'}
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', background: 'var(--tpq-bg-hover)', padding: '14px', borderRadius: '12px', fontSize: '12px' }}>
              <div>
                <span style={{ color: 'var(--tpq-text-3)' }}>Kelompok Kelas:</span>
                <div style={{ fontWeight: 700, marginTop: '2px' }}>
                  {kelas.find((k) => k.id === selectedSantriDetail.kelas)?.nama || selectedSantriDetail.kelas}
                </div>
              </div>
              <div>
                <span style={{ color: 'var(--tpq-text-3)' }}>Level Capaian:</span>
                <div style={{ fontWeight: 700, marginTop: '2px' }}>
                  {selectedSantriDetail.level} ({'⭐'.repeat(selectedSantriDetail.bintang || 2)})
                </div>
              </div>
              <div>
                <span style={{ color: 'var(--tpq-text-3)' }}>Nama Wali:</span>
                <div style={{ fontWeight: 700, marginTop: '2px' }}>
                  {selectedSantriDetail.namaWali || '-'}
                </div>
              </div>
              <div>
                <span style={{ color: 'var(--tpq-text-3)' }}>No. WhatsApp:</span>
                <div style={{ fontWeight: 700, marginTop: '2px' }}>
                  {selectedSantriDetail.telepon || '-'}
                </div>
              </div>
            </div>

            <div className="tpq-modal-actions">
              <button
                type="button"
                className="tpq-btn"
                onClick={() => setSelectedSantriDetail(null)}
              >
                Tutup
              </button>
              <button
                type="button"
                className="tpq-btn tpq-btn-primary"
                onClick={() => {
                  const id = selectedSantriDetail.id;
                  setSelectedSantriDetail(null);
                  onSelectSantriForProgres(id);
                }}
              >
                Buka Riwayat Progres Santri →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
