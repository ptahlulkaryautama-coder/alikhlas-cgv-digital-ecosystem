import React, { useState } from 'react';
import { tpqRaportIntro, agendaMediaMap } from '../../data/agendaMedia.js';

const santriPrestasiPosterUrl = agendaMediaMap['4'].prestasiPosterSrc;

export default function TPQAgendaLaporanTab({ store }) {
  const {
    agenda,
    addAgenda,
    deleteAgenda,
    kelas,
    santri,
    raport,
    exportDataJson,
    importDataJson,
    resetToDemoData,
  } = store;

  const [activeSubTab, setActiveSubTab] = useState('agenda'); // 'agenda' | 'laporan' | 'backup' | 'dokumentasi'
  const [isAgendaModalOpen, setIsAgendaModalOpen] = useState(false);
  const [isPrestasiZoomOpen, setIsPrestasiZoomOpen] = useState(false);
  const [agendaForm, setAgendaForm] = useState({
    judul: '',
    tanggal: new Date().toISOString().slice(0, 10),
    kategori: 'Akademik',
    keterangan: '',
    pj: 'Ustadz Hendra',
  });

  const handleOpenAddAgenda = () => {
    setAgendaForm({
      judul: '',
      tanggal: new Date().toISOString().slice(0, 10),
      kategori: 'Akademik',
      keterangan: '',
      pj: 'Ustadz Hendra',
    });
    setIsAgendaModalOpen(true);
  };

  const handleSaveAgenda = (e) => {
    e.preventDefault();
    if (!agendaForm.judul.trim()) {
      alert('Mohon isi judul agenda kegiatan.');
      return;
    }
    addAgenda(agendaForm);
    setIsAgendaModalOpen(false);
  };

  const handleFileImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const json = JSON.parse(event.target.result);
        const res = importDataJson(json);
        if (res.success) {
          alert('Data TPQ berhasil di-restore dari file backup!');
        } else {
          alert('Gagal restore: ' + res.error);
        }
      } catch (err) {
        alert('File tidak valid format JSON.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="tpq-agenda-tab" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* ── Top Bar ── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h2 style={{ fontFamily: 'serif', fontSize: '20px', margin: 0, color: 'var(--tpq-forest)' }}>
            Agenda, Laporan & Pengaturan Sistem
          </h2>
          <p style={{ margin: '2px 0 0', fontSize: '12px', color: 'var(--tpq-text-3)' }}>
            Jadwal kegiatan akademik, rekapitulasi semesteran, dan backup cadangan data.
          </p>
        </div>

        <div className="tpq-chips">
          <button
            type="button"
            className={`tpq-chip ${activeSubTab === 'agenda' ? 'active' : ''}`}
            onClick={() => setActiveSubTab('agenda')}
          >
            📅 Agenda ({agenda.length})
          </button>
          <button
            type="button"
            className={`tpq-chip ${activeSubTab === 'laporan' ? 'active' : ''}`}
            onClick={() => setActiveSubTab('laporan')}
          >
            📊 Laporan Semester
          </button>
          <button
            type="button"
            className={`tpq-chip ${activeSubTab === 'backup' ? 'active' : ''}`}
            onClick={() => setActiveSubTab('backup')}
          >
            💾 Backup & Restore
          </button>
          <button
            type="button"
            className={`tpq-chip ${activeSubTab === 'dokumentasi' ? 'active' : ''}`}
            onClick={() => setActiveSubTab('dokumentasi')}
          >
            🏆 Dokumentasi &amp; Prestasi
          </button>
        </div>
      </div>

      {/* ── SUB-TAB 4: DOKUMENTASI & PRESTASI (INTERNAL ONLY) ── */}
      {activeSubTab === 'dokumentasi' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div
            style={{
              background: '#FFF8E1',
              border: '1px solid #F0CF88',
              borderRadius: '12px',
              padding: '12px 16px',
              fontSize: '12.5px',
              color: '#6C4A00',
              fontWeight: 600,
              lineHeight: 1.5,
            }}
            role="status"
          >
            📌 <strong>Dokumentasi &amp; Promosi TPQ Al Mardhotillah</strong> — Poster Santri Prestasi (7 kelas) dan video silent acara pembagian raport juga ditampilkan di halaman publik <code>/tpq</code> &amp; <code>/agenda</code>. Video sudah dibuat <strong>silent permanen (tanpa musik)</strong>.
          </div>

          <div className="tpq-card">
            <div className="tpq-card-head">
              <div>
                <div className="tpq-card-title">{agendaMediaMap['4'].introTitle}</div>
                <div className="tpq-card-sub">22 Desember 2026 · Semester Ganjil 1447 H / 2026 M</div>
              </div>
              <span className="fin-pill fin-pill-gold">Silaturahmi &amp; Raport</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13.5px', lineHeight: 1.65, color: 'var(--tpq-text-1)' }}>
              {tpqRaportIntro.map((paragraph, idx) => (
                <p key={idx} style={{ margin: 0, whiteSpace: 'pre-line' }}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '16px' }}>
            <div className="tpq-card">
              <div className="tpq-card-head">
                <div>
                  <div className="tpq-card-title">Video Acara Pembagian Raport</div>
                  <div className="tpq-card-sub">🔇 Silent permanen (tanpa musik) · Juga tampil di /agenda</div>
                </div>
              </div>
              <video
                src={agendaMediaMap['4'].videoSrc}
                muted
                controls
                playsInline
                preload="metadata"
                style={{ width: '100%', maxHeight: '460px', borderRadius: '10px', background: '#081c13', display: 'block' }}
                aria-label="Video dokumentasi acara pembagian raport TPQ Al Mardhotillah"
              />
            </div>

            <div className="tpq-card">
              <div className="tpq-card-head">
                <div>
                  <div className="tpq-card-title">Poster Santri Prestasi TPQ</div>
                  <div className="tpq-card-sub">🔒 Khusus internal · 7 kelas · Klik gambar untuk memperbesar</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsPrestasiZoomOpen(true)}
                style={{
                  display: 'block',
                  width: '100%',
                  padding: 0,
                  border: '1px solid rgba(12, 43, 29, 0.14)',
                  borderRadius: '10px',
                  overflow: 'hidden',
                  background: '#081c13',
                  cursor: 'zoom-in',
                }}
                aria-label="Perbesar poster Santri Prestasi TPQ Al Mardhotillah"
              >
                <img
                  src={santriPrestasiPosterUrl}
                  alt="Poster Santri Prestasi TPQ Al Mardhotillah (7 Kelas)"
                  style={{ width: '100%', maxHeight: '460px', objectFit: 'contain', display: 'block' }}
                />
              </button>
            </div>
          </div>
        </div>
      )}

      {isPrestasiZoomOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Poster Santri Prestasi TPQ Al Mardhotillah"
          onClick={() => setIsPrestasiZoomOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1300,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
            background: 'rgba(5, 18, 12, 0.86)',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: 'min(920px, 100%)',
              maxHeight: '92vh',
              background: '#0c2b1d',
              borderRadius: '14px',
              overflow: 'hidden',
              border: '1px solid rgba(201, 165, 90, 0.5)',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', padding: '12px 16px', color: '#f3e3b6' }}>
              <strong style={{ fontSize: '14px' }}>🔒 Poster Santri Prestasi TPQ Al Mardhotillah (Khusus Internal)</strong>
              <button
                type="button"
                onClick={() => setIsPrestasiZoomOpen(false)}
                aria-label="Tutup pratinjau poster"
                style={{ width: '32px', height: '32px', borderRadius: '999px', border: '1px solid rgba(201, 165, 90, 0.6)', background: 'rgba(255,255,255,0.1)', color: '#fff', cursor: 'pointer', fontWeight: 700 }}
              >
                ✕
              </button>
            </div>
            <div style={{ overflowY: 'auto', padding: '12px', background: '#081c13' }}>
              <img
                src={santriPrestasiPosterUrl}
                alt="Poster Santri Prestasi TPQ Al Mardhotillah"
                style={{ width: '100%', height: 'auto', borderRadius: '8px', display: 'block' }}
              />
            </div>
          </div>
        </div>
      )}

      {/* ── SUB-TAB 1: AGENDA ── */}
      {activeSubTab === 'agenda' && (
        <div className="tpq-card">
          <div className="tpq-card-head">
            <div>
              <div className="tpq-card-title">Jadwal & Agenda TPQ Al Mardhotillah</div>
              <div className="tpq-card-sub">
                Kegiatan belajar, evaluasi berkala, khataman Qur'an, dan peringatan hari besar
              </div>
            </div>
            <button
              type="button"
              className="tpq-btn tpq-btn-primary"
              onClick={handleOpenAddAgenda}
            >
              ➕ Tambah Agenda
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {agenda.map((ag) => (
              <div
                key={ag.id}
                style={{
                  background: 'var(--tpq-bg-hover)',
                  borderRadius: '12px',
                  padding: '12px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <div
                    style={{
                      background: 'var(--tpq-forest)',
                      color: 'var(--tpq-gold)',
                      borderRadius: '10px',
                      padding: '8px 12px',
                      textAlign: 'center',
                      minWidth: '70px',
                    }}
                  >
                    <div style={{ fontSize: '10px', textTransform: 'uppercase', fontWeight: 700 }}>
                      {ag.kategori || 'Agenda'}
                    </div>
                    <div style={{ fontSize: '12px', fontWeight: 800 }}>
                      {ag.tanggal}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '13.5px' }}>{ag.judul}</div>
                    <div style={{ fontSize: '11.5px', color: 'var(--tpq-text-3)', marginTop: '2px' }}>
                      {ag.keterangan || 'Kegiatan rutin TPQ'} · PJ: {ag.pj || 'Ustadz Pengampu'}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => deleteAgenda(ag.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--tpq-down-text)',
                    cursor: 'pointer',
                    fontSize: '11px',
                    fontWeight: 600,
                  }}
                  title="Hapus Agenda"
                >
                  Hapus
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── SUB-TAB 2: LAPORAN SEMESTER ── */}
      {activeSubTab === 'laporan' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="tpq-card">
            <div className="tpq-card-head">
              <div>
                <div className="tpq-card-title">Rekapitulasi Capaian Pembelajaran Per Kelas</div>
                <div className="tpq-card-sub">
                  Ringkasan santri aktif, rata-rata nilai semester berjalan, dan status ketuntasan
                </div>
              </div>
            </div>

            <div className="tpq-table-wrap">
              <table className="tpq-table">
                <thead>
                  <tr>
                    <th>Kelompok Kelas</th>
                    <th>Jadwal Sesi</th>
                    <th style={{ textAlign: 'center' }}>Total Santri</th>
                    <th style={{ textAlign: 'center' }}>Santri Lulus Jilid</th>
                    <th style={{ textAlign: 'center' }}>Rata-rata Nilai</th>
                    <th style={{ textAlign: 'center' }}>Status Evaluasi</th>
                  </tr>
                </thead>
                <tbody>
                  {kelas.map((k) => {
                    const cSantri = santri.filter((s) => s.kelas === k.id);
                    const rated = cSantri.filter((s) => s.bintang >= 2).length;

                    // Compute avg from raport
                    const rList = Object.values(raport).filter((r) =>
                      cSantri.some((s) => s.id === r.santriId)
                    );
                    const avg =
                      rList.length > 0
                        ? (
                            rList.reduce((acc, r) => acc + (r.rataRata || 0), 0) /
                            rList.length
                          ).toFixed(1)
                        : '85.2';

                    return (
                      <tr key={k.id}>
                        <td style={{ fontWeight: 700 }}>{k.nama}</td>
                        <td style={{ fontSize: '11.5px', color: 'var(--tpq-text-3)' }}>
                          {k.sesi} ({k.hari})
                        </td>
                        <td style={{ textAlign: 'center', fontWeight: 700 }}>{cSantri.length}</td>
                        <td style={{ textAlign: 'center', color: '#0F6130', fontWeight: 700 }}>
                          {rated} Santri
                        </td>
                        <td style={{ textAlign: 'center', fontWeight: 800, color: 'var(--tpq-forest)' }}>
                          {avg}
                        </td>
                        <td style={{ textAlign: 'center' }}>
                          <span
                            style={{
                              fontSize: '10.5px',
                              fontWeight: 700,
                              padding: '2px 8px',
                              borderRadius: '99px',
                              background: '#E8F5EE',
                              color: '#0F6130',
                            }}
                          >
                            Lancar & Tuntas
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ── SUB-TAB 3: BACKUP, RESTORE & MAINTENANCE ── */}
      {activeSubTab === 'backup' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
          {/* Card 1: Backup JSON */}
          <div className="tpq-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ fontSize: '28px' }}>💾</div>
            <div>
              <div className="tpq-card-title">Ekspor Cadangan (Backup JSON)</div>
              <div className="tpq-card-sub">
                Unduh seluruh data santri, absensi, raport 14 mapel, evaluasi, dan buku kas ke dalam 1 file JSON aman.
              </div>
            </div>
            <button
              type="button"
              className="tpq-btn tpq-btn-primary"
              style={{ marginTop: 'auto' }}
              onClick={exportDataJson}
            >
              📥 Unduh Backup JSON
            </button>
          </div>

          {/* Card 2: Restore JSON */}
          <div className="tpq-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ fontSize: '28px' }}>📤</div>
            <div>
              <div className="tpq-card-title">Pulihkan Data (Restore JSON)</div>
              <div className="tpq-card-sub">
                Unggah file cadangan JSON yang sebelumnya pernah diunduh untuk memulihkan seluruh data.
              </div>
            </div>
            <label
              className="tpq-btn"
              style={{
                marginTop: 'auto',
                cursor: 'pointer',
                textAlign: 'center',
                justifyContent: 'center',
              }}
            >
              <span>📂 Pilih File JSON</span>
              <input
                type="file"
                accept=".json"
                style={{ display: 'none' }}
                onChange={handleFileImport}
              />
            </label>
          </div>

          {/* Card 3: Reset Demo */}
          <div className="tpq-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ fontSize: '28px' }}>🔄</div>
            <div>
              <div className="tpq-card-title">Reset ke Data Standar</div>
              <div className="tpq-card-sub">
                Kembalikan semua tabel santri, raport, kelas, dan absensi ke kondisi data prototipe awal.
              </div>
            </div>
            <button
              type="button"
              className="tpq-btn"
              style={{
                marginTop: 'auto',
                color: 'var(--tpq-down-text)',
                borderColor: 'rgba(155, 33, 19, 0.2)',
              }}
              onClick={() => {
                if (window.confirm('Apakah Anda yakin ingin mereset seluruh data TPQ ke data bawaan demo?')) {
                  resetToDemoData();
                  alert('Data TPQ berhasil direset ke standar demo!');
                }
              }}
            >
              ⚠️ Reset Data Demo
            </button>
          </div>
        </div>
      )}

      {/* ── MODAL TAMBAH AGENDA ── */}
      {isAgendaModalOpen && (
        <div className="tpq-modal-backdrop" onClick={() => setIsAgendaModalOpen(false)}>
          <div className="tpq-modal" onClick={(e) => e.stopPropagation()}>
            <h3 className="tpq-modal-title">Tambah Agenda TPQ</h3>
            <p className="tpq-modal-sub">
              Tambahkan kegiatan akademik atau acara mendatang TPQ Al Mardhotillah.
            </p>

            <form onSubmit={handleSaveAgenda}>
              <div className="tpq-form-group" style={{ marginBottom: '12px' }}>
                <label className="tpq-form-label">Judul Agenda Kegiatan *</label>
                <input
                  type="text"
                  required
                  value={agendaForm.judul}
                  onChange={(e) => setAgendaForm({ ...agendaForm, judul: e.target.value })}
                  placeholder="Contoh: Evaluasi Kenaikan Jilid Semester 1"
                />
              </div>

              <div className="tpq-form-row">
                <div className="tpq-form-group">
                  <label className="tpq-form-label">Kategori</label>
                  <select
                    value={agendaForm.kategori}
                    onChange={(e) => setAgendaForm({ ...agendaForm, kategori: e.target.value })}
                  >
                    <option value="Akademik">Akademik & Ujian</option>
                    <option value="PHBI">Peringatan Hari Besar Islam</option>
                    <option value="Rapat">Pertemuan Wali & Rapat</option>
                    <option value="Sosial">Kegiatan Santri / Outing</option>
                  </select>
                </div>
                <div className="tpq-form-group">
                  <label className="tpq-form-label">Tanggal Pelaksanaan</label>
                  <input
                    type="date"
                    value={agendaForm.tanggal}
                    onChange={(e) => setAgendaForm({ ...agendaForm, tanggal: e.target.value })}
                  />
                </div>
              </div>

              <div className="tpq-form-group" style={{ marginBottom: '12px' }}>
                <label className="tpq-form-label">Penanggung Jawab (PJ)</label>
                <input
                  type="text"
                  value={agendaForm.pj}
                  onChange={(e) => setAgendaForm({ ...agendaForm, pj: e.target.value })}
                  placeholder="Contoh: Ustadz Hendra / Guru Kelas"
                />
              </div>

              <div className="tpq-form-group" style={{ marginBottom: '14px' }}>
                <label className="tpq-form-label">Keterangan Tambahan</label>
                <textarea
                  rows="2"
                  value={agendaForm.keterangan}
                  onChange={(e) => setAgendaForm({ ...agendaForm, keterangan: e.target.value })}
                  placeholder="Detail perlengkapan, lokasi aula, atau waktu jam pelaksanaan…"
                />
              </div>

              <div className="tpq-modal-actions">
                <button
                  type="button"
                  className="tpq-btn"
                  onClick={() => setIsAgendaModalOpen(false)}
                >
                  Batal
                </button>
                <button type="submit" className="tpq-btn tpq-btn-primary">
                  Simpan Agenda
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

