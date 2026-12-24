import React, { useState } from 'react';
import { fmtRupiah, kasKatColor } from '../../data/tpqAppStore.js';
import FinanceSupabaseSnapshot from '../finance/FinanceSupabaseSnapshot.jsx';
import FinanceManualEntryPanel from '../finance/FinanceManualEntryPanel.jsx';
import FinanceCorrectionPanel from '../finance/FinanceCorrectionPanel.jsx';
import FinanceImportPanel from '../finance/FinanceImportPanel.jsx';
import FinanceApprovalPanel from '../finance/FinanceApprovalPanel.jsx';
import FinanceBatchHistory from '../finance/FinanceBatchHistory.jsx';
import FinancePilotGuide from '../finance/FinancePilotGuide.jsx';

export default function TPQKasTab({ store }) {
  const { kas, addKas, deleteKas } = store;

  const [filterTipe, setFilterTipe] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [showDkmLedger, setShowDkmLedger] = useState(false);

  // Form state
  const [kasForm, setKasForm] = useState({
    tipe: 'masuk',
    kategori: 'spp',
    keterangan: '',
    jumlah: '',
    tanggal: new Date().toISOString().slice(0, 10),
    pj: 'Bendahara TPQ',
  });

  const totalMasuk = kas
    .filter((k) => k.tipe === 'masuk')
    .reduce((acc, curr) => acc + (Number(curr.jumlah) || 0), 0);
  const totalKeluar = kas
    .filter((k) => k.tipe === 'keluar')
    .reduce((acc, curr) => acc + (Number(curr.jumlah) || 0), 0);
  const saldoKas = totalMasuk - totalKeluar;

  const filteredKas = kas.filter((k) => {
    if (filterTipe && k.tipe !== filterTipe) return false;
    return true;
  });

  const handleOpenAddModal = () => {
    setKasForm({
      tipe: 'masuk',
      kategori: 'spp',
      keterangan: '',
      jumlah: '',
      tanggal: new Date().toISOString().slice(0, 10),
      pj: 'Bendahara TPQ',
    });
    setIsAddModalOpen(true);
  };

  const handleSaveKas = (e) => {
    e.preventDefault();
    if (!kasForm.keterangan.trim() || !kasForm.jumlah) {
      alert('Mohon isi keterangan dan nominal transaksi.');
      return;
    }
    addKas({
      ...kasForm,
      jumlah: Number(kasForm.jumlah),
    });
    setIsAddModalOpen(false);
  };

  return (
    <div className="tpq-kas-tab" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* ── Top Bar ── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h2 style={{ fontFamily: 'serif', fontSize: '20px', margin: 0, color: 'var(--tpq-forest)' }}>
            Buku Kas Operasional TPQ
          </h2>
          <p style={{ margin: '2px 0 0', fontSize: '12px', color: 'var(--tpq-text-3)' }}>
            Pencatatan iuran SPP santri, bisyaroh ustadz, infaq pendidikan, dan logistik belajar.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="tpq-btn"
            onClick={() => setShowDkmLedger(!showDkmLedger)}
            style={{
              background: showDkmLedger ? 'var(--tpq-forest)' : 'var(--tpq-bg-card)',
              color: showDkmLedger ? 'var(--tpq-gold)' : 'var(--tpq-text-1)',
            }}
          >
            🏛️ Panel Audit Ledger DKM {showDkmLedger ? '▲' : '▼'}
          </button>

          <button
            type="button"
            className="tpq-btn tpq-btn-primary"
            onClick={handleOpenAddModal}
          >
            ➕ Tambah Transaksi Kas
          </button>
        </div>
      </div>

      {/* ── KPI Cards ── */}
      <div className="tpq-kpi-grid">
        <div className="tpq-kpi-card featured">
          <div className="tpq-kpi-tag">Saldo Kas TPQ</div>
          <div className="tpq-kpi-num">{fmtRupiah(saldoKas)}</div>
          <div className="tpq-kpi-desc">Kas bersih operasional saat ini</div>
        </div>

        <div className="tpq-kpi-card">
          <div className="tpq-kpi-tag" style={{ background: '#E8F5EE', color: '#0F6130' }}>
            Total Pemasukan
          </div>
          <div className="tpq-kpi-num" style={{ color: '#0F6130' }}>
            {fmtRupiah(totalMasuk)}
          </div>
          <div className="tpq-kpi-desc">Akumulasi SPP & infaq pendidikan</div>
        </div>

        <div className="tpq-kpi-card">
          <div className="tpq-kpi-tag" style={{ background: '#FDECEA', color: '#9B2113' }}>
            Total Pengeluaran
          </div>
          <div className="tpq-kpi-num" style={{ color: '#9B2113' }}>
            {fmtRupiah(totalKeluar)}
          </div>
          <div className="tpq-kpi-desc">Bisyaroh ustadz & sarana belajar</div>
        </div>
      </div>

      {/* ── Collapsible DKM Ledger & Audit Panel ── */}
      {showDkmLedger && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', background: 'var(--tpq-bg-hover)', padding: '16px', borderRadius: '16px', border: '1.5px solid var(--tpq-gold-border)' }}>
          <div style={{ fontWeight: 800, fontSize: '13px', color: 'var(--tpq-forest)' }}>
            Panel Integrasi & Audit Keuangan DKM / Supabase (Scope: TPQ)
          </div>
          <FinanceSupabaseSnapshot scope="tpq" />
          <FinanceManualEntryPanel scope="tpq" />
          <FinanceCorrectionPanel scope="tpq" />
          <FinanceImportPanel scope="tpq" />
          <FinanceApprovalPanel scope="tpq" />
          <FinanceBatchHistory scope="tpq" />
          <FinancePilotGuide scope="tpq" />
        </div>
      )}

      {/* ── Filter Bar ── */}
      <div className="tpq-filter-bar">
        <span className="tpq-filter-label">Filter Jenis:</span>
        <div className="tpq-chips">
          <button
            type="button"
            className={`tpq-chip ${filterTipe === '' ? 'active' : ''}`}
            onClick={() => setFilterTipe('')}
          >
            Semua ({kas.length})
          </button>
          <button
            type="button"
            className={`tpq-chip ${filterTipe === 'masuk' ? 'active' : ''}`}
            onClick={() => setFilterTipe('masuk')}
          >
            Pemasukan ({kas.filter((k) => k.tipe === 'masuk').length})
          </button>
          <button
            type="button"
            className={`tpq-chip ${filterTipe === 'keluar' ? 'active' : ''}`}
            onClick={() => setFilterTipe('keluar')}
          >
            Pengeluaran ({kas.filter((k) => k.tipe === 'keluar').length})
          </button>
        </div>
      </div>

      {/* ── Transaction Table ── */}
      <div className="tpq-table-wrap">
        <table className="tpq-table">
          <thead>
            <tr>
              <th style={{ width: '40px', textAlign: 'center' }}>No</th>
              <th>Tanggal</th>
              <th>Keterangan Transaksi</th>
              <th>Kategori</th>
              <th style={{ textAlign: 'right' }}>Nominal</th>
              <th>Penanggung Jawab</th>
              <th style={{ textAlign: 'right' }}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filteredKas.length === 0 ? (
              <tr>
                <td colSpan="7" style={{ textAlign: 'center', padding: '32px', color: 'var(--tpq-text-3)' }}>
                  Belum ada catatan transaksi pada filter ini.
                </td>
              </tr>
            ) : (
              filteredKas.map((k, idx) => {
                const isMasuk = k.tipe === 'masuk';
                const katStyle = kasKatColor(k.kategori);

                return (
                  <tr key={k.id}>
                    <td style={{ textAlign: 'center', color: 'var(--tpq-text-3)' }}>{idx + 1}</td>
                    <td style={{ fontSize: '11.5px', color: 'var(--tpq-text-2)', whiteSpace: 'nowrap' }}>
                      {k.tanggal}
                    </td>
                    <td>
                      <div style={{ fontWeight: 600 }}>{k.keterangan}</div>
                    </td>
                    <td>
                      <span
                        style={{
                          fontSize: '10.5px',
                          fontWeight: 700,
                          padding: '3px 8px',
                          borderRadius: '99px',
                          background: katStyle.bg,
                          color: katStyle.text,
                        }}
                      >
                        {katStyle.label}
                      </span>
                    </td>
                    <td
                      style={{
                        textAlign: 'right',
                        fontWeight: 700,
                        color: isMasuk ? '#0F6130' : '#9B2113',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {isMasuk ? '+ ' : '- '}
                      {fmtRupiah(k.jumlah)}
                    </td>
                    <td style={{ fontSize: '11px', color: 'var(--tpq-text-3)' }}>
                      {k.pj || 'Bendahara'}
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <button
                        type="button"
                        onClick={() => deleteKas(k.id)}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: 'var(--tpq-down-text)',
                          cursor: 'pointer',
                          fontSize: '11px',
                          fontWeight: 600,
                        }}
                        title="Hapus Transaksi"
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* ── Modal Tambah Transaksi ── */}
      {isAddModalOpen && (
        <div className="tpq-modal-backdrop" onClick={() => setIsAddModalOpen(false)}>
          <div className="tpq-modal" onClick={(e) => e.stopPropagation()}>
            <h3 className="tpq-modal-title">Tambah Transaksi Kas TPQ</h3>
            <p className="tpq-modal-sub">
              Pencatatan kas harian operasional TPQ Al Mardhotillah.
            </p>

            <form onSubmit={handleSaveKas}>
              <div className="tpq-form-row">
                <div className="tpq-form-group">
                  <label className="tpq-form-label">Jenis Transaksi</label>
                  <select
                    value={kasForm.tipe}
                    onChange={(e) => setKasForm({ ...kasForm, tipe: e.target.value })}
                  >
                    <option value="masuk">Pemasukan (+)</option>
                    <option value="keluar">Pengeluaran (-)</option>
                  </select>
                </div>
                <div className="tpq-form-group">
                  <label className="tpq-form-label">Kategori</label>
                  <select
                    value={kasForm.kategori}
                    onChange={(e) => setKasForm({ ...kasForm, kategori: e.target.value })}
                  >
                    <option value="spp">SPP Bulanan Santri</option>
                    <option value="infaq">Infaq Pendidikan / Donasi</option>
                    <option value="bisyaroh">Bisyaroh Ustadz / Tenaga Pengajar</option>
                    <option value="logistik">Buku, Iqro & Logistik Kelas</option>
                    <option value="kegiatan">Kegiatan / PHBI / Ujian</option>
                    <option value="operasional">Operasional Lainnya</option>
                  </select>
                </div>
              </div>

              <div className="tpq-form-group" style={{ marginBottom: '12px' }}>
                <label className="tpq-form-label">Keterangan Transaksi *</label>
                <input
                  type="text"
                  required
                  value={kasForm.keterangan}
                  onChange={(e) => setKasForm({ ...kasForm, keterangan: e.target.value })}
                  placeholder="Contoh: Penerimaan SPP Bulan Juli Kelas Madinah"
                />
              </div>

              <div className="tpq-form-row">
                <div className="tpq-form-group">
                  <label className="tpq-form-label">Nominal (Rp) *</label>
                  <input
                    type="number"
                    required
                    min="1000"
                    value={kasForm.jumlah}
                    onChange={(e) => setKasForm({ ...kasForm, jumlah: e.target.value })}
                    placeholder="Contoh: 150000"
                  />
                </div>
                <div className="tpq-form-group">
                  <label className="tpq-form-label">Tanggal Transaksi</label>
                  <input
                    type="date"
                    value={kasForm.tanggal}
                    onChange={(e) => setKasForm({ ...kasForm, tanggal: e.target.value })}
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
                  Simpan Transaksi
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
