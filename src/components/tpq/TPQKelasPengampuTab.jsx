import React, { useState } from 'react';
import { KELAS_PALETTE } from '../../data/tpqAppStore.js';

export default function TPQKelasPengampuTab({ store }) {
  const {
    kelas,
    pengampu,
    santri,
    absensiPengampu,
    toggleAbsensiPengampu,
    evalPengampu,
    saveEvalPengampu,
  } = store;

  const [activeSubTab, setActiveSubTab] = useState('kelas'); // 'kelas' | 'pengampu' | 'absensi' | 'evaluasi'

  // Modal Evaluasi Pengampu
  const [evaluatingPengampu, setEvaluatingPengampu] = useState(null);
  const [evalForm, setEvalForm] = useState({
    periode: 'Triwulan III 2026',
    d1: 4,
    d2: 5,
    d3: 4,
    d4: 4,
    catatan: '',
  });

  const handleOpenEval = (p) => {
    setEvaluatingPengampu(p);
    // Find existing eval if any
    const existing = evalPengampu.find((e) => e.pengampuId === p.id);
    if (existing) {
      setEvalForm({
        periode: existing.periode || 'Triwulan III 2026',
        d1: existing.d1 || 4,
        d2: existing.d2 || 5,
        d3: existing.d3 || 4,
        d4: existing.d4 || 4,
        catatan: existing.catatan || '',
      });
    } else {
      setEvalForm({
        periode: 'Triwulan III 2026',
        d1: 4,
        d2: 5,
        d3: 4,
        d4: 4,
        catatan: '',
      });
    }
  };

  const handleSaveEval = (e) => {
    e.preventDefault();
    if (!evaluatingPengampu) return;
    saveEvalPengampu(evaluatingPengampu.id, evalForm.periode, {
      ...evalForm,
      tanggal: new Date().toISOString().slice(0, 10),
    });
    setEvaluatingPengampu(null);
  };

  return (
    <div className="tpq-kelas-tab" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* ── Sub Navigation ── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h2 style={{ fontFamily: 'serif', fontSize: '20px', margin: 0, color: 'var(--tpq-forest)' }}>
            Kelompok Belajar & Ustadz Pengampu
          </h2>
          <p style={{ margin: '2px 0 0', fontSize: '12px', color: 'var(--tpq-text-3)' }}>
            Struktur kelas, profil tenaga pengajar, presensi bulanan, dan evaluasi kinerja triwulan.
          </p>
        </div>

        <div className="tpq-chips">
          <button
            type="button"
            className={`tpq-chip ${activeSubTab === 'kelas' ? 'active' : ''}`}
            onClick={() => setActiveSubTab('kelas')}
          >
            🏫 Kelompok Kelas ({kelas.length})
          </button>
          <button
            type="button"
            className={`tpq-chip ${activeSubTab === 'pengampu' ? 'active' : ''}`}
            onClick={() => setActiveSubTab('pengampu')}
          >
            👥 Ustadz & Ustadzah ({pengampu.length})
          </button>
          <button
            type="button"
            className={`tpq-chip ${activeSubTab === 'absensi' ? 'active' : ''}`}
            onClick={() => setActiveSubTab('absensi')}
          >
            📅 Presensi Pengampu
          </button>
          <button
            type="button"
            className={`tpq-chip ${activeSubTab === 'evaluasi' ? 'active' : ''}`}
            onClick={() => setActiveSubTab('evaluasi')}
          >
            ⭐ Evaluasi Triwulan
          </button>
        </div>
      </div>

      {/* ── SUB-TAB 1: KELOMPOK KELAS ── */}
      {activeSubTab === 'kelas' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
          {kelas.map((k) => {
            const count = santri.filter((s) => s.kelas === k.id && s.status === 'aktif').length;
            const guru = pengampu.find((p) => p.kelasId === k.id || p.id === k.ustadzId);
            const pal = KELAS_PALETTE[k.id] || { bg: '#E8F5EE', border: '#1A7A50' };

            return (
              <div
                key={k.id}
                className="tpq-card"
                style={{
                  borderTop: `4px solid ${pal.border}`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h3 style={{ margin: 0, fontSize: '16px', color: 'var(--tpq-forest)' }}>
                      {k.nama}
                    </h3>
                    <div style={{ fontSize: '11.5px', color: 'var(--tpq-text-3)', marginTop: '2px' }}>
                      Sesi: {k.sesi} ({k.hari})
                    </div>
                  </div>
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 700,
                      padding: '3px 8px',
                      borderRadius: '99px',
                      background: pal.bg,
                      color: pal.border,
                    }}
                  >
                    {count} Santri
                  </span>
                </div>

                <div style={{ background: 'var(--tpq-bg-hover)', borderRadius: '10px', padding: '10px 12px', fontSize: '12px' }}>
                  <div style={{ color: 'var(--tpq-text-3)', fontSize: '10.5px' }}>Guru Kelas / Pengampu:</div>
                  <div style={{ fontWeight: 700, color: 'var(--tpq-text-1)', marginTop: '2px' }}>
                    {guru?.nama || k.ustadz || 'Ustadz Pengampu'}
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--tpq-text-3)', marginTop: '1px' }}>
                    Kontak: {guru?.telepon || '-'}
                  </div>
                </div>

                <div style={{ fontSize: '11.5px', color: 'var(--tpq-text-2)', lineHeight: 1.5 }}>
                  {k.keterangan || 'Fokus tajwid dasar, makharijul huruf, dan pembiasaan adab Islami harian.'}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ── SUB-TAB 2: PENGAMPU / GURU DIRECTORY ── */}
      {activeSubTab === 'pengampu' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
          {pengampu.map((p) => {
            const kAmput = kelas.find((k) => k.id === p.kelasId);
            return (
              <div key={p.id} className="tpq-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div
                    style={{
                      width: '46px',
                      height: '46px',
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
                    {p.gender === 'P' ? '🧕' : '👳'}
                  </div>
                  <div>
                    <h3 style={{ margin: 0, fontSize: '14.5px', color: 'var(--tpq-text-1)' }}>
                      {p.nama}
                    </h3>
                    <div style={{ fontSize: '11px', color: 'var(--tpq-text-3)', marginTop: '2px' }}>
                      {p.peran} · TPQ Al Mardhotillah
                    </div>
                  </div>
                </div>

                <div style={{ background: 'var(--tpq-bg-hover)', padding: '10px 12px', borderRadius: '10px', fontSize: '11.5px' }}>
                  <div>
                    <span style={{ color: 'var(--tpq-text-3)' }}>Mengampu:</span>{' '}
                    <strong>{kAmput?.nama || 'Seluruh Kelas'}</strong>
                  </div>
                  <div style={{ marginTop: '3px' }}>
                    <span style={{ color: 'var(--tpq-text-3)' }}>WhatsApp:</span>{' '}
                    <strong>{p.telepon || '-'}</strong>
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 'auto' }}>
                  <button
                    type="button"
                    className="tpq-btn tpq-btn-sm"
                    onClick={() => handleOpenEval(p)}
                  >
                    ⭐ Nilai Kinerja Triwulan
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ── SUB-TAB 3: PRESENSI PENGAMPU BULANAN ── */}
      {activeSubTab === 'absensi' && (
        <div className="tpq-card">
          <div className="tpq-card-head">
            <div>
              <div className="tpq-card-title">Presensi Bulanan Ustadz & Ustadzah</div>
              <div className="tpq-card-sub">
                Rekap kehadiran tenaga pengajar untuk evaluasi dan pencairan bisyaroh operasional
              </div>
            </div>
          </div>

          <div className="tpq-table-wrap">
            <table className="tpq-table">
              <thead>
                <tr>
                  <th style={{ width: '40px', textAlign: 'center' }}>No</th>
                  <th>Nama Ustadz / Ustadzah</th>
                  <th>Kelas Pengampu</th>
                  <th style={{ textAlign: 'center' }}>Hadir (Sesi)</th>
                  <th style={{ textAlign: 'center' }}>Izin / Sakit</th>
                  <th style={{ textAlign: 'center' }}>Disiplin Waktu</th>
                  <th style={{ textAlign: 'right' }}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {pengampu.map((p, idx) => {
                  const pRec = absensiPengampu[p.id] || { hadir: 16, izin: 0, disiplin: '98%' };
                  const kAmput = kelas.find((k) => k.id === p.kelasId);

                  return (
                    <tr key={p.id}>
                      <td style={{ textAlign: 'center', color: 'var(--tpq-text-3)' }}>{idx + 1}</td>
                      <td>
                        <div style={{ fontWeight: 700 }}>{p.nama}</div>
                        <div style={{ fontSize: '10.5px', color: 'var(--tpq-text-3)' }}>{p.peran}</div>
                      </td>
                      <td>{kAmput?.nama || 'Koordinator / Umum'}</td>
                      <td style={{ textAlign: 'center', fontWeight: 700, color: '#0F6130' }}>
                        {pRec.hadir || 16} Hari
                      </td>
                      <td style={{ textAlign: 'center', fontWeight: 600, color: '#1B3A7A' }}>
                        {pRec.izin || 0} Hari
                      </td>
                      <td style={{ textAlign: 'center', fontWeight: 800, color: 'var(--tpq-forest)' }}>
                        {pRec.disiplin || '98%'}
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <button
                          type="button"
                          className="tpq-btn tpq-btn-sm"
                          onClick={() => toggleAbsensiPengampu(p.id, '2026-10-30')}
                        >
                          Catat Hadir Hari Ini
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── SUB-TAB 4: EVALUASI KINERJA TRIWULAN (KEPALA TPQ) ── */}
      {activeSubTab === 'evaluasi' && (
        <div className="tpq-card">
          <div className="tpq-card-head">
            <div>
              <div className="tpq-card-title">Evaluasi Kinerja Pengampu 4 Dimensi</div>
              <div className="tpq-card-sub">
                Penilaian resmi oleh Kepala TPQ Al Mardhotillah (Kedisiplinan, Penguasaan Materi, Kedekatan Santri, Komunikasi Wali)
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {pengampu.map((p) => {
              const ev = evalPengampu.find((e) => e.pengampuId === p.id);
              return (
                <div
                  key={p.id}
                  style={{
                    background: 'var(--tpq-bg-hover)',
                    borderRadius: '12px',
                    padding: '14px 16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '12px',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '13.5px' }}>{p.nama}</div>
                    <div style={{ fontSize: '11px', color: 'var(--tpq-text-3)' }}>
                      {p.peran} · Periode: {ev?.periode || 'Triwulan III 2026'}
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div style={{ display: 'flex', gap: '12px', fontSize: '11px' }}>
                      <span title="Kedisiplinan">⏰ D1: {'⭐'.repeat(ev?.d1 || 4)}</span>
                      <span title="Penguasaan Materi">📖 D2: {'⭐'.repeat(ev?.d2 || 5)}</span>
                      <span title="Kedekatan Santri">❤️ D3: {'⭐'.repeat(ev?.d3 || 4)}</span>
                      <span title="Komunikasi Wali">💬 D4: {'⭐'.repeat(ev?.d4 || 4)}</span>
                    </div>

                    <button
                      type="button"
                      className="tpq-btn tpq-btn-sm tpq-btn-primary"
                      onClick={() => handleOpenEval(p)}
                    >
                      ✏️ Edit Penilaian
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ── MODAL EVALUASI PENGAMPU 4 DIMENSI ── */}
      {evaluatingPengampu && (
        <div className="tpq-modal-backdrop" onClick={() => setEvaluatingPengampu(null)}>
          <div className="tpq-modal" onClick={(e) => e.stopPropagation()}>
            <h3 className="tpq-modal-title">Evaluasi Kinerja Pengampu</h3>
            <p className="tpq-modal-sub">
              Penilaian Kepala TPQ untuk <strong>{evaluatingPengampu.nama}</strong> ({evalForm.periode})
            </p>

            <form onSubmit={handleSaveEval}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '12px' }}>1. Kedisiplinan & Kehadiran</div>
                    <div style={{ fontSize: '10.5px', color: 'var(--tpq-text-3)' }}>Ketepatan waktu dan keaktifan sesi</div>
                  </div>
                  <select
                    className="tpq-select-input"
                    value={evalForm.d1}
                    onChange={(e) => setEvalForm({ ...evalForm, d1: Number(e.target.value) })}
                  >
                    <option value={5}>⭐⭐⭐⭐⭐ (Sempurna)</option>
                    <option value={4}>⭐⭐⭐⭐ (Sangat Baik)</option>
                    <option value={3}>⭐⭐⭐ (Cukup)</option>
                  </select>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '12px' }}>2. Penguasaan Materi & Tajwid</div>
                    <div style={{ fontSize: '10.5px', color: 'var(--tpq-text-3)' }}>Kualitas pengajaran makhraj & tartil</div>
                  </div>
                  <select
                    className="tpq-select-input"
                    value={evalForm.d2}
                    onChange={(e) => setEvalForm({ ...evalForm, d2: Number(e.target.value) })}
                  >
                    <option value={5}>⭐⭐⭐⭐⭐ (Sempurna)</option>
                    <option value={4}>⭐⭐⭐⭐ (Sangat Baik)</option>
                    <option value={3}>⭐⭐⭐ (Cukup)</option>
                  </select>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '12px' }}>3. Pendekatan & Kesabaran Santri</div>
                    <div style={{ fontSize: '10.5px', color: 'var(--tpq-text-3)' }}>Kemampuan memotivasi anak-anak</div>
                  </div>
                  <select
                    className="tpq-select-input"
                    value={evalForm.d3}
                    onChange={(e) => setEvalForm({ ...evalForm, d3: Number(e.target.value) })}
                  >
                    <option value={5}>⭐⭐⭐⭐⭐ (Sempurna)</option>
                    <option value={4}>⭐⭐⭐⭐ (Sangat Baik)</option>
                    <option value={3}>⭐⭐⭐ (Cukup)</option>
                  </select>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '12px' }}>4. Komunikasi dengan Wali Santri</div>
                    <div style={{ fontSize: '10.5px', color: 'var(--tpq-text-3)' }}>Penyampaian perkembangan bacaan</div>
                  </div>
                  <select
                    className="tpq-select-input"
                    value={evalForm.d4}
                    onChange={(e) => setEvalForm({ ...evalForm, d4: Number(e.target.value) })}
                  >
                    <option value={5}>⭐⭐⭐⭐⭐ (Sempurna)</option>
                    <option value={4}>⭐⭐⭐⭐ (Sangat Baik)</option>
                    <option value={3}>⭐⭐⭐ (Cukup)</option>
                  </select>
                </div>
              </div>

              <div className="tpq-form-group" style={{ marginBottom: '14px' }}>
                <label className="tpq-form-label">Catatan Rekomendasi Kepala TPQ</label>
                <textarea
                  rows="3"
                  value={evalForm.catatan}
                  onChange={(e) => setEvalForm({ ...evalForm, catatan: e.target.value })}
                  placeholder="Catatan apresiasi atau area peningkatan…"
                />
              </div>

              <div className="tpq-modal-actions">
                <button
                  type="button"
                  className="tpq-btn"
                  onClick={() => setEvaluatingPengampu(null)}
                >
                  Batal
                </button>
                <button type="submit" className="tpq-btn tpq-btn-primary">
                  Simpan Evaluasi Kinerja
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
