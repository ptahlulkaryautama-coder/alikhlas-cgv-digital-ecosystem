import React, { useState, useMemo } from 'react';
import { KURIKULUM, KELAS_PALETTE } from '../../data/tpqAppStore.js';

export default function TPQProgresTab({ store, preselectedSantriId }) {
  const { santri, kelas, evaluasi, addEvaluasi, deleteEvaluasi, updateSantri } = store;

  const [selectedSantriId, setSelectedSantriId] = useState(
    preselectedSantriId || (santri[0]?.id || '')
  );

  // Modal State for adding evaluation
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [evalForm, setEvalForm] = useState({
    periode: 'Juli 2026',
    tipe: 'Bulanan',
    level: "Iqro' 2",
    bintang: 3,
    catatan: '',
  });

  const currentSantri = useMemo(() => {
    return santri.find((s) => s.id === selectedSantriId) || santri[0] || null;
  }, [santri, selectedSantriId]);

  const santriEvaluations = useMemo(() => {
    if (!currentSantri) return [];
    return evaluasi.filter((e) => e.santriId === currentSantri.id);
  }, [evaluasi, currentSantri]);

  // Current level index in kurikulum
  const currentLevelIndex = useMemo(() => {
    if (!currentSantri) return 0;
    const idx = KURIKULUM.findIndex(
      (k) =>
        k.label.toLowerCase() === (currentSantri.level || '').toLowerCase() ||
        k.id.toLowerCase() === (currentSantri.level || '').toLowerCase()
    );
    return idx >= 0 ? idx : 1;
  }, [currentSantri]);

  const handleOpenModal = () => {
    setEvalForm({
      periode: 'Juli 2026',
      tipe: 'Bulanan',
      level: currentSantri?.level || "Iqro' 2",
      bintang: currentSantri?.bintang || 2,
      catatan: '',
    });
    setIsModalOpen(true);
  };

  const handleSaveEval = (e) => {
    e.preventDefault();
    if (!currentSantri) return;

    addEvaluasi({
      santriId: currentSantri.id,
      periode: evalForm.periode,
      tipe: evalForm.tipe,
      level: evalForm.level,
      bintang: Number(evalForm.bintang),
      catatan: evalForm.catatan,
      tanggal: new Date().toISOString().slice(0, 10),
    });

    // Also update santri current level & stars
    updateSantri(currentSantri.id, {
      level: evalForm.level,
      bintang: Number(evalForm.bintang),
    });

    setIsModalOpen(false);
  };

  if (!currentSantri) {
    return (
      <div className="tpq-card" style={{ textAlign: 'center', padding: '40px' }}>
        <p>Belum ada data santri terdaftar.</p>
      </div>
    );
  }

  const kInfo = kelas.find((k) => k.id === currentSantri.kelas);
  const pal = KELAS_PALETTE[currentSantri.kelas] || { bg: '#E8F5EE', border: '#1A7A50' };

  return (
    <div className="tpq-progres-tab" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* ── Top Selector & Actions ── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--tpq-text-3)' }}>
            Pilih Santri:
          </span>
          <select
            className="tpq-select-input"
            style={{ fontWeight: 700, fontSize: '13px' }}
            value={currentSantri.id}
            onChange={(e) => setSelectedSantriId(e.target.value)}
          >
            {santri.map((s) => (
              <option key={s.id} value={s.id}>
                {s.nama} ({kelas.find((k) => k.id === s.kelas)?.nama || s.kelas})
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          className="tpq-btn tpq-btn-primary"
          onClick={handleOpenModal}
        >
          ➕ Catat Evaluasi & Kenaikan
        </button>
      </div>

      {/* ── Santri Hero Card ── */}
      <div
        style={{
          background: 'linear-gradient(135deg, var(--tpq-forest) 0%, var(--tpq-forest-mid) 100%)',
          borderRadius: '20px',
          padding: '20px 24px',
          color: '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '16px',
          boxShadow: '0 4px 20px rgba(14, 56, 40, 0.25)',
          border: '1px solid rgba(201, 165, 90, 0.3)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.15)',
              border: '2px solid rgba(201, 165, 90, 0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '26px',
              fontWeight: 800,
            }}
          >
            {currentSantri.gender === 'P' ? '🧕' : '👦'}
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <h2 style={{ fontFamily: 'serif', fontSize: '22px', margin: 0, color: '#fff' }}>
                {currentSantri.nama}
              </h2>
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 700,
                  padding: '2px 8px',
                  borderRadius: '99px',
                  background: pal.bg,
                  color: pal.border,
                }}
              >
                {kInfo?.nama || currentSantri.kelas}
              </span>
            </div>
            <div style={{ fontSize: '12px', color: 'rgba(255, 255, 255, 0.75)', marginTop: '4px' }}>
              NIS: {currentSantri.nis} · Wali: {currentSantri.namaWali || '-'} ({currentSantri.telepon || '-'})
            </div>
          </div>
        </div>

        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '11px', color: 'var(--tpq-gold-pale)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            Level Capaian Aktif
          </div>
          <div style={{ fontSize: '20px', fontWeight: 800, color: '#fff', marginTop: '2px' }}>
            {currentSantri.level}
          </div>
          <div style={{ fontSize: '18px', marginTop: '2px' }}>
            {'⭐'.repeat(currentSantri.bintang || 2)}
          </div>
        </div>
      </div>

      {/* ── Kurikulum Roadmap Stages ── */}
      <div className="tpq-card">
        <div className="tpq-card-head">
          <div>
            <div className="tpq-card-title">Roadmap Kurikulum & Tahapan Capaian</div>
            <div className="tpq-card-sub">
              Jejak langkah pembelajaran dari Iqro dasar hingga Al-Qur'an dan Tahfidz
            </div>
          </div>
        </div>

        {/* Group 1: Iqro */}
        <div className="tpq-stage-group">
          <div className="tpq-stage-title">Jilid Iqro' (Fondasi Dasar Membaca)</div>
          <div className="tpq-stages-row">
            {KURIKULUM.filter((k) => k.group === 'iqro').map((k, idx) => {
              const isDone = idx < currentLevelIndex;
              const isCurrent = idx === currentLevelIndex;
              let stageClass = 'future';
              if (isDone) stageClass = 'done';
              else if (isCurrent) stageClass = 'current';

              return (
                <div key={k.id} className={`tpq-stage-pill ${stageClass}`}>
                  <span>{k.icon}</span>
                  <span>{k.label}</span>
                  {isDone && <span style={{ fontSize: '10px' }}>✓</span>}
                  {isCurrent && <span style={{ fontSize: '10px' }}>📍 Aktif</span>}
                </div>
              );
            })}
          </div>
        </div>

        {/* Group 2: Al-Quran & Tahsin */}
        <div className="tpq-stage-group">
          <div className="tpq-stage-title">Al-Qur'an & Tahsinul Qiro'ah</div>
          <div className="tpq-stages-row">
            {KURIKULUM.filter((k) => k.group === 'quran').map((k, idx) => {
              const fullIdx = 6 + idx;
              const isDone = fullIdx < currentLevelIndex;
              const isCurrent = fullIdx === currentLevelIndex;
              let stageClass = 'future';
              if (isDone) stageClass = 'done';
              else if (isCurrent) stageClass = 'current';

              return (
                <div key={k.id} className={`tpq-stage-pill ${stageClass}`}>
                  <span>{k.icon}</span>
                  <span>{k.label}</span>
                  {isDone && <span style={{ fontSize: '10px' }}>✓</span>}
                  {isCurrent && <span style={{ fontSize: '10px' }}>📍 Aktif</span>}
                </div>
              );
            })}
          </div>
        </div>

        {/* Group 3: Tahfidz */}
        <div className="tpq-stage-group" style={{ marginBottom: 0 }}>
          <div className="tpq-stage-title">Tahfidzul Qur'an (Hafalan Surat & Juz)</div>
          <div className="tpq-stages-row">
            {KURIKULUM.filter((k) => k.group === 'tahfidz').slice(0, 6).map((k, idx) => {
              const fullIdx = 19 + idx;
              const isDone = fullIdx < currentLevelIndex;
              const isCurrent = fullIdx === currentLevelIndex;
              let stageClass = 'future';
              if (isDone) stageClass = 'done';
              else if (isCurrent) stageClass = 'current';

              return (
                <div key={k.id} className={`tpq-stage-pill ${stageClass}`}>
                  <span>{k.icon}</span>
                  <span>{k.label}</span>
                  {isDone && <span style={{ fontSize: '10px' }}>✓</span>}
                  {isCurrent && <span style={{ fontSize: '10px' }}>📍 Aktif</span>}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Riwayat Evaluasi Berkala & Catatan Guru ── */}
      <div className="tpq-card">
        <div className="tpq-card-head">
          <div>
            <div className="tpq-card-title">Riwayat Evaluasi & Catatan Perkembangan</div>
            <div className="tpq-card-sub">
              Catatan ujian berkala, penilaian makharijul huruf, dan kenaikan jilid
            </div>
          </div>
        </div>

        {santriEvaluations.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '30px', color: 'var(--tpq-text-3)' }}>
            Belum ada catatan evaluasi untuk santri ini. Klik <strong>+ Catat Evaluasi & Kenaikan</strong> untuk menambahkan.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {santriEvaluations.map((ev) => (
              <div
                key={ev.id}
                style={{
                  background: 'var(--tpq-bg-card)',
                  borderRadius: '12px',
                  border: '1px solid rgba(12, 24, 16, 0.08)',
                  padding: '14px 16px',
                  boxShadow: 'var(--tpq-sh-sm)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: 700,
                        padding: '2px 8px',
                        borderRadius: '6px',
                        background: '#E8F5EE',
                        color: '#0F6130',
                      }}
                    >
                      {ev.tipe} · {ev.periode}
                    </span>
                    <span style={{ fontSize: '13px', fontWeight: 800, color: 'var(--tpq-forest)' }}>
                      {ev.level}
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '16px' }}>{'⭐'.repeat(ev.bintang || 2)}</span>
                    <button
                      type="button"
                      onClick={() => deleteEvaluasi(ev.id)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--tpq-down-text)',
                        cursor: 'pointer',
                        fontSize: '11px',
                        fontWeight: 600,
                      }}
                      title="Hapus Catatan"
                    >
                      Hapus
                    </button>
                  </div>
                </div>

                <div
                  style={{
                    background: 'var(--tpq-bg-hover)',
                    borderRadius: '8px',
                    padding: '10px 12px',
                    fontSize: '12px',
                    color: 'var(--tpq-text-2)',
                    lineHeight: 1.5,
                  }}
                >
                  {ev.catatan || 'Tidak ada catatan tertulis.'}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ── Modal Tambah Catatan Evaluasi ── */}
      {isModalOpen && (
        <div className="tpq-modal-backdrop" onClick={() => setIsModalOpen(false)}>
          <div className="tpq-modal" onClick={(e) => e.stopPropagation()}>
            <h3 className="tpq-modal-title">Catat Evaluasi / Kenaikan Level</h3>
            <p className="tpq-modal-sub">
              Tambahkan hasil ujian berkala untuk santri <strong>{currentSantri.nama}</strong>.
            </p>

            <form onSubmit={handleSaveEval}>
              <div className="tpq-form-row">
                <div className="tpq-form-group">
                  <label className="tpq-form-label">Periode Evaluasi</label>
                  <input
                    type="text"
                    required
                    value={evalForm.periode}
                    onChange={(e) => setEvalForm({ ...evalForm, periode: e.target.value })}
                    placeholder="Contoh: Juli 2026 / Semester 1"
                  />
                </div>
                <div className="tpq-form-group">
                  <label className="tpq-form-label">Jenis Evaluasi</label>
                  <select
                    value={evalForm.tipe}
                    onChange={(e) => setEvalForm({ ...evalForm, tipe: e.target.value })}
                  >
                    <option value="Bulanan">Evaluasi Bulanan</option>
                    <option value="Ujian Jilid">Ujian Kenaikan Jilid</option>
                    <option value="Ujian Tahfidz">Ujian Tahfidz</option>
                    <option value="Tashih">Tashih Bacaan</option>
                  </select>
                </div>
              </div>

              <div className="tpq-form-row">
                <div className="tpq-form-group">
                  <label className="tpq-form-label">Level / Jilid Baru</label>
                  <input
                    type="text"
                    required
                    value={evalForm.level}
                    onChange={(e) => setEvalForm({ ...evalForm, level: e.target.value })}
                    placeholder="Contoh: Iqro' 3"
                  />
                </div>
                <div className="tpq-form-group">
                  <label className="tpq-form-label">Predikat Bintang</label>
                  <select
                    value={evalForm.bintang}
                    onChange={(e) => setEvalForm({ ...evalForm, bintang: Number(e.target.value) })}
                  >
                    <option value="3">⭐⭐⭐ (Mumtaz / Istimewa)</option>
                    <option value="2">⭐⭐ (Jayyid Jiddan / Sangat Baik)</option>
                    <option value="1">⭐ (Jayyid / Perlu Bimbingan)</option>
                  </select>
                </div>
              </div>

              <div className="tpq-form-group" style={{ marginBottom: '14px' }}>
                <label className="tpq-form-label">Catatan Ustadz / Evaluator</label>
                <textarea
                  rows="3"
                  value={evalForm.catatan}
                  onChange={(e) => setEvalForm({ ...evalForm, catatan: e.target.value })}
                  placeholder="Catatan mengenai makhraj, tajwid, adab, atau rekomendasi latihan di rumah…"
                />
              </div>

              <div className="tpq-modal-actions">
                <button
                  type="button"
                  className="tpq-btn"
                  onClick={() => setIsModalOpen(false)}
                >
                  Batal
                </button>
                <button type="submit" className="tpq-btn tpq-btn-primary">
                  Simpan Evaluasi
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
