import React, { useState, useMemo } from 'react';
import { MAPEL, predikatNilai, predikatColor, KELAS_PALETTE } from '../../data/tpqAppStore.js';

export default function TPQRaportTab({ store }) {
  const { santri, kelas, raport, saveRaport, pengampu } = store;

  const [selectedKelas, setSelectedKelas] = useState(kelas[0]?.id || 'madinah');
  const [selectedSemester, setSelectedSemester] = useState('Semester 1 - 2026/2027');

  // Modal states
  const [editRaportSantri, setEditRaportSantri] = useState(null);
  const [printRaportSantri, setPrintRaportSantri] = useState(null);
  const [isBatchPrint, setIsBatchPrint] = useState(false);

  // Form state for editing grades
  const [nilaiForm, setNilaiForm] = useState({});
  const [catatanForm, setCatatanForm] = useState('');
  const [sakitForm, setSakitForm] = useState(0);
  const [izinForm, setIzinForm] = useState(0);
  const [alpaForm, setAlpaForm] = useState(0);

  // Filter santri in this class
  const classSantri = useMemo(() => {
    return santri.filter((s) => s.kelas === selectedKelas && s.status === 'aktif');
  }, [santri, selectedKelas]);

  // Compute ranking and averages for this class
  const santriRaportList = useMemo(() => {
    const list = classSantri.map((s) => {
      const rKey = `${s.id}_${selectedSemester}`;
      const rData = raport[rKey] || {
        santriId: s.id,
        semester: selectedSemester,
        nilai: {},
        rataRata: 0,
        totalNilai: 0,
        kehadiran: { sakit: 0, izin: 0, alpa: 0 },
        catatan: '',
      };

      // Calculate current total and average if nilai exists
      const nilaiEntries = Object.entries(rData.nilai || {}).filter(([_, v]) => v !== undefined && v !== '');
      let total = 0;
      nilaiEntries.forEach(([_, val]) => {
        total += Number(val) || 0;
      });
      const avg = nilaiEntries.length > 0 ? Number((total / nilaiEntries.length).toFixed(1)) : 0;

      return {
        santri: s,
        raportData: rData,
        totalNilai: total,
        rataRata: avg,
        hasData: nilaiEntries.length > 0,
      };
    });

    // Sort descending by rata-rata to determine class ranking
    list.sort((a, b) => b.rataRata - a.rataRata);

    return list.map((item, idx) => ({
      ...item,
      ranking: item.hasData ? idx + 1 : '-',
    }));
  }, [classSantri, selectedSemester, raport]);

  // Class average
  const classAverage = useMemo(() => {
    const graded = santriRaportList.filter((item) => item.hasData);
    if (graded.length === 0) return 0;
    const sum = graded.reduce((acc, curr) => acc + curr.rataRata, 0);
    return Number((sum / graded.length).toFixed(1));
  }, [santriRaportList]);

  // Open Edit Modal
  const handleOpenEdit = (item) => {
    const s = item.santri;
    const r = item.raportData;
    setEditRaportSantri(s);

    // Populate initial form
    const initialNilai = {};
    MAPEL.forEach((m) => {
      initialNilai[m.id] = r.nilai?.[m.id] !== undefined ? r.nilai[m.id] : 85;
    });
    setNilaiForm(initialNilai);
    setCatatanForm(r.catatan || 'Santri menunjukkan kedisiplinan dan akhlak yang mulia. Pertahankan semangat belajar Al-Qur\'an.');
    setSakitForm(r.kehadiran?.sakit || 0);
    setIzinForm(r.kehadiran?.izin || 1);
    setAlpaForm(r.kehadiran?.alpa || 0);
  };

  // Save Grades
  const handleSaveGrades = (e) => {
    e.preventDefault();
    if (!editRaportSantri) return;

    let total = 0;
    let count = 0;
    const cleanedNilai = {};

    MAPEL.forEach((m) => {
      const val = Number(nilaiForm[m.id]) || 0;
      cleanedNilai[m.id] = val;
      total += val;
      count++;
    });

    const rataRata = count > 0 ? Number((total / count).toFixed(1)) : 0;

    saveRaport(editRaportSantri.id, selectedSemester, {
      santriId: editRaportSantri.id,
      semester: selectedSemester,
      nilai: cleanedNilai,
      rataRata,
      totalNilai: total,
      kehadiran: {
        sakit: Number(sakitForm) || 0,
        izin: Number(izinForm) || 0,
        alpa: Number(alpaForm) || 0,
      },
      catatan: catatanForm,
    });

    setEditRaportSantri(null);
  };

  // Open Print Preview Modal
  const handleOpenPrint = (item) => {
    setPrintRaportSantri(item);
    setIsBatchPrint(false);
  };

  const handleOpenBatchPrint = () => {
    setIsBatchPrint(true);
  };

  const currentClassInfo = kelas.find((k) => k.id === selectedKelas);
  const classPengampu = pengampu.find((p) => p.kelasId === selectedKelas || p.id === currentClassInfo?.ustadzId);

  return (
    <div className="tpq-raport-tab" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* ── Top Bar ── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h2 style={{ fontFamily: 'serif', fontSize: '20px', margin: 0, color: 'var(--tpq-forest)' }}>
            Raport & Hasil Belajar Santri
          </h2>
          <p style={{ margin: '2px 0 0', fontSize: '12px', color: 'var(--tpq-text-3)' }}>
            Penilaian 14 mata pelajaran resmi, peringkat otomatis, dan cetak lembar raport A4 standar.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            type="button"
            className="tpq-btn"
            onClick={handleOpenBatchPrint}
            title="Pratinjau Cetak Semua Raport Kelas Ini"
          >
            🖨️ Cetak Semua Raport Kelas
          </button>
        </div>
      </div>

      {/* ── Filter Bar ── */}
      <div className="tpq-filter-bar">
        <span className="tpq-filter-label">Kelompok Kelas:</span>
        <select
          className="tpq-select-input"
          value={selectedKelas}
          onChange={(e) => setSelectedKelas(e.target.value)}
        >
          {kelas.map((k) => (
            <option key={k.id} value={k.id}>
              {k.nama} ({k.sesi})
            </option>
          ))}
        </select>

        <span className="tpq-filter-label" style={{ marginLeft: '12px' }}>Semester / Tahun:</span>
        <select
          className="tpq-select-input"
          value={selectedSemester}
          onChange={(e) => setSelectedSemester(e.target.value)}
        >
          <option value="Semester 1 - 2026/2027">Semester 1 (Ganjil) - 2026/2027</option>
          <option value="Semester 2 - 2025/2026">Semester 2 (Genap) - 2025/2026</option>
        </select>

        {/* Class Average Badge */}
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ fontSize: '12px', color: 'var(--tpq-text-3)' }}>
            Rata-rata Kelas: <strong style={{ color: 'var(--tpq-forest)', fontSize: '14px' }}>{classAverage || '-'}</strong>
          </div>
          <span
            style={{
              fontSize: '11px',
              fontWeight: 700,
              padding: '3px 9px',
              borderRadius: '6px',
              background: '#E8F5EE',
              color: '#0F6130',
            }}
          >
            {santriRaportList.filter((s) => s.hasData).length} / {classSantri.length} Santri Dinilai
          </span>
        </div>
      </div>

      {/* ── Santri List Cards ── */}
      <div className="tpq-rpt-card">
        <div className="tpq-rpt-card-header">
          <div>
            <div style={{ fontWeight: 700, fontSize: '13px', color: 'var(--tpq-forest)' }}>
              Daftar Penilaian {currentClassInfo?.nama || selectedKelas}
            </div>
            <div style={{ fontSize: '11px', color: 'var(--tpq-text-3)' }}>
              Pengampu: {classPengampu?.nama || 'Ustadz Pengampu'} · {selectedSemester}
            </div>
          </div>
        </div>

        {santriRaportList.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '36px', color: 'var(--tpq-text-3)' }}>
            Tidak ada santri aktif dalam kelas ini.
          </div>
        ) : (
          <div>
            {santriRaportList.map((item) => {
              const { santri: s, ranking, rataRata, totalNilai, hasData } = item;
              const pred = predikatNilai(rataRata);
              const predClr = predikatColor(pred);

              let rankBadgeClass = '';
              if (ranking === 1) rankBadgeClass = 'top-1';
              else if (ranking === 2) rankBadgeClass = 'top-2';
              else if (ranking === 3) rankBadgeClass = 'top-3';

              return (
                <div key={s.id} className="tpq-rpt-item">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: '200px' }}>
                    <span className={`tpq-rank-badge ${rankBadgeClass}`} style={{ minWidth: '42px' }}>
                      {ranking !== '-' ? `Ke-${ranking}` : '-'}
                    </span>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '13px' }}>{s.nama}</div>
                      <div style={{ fontSize: '11px', color: 'var(--tpq-text-3)' }}>
                        NIS: {s.nis} · {s.level}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    {hasData ? (
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '13px', fontWeight: 800, color: 'var(--tpq-forest)' }}>
                          {rataRata} <span style={{ fontSize: '10.5px', color: 'var(--tpq-text-3)', fontWeight: 500 }}>(Total: {totalNilai})</span>
                        </div>
                        <div style={{ fontSize: '11px', fontWeight: 700, color: predClr.color }}>
                          Predikat {pred}
                        </div>
                      </div>
                    ) : (
                      <div style={{ fontSize: '11.5px', color: 'var(--tpq-text-4)', fontStyle: 'italic' }}>
                        Belum diinput
                      </div>
                    )}

                    <div style={{ display: 'inline-flex', gap: '6px' }}>
                      <button
                        type="button"
                        className="tpq-btn tpq-btn-sm"
                        onClick={() => handleOpenEdit(item)}
                      >
                        ✏️ {hasData ? 'Edit Nilai' : 'Input Nilai'}
                      </button>
                      <button
                        type="button"
                        className="tpq-btn tpq-btn-sm tpq-btn-primary"
                        onClick={() => handleOpenPrint(item)}
                        disabled={!hasData}
                        style={{ opacity: hasData ? 1 : 0.5 }}
                      >
                        🖨️ Cetak Raport
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ── MODAL: Edit / Input Nilai Raport 14 Mapel ── */}
      {editRaportSantri && (
        <div className="tpq-modal-backdrop" onClick={() => setEditRaportSantri(null)}>
          <div className="tpq-modal tpq-modal-wide" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '14px' }}>
              <div>
                <h3 className="tpq-modal-title">Input Nilai Raport Santri</h3>
                <p className="tpq-modal-sub" style={{ margin: 0 }}>
                  Santri: <strong>{editRaportSantri.nama}</strong> (NIS: {editRaportSantri.nis}) · {selectedSemester}
                </p>
              </div>
              <button
                type="button"
                className="tpq-btn tpq-btn-sm"
                onClick={() => setEditRaportSantri(null)}
              >
                ✕ Tutup
              </button>
            </div>

            <form onSubmit={handleSaveGrades}>
              {/* 14 Mapel Grid */}
              <div style={{ maxHeight: '360px', overflowY: 'auto', paddingRight: '6px', marginBottom: '16px' }}>
                <table className="tpq-table">
                  <thead>
                    <tr>
                      <th style={{ width: '36px', textAlign: 'center' }}>No</th>
                      <th>Mata Pelajaran (14 Standar TPQ)</th>
                      <th style={{ width: '100px', textAlign: 'center' }}>Nilai (0-100)</th>
                      <th style={{ width: '80px', textAlign: 'center' }}>Predikat</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MAPEL.map((m, idx) => {
                      const val = Number(nilaiForm[m.id]) || 0;
                      const pred = predikatNilai(val);
                      const predClr = predikatColor(pred);
                      return (
                        <tr key={m.id}>
                          <td style={{ textAlign: 'center', color: 'var(--tpq-text-3)' }}>{idx + 1}</td>
                          <td style={{ fontWeight: 600 }}>{m.label}</td>
                          <td style={{ textAlign: 'center' }}>
                            <input
                              type="number"
                              min="0"
                              max="100"
                              style={{ width: '70px', padding: '5px 8px', textAlign: 'center', fontWeight: 700, borderRadius: '6px', border: '1px solid rgba(12,24,16,0.15)' }}
                              value={nilaiForm[m.id] !== undefined ? nilaiForm[m.id] : ''}
                              onChange={(e) =>
                                setNilaiForm({ ...nilaiForm, [m.id]: e.target.value })
                              }
                            />
                          </td>
                          <td style={{ textAlign: 'center' }}>
                            <span
                              style={{
                                display: 'inline-block',
                                width: '28px',
                                height: '22px',
                                lineHeight: '22px',
                                borderRadius: '4px',
                                background: predClr.bg,
                                color: predClr.color,
                                fontWeight: 800,
                                fontSize: '11px',
                              }}
                            >
                              {pred}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Kehadiran & Catatan */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '14px', marginBottom: '14px' }}>
                <div style={{ background: 'var(--tpq-bg-hover)', padding: '12px', borderRadius: '10px' }}>
                  <div style={{ fontSize: '11px', fontWeight: 700, marginBottom: '8px' }}>Rekap Ketidakhadiran:</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '11.5px' }}>Sakit:</span>
                      <input
                        type="number"
                        min="0"
                        style={{ width: '50px', padding: '3px 6px', textAlign: 'center', borderRadius: '4px', border: '1px solid #ccc' }}
                        value={sakitForm}
                        onChange={(e) => setSakitForm(e.target.value)}
                      />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '11.5px' }}>Izin:</span>
                      <input
                        type="number"
                        min="0"
                        style={{ width: '50px', padding: '3px 6px', textAlign: 'center', borderRadius: '4px', border: '1px solid #ccc' }}
                        value={izinForm}
                        onChange={(e) => setIzinForm(e.target.value)}
                      />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '11.5px' }}>Alpa:</span>
                      <input
                        type="number"
                        min="0"
                        style={{ width: '50px', padding: '3px 6px', textAlign: 'center', borderRadius: '4px', border: '1px solid #ccc' }}
                        value={alpaForm}
                        onChange={(e) => setAlpaForm(e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <div className="tpq-form-group">
                  <label className="tpq-form-label">Catatan Guru / Pembimbing</label>
                  <textarea
                    rows="3"
                    value={catatanForm}
                    onChange={(e) => setCatatanForm(e.target.value)}
                    placeholder="Saran dan motivasi santri…"
                  />
                </div>
              </div>

              <div className="tpq-modal-actions">
                <button
                  type="button"
                  className="tpq-btn"
                  onClick={() => setEditRaportSantri(null)}
                >
                  Batal
                </button>
                <button type="submit" className="tpq-btn tpq-btn-primary">
                  Simpan Raport
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── MODAL: Pratinjau Cetak Raport A4 Resmi ── */}
      {(printRaportSantri || isBatchPrint) && (
        <div className="tpq-modal-backdrop" onClick={() => { setPrintRaportSantri(null); setIsBatchPrint(false); }}>
          <div
            className="tpq-modal tpq-modal-wide"
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: '820px' }}
          >
            {/* Top Toolbar */}
            <div className="no-print" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div>
                <h3 className="tpq-modal-title" style={{ margin: 0 }}>
                  {isBatchPrint ? 'Pratinjau Cetak Seluruh Kelas' : 'Lembar Raport Santri Siap Cetak'}
                </h3>
                <div style={{ fontSize: '11.5px', color: 'var(--tpq-text-3)' }}>
                  Format resmi A4 portrait TPQ Al Mardhotillah Cipta Greenville
                </div>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  type="button"
                  className="tpq-btn tpq-btn-primary"
                  onClick={() => window.print()}
                >
                  🖨️ Cetak Dokumen (A4)
                </button>
                <button
                  type="button"
                  className="tpq-btn"
                  onClick={() => { setPrintRaportSantri(null); setIsBatchPrint(false); }}
                >
                  ✕ Tutup
                </button>
              </div>
            </div>

            {/* Printable Document Sheet(s) */}
            <div id="print-area">
              {(isBatchPrint
                ? santriRaportList.filter((item) => item.hasData)
                : printRaportSantri
                ? [printRaportSantri]
                : []
              ).map((item, docIdx) => {
                const { santri: s, raportData: r, rataRata, totalNilai, ranking } = item;
                const nilaiObj = r.nilai || {};

                return (
                  <div
                    key={s.id}
                    className="rpt-print-wrap"
                    style={{
                      pageBreakAfter: docIdx < (isBatchPrint ? santriRaportList.length - 1 : 0) ? 'always' : 'auto',
                      marginBottom: '30px',
                      background: '#fff',
                      padding: '24px',
                      borderRadius: '12px',
                      border: '1px solid rgba(12,24,16,0.1)',
                      color: '#000',
                    }}
                  >
                    {/* Header Institusi */}
                    <div className="rpt-print-header" style={{ display: 'flex', alignItems: 'center', gap: '16px', borderBottom: '2px solid #0E3828', paddingBottom: '12px', marginBottom: '14px' }}>
                      <div style={{ fontSize: '38px', lineHeight: 1 }}>🕌</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: '17px', fontWeight: 800, color: '#0E3828', letterSpacing: '0.02em' }}>
                          TPQ AL MARDHOTILLAH
                        </div>
                        <div style={{ fontSize: '11px', fontWeight: 700, color: '#555', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                          DKM MASJID AL IKHLAS CIPTA GREENVILLE
                        </div>
                        <div style={{ fontSize: '11px', color: '#666', marginTop: '2px' }}>
                          Perumahan Cipta Greenville, Batam · Kontak Pengurus TPQ
                        </div>
                      </div>
                      <div style={{ textAlign: 'right', fontSize: '11px', color: '#444' }}>
                        <div style={{ fontWeight: 800, fontSize: '13px', color: '#0E3828' }}>LAPORAN HASIL BELAJAR</div>
                        <div>Tahun Ajaran 2026/2027</div>
                      </div>
                    </div>

                    {/* Identitas Santri */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', fontSize: '11.5px', marginBottom: '14px' }}>
                      <div>
                        <div>Nama Santri : <strong>{s.nama}</strong></div>
                        <div style={{ marginTop: '3px' }}>Nomor Induk : <strong>{s.nis}</strong></div>
                        <div style={{ marginTop: '3px' }}>Nama Orang Tua/Wali : {s.namaWali || '-'}</div>
                      </div>
                      <div>
                        <div>Kelompok Kelas : <strong>{currentClassInfo?.nama || s.kelas}</strong></div>
                        <div style={{ marginTop: '3px' }}>Semester : <strong>{selectedSemester}</strong></div>
                        <div style={{ marginTop: '3px' }}>Peringkat Kelas : <strong>Ke-{ranking}</strong> dari {classSantri.length} Santri</div>
                      </div>
                    </div>

                    {/* Section A: Tabel Nilai 14 Mapel */}
                    <div style={{ fontSize: '12px', fontWeight: 800, color: '#0E3828', marginBottom: '6px' }}>
                      A. Capaian Mata Pelajaran
                    </div>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '11.5px', marginBottom: '10px' }}>
                      <thead>
                        <tr style={{ background: '#0E3828', color: '#fff' }}>
                          <th style={{ padding: '6px 8px', border: '1px solid #0E3828', width: '32px', textAlign: 'center' }}>No</th>
                          <th style={{ padding: '6px 8px', border: '1px solid #0E3828', textAlign: 'left' }}>Mata Pelajaran</th>
                          <th style={{ padding: '6px 8px', border: '1px solid #0E3828', width: '70px', textAlign: 'center' }}>Angka</th>
                          <th style={{ padding: '6px 8px', border: '1px solid #0E3828', width: '70px', textAlign: 'center' }}>Predikat</th>
                        </tr>
                      </thead>
                      <tbody>
                        {MAPEL.map((m, idx) => {
                          const val = Number(nilaiObj[m.id]) || 0;
                          const pred = predikatNilai(val);
                          return (
                            <tr key={m.id} style={{ background: idx % 2 === 1 ? '#F8F9F8' : '#fff' }}>
                              <td style={{ padding: '4px 8px', border: '1px solid #ccc', textAlign: 'center' }}>{idx + 1}</td>
                              <td style={{ padding: '4px 8px', border: '1px solid #ccc' }}>{m.label}</td>
                              <td style={{ padding: '4px 8px', border: '1px solid #ccc', textAlign: 'center', fontWeight: 700 }}>{val}</td>
                              <td style={{ padding: '4px 8px', border: '1px solid #ccc', textAlign: 'center', fontWeight: 800 }}>{pred}</td>
                            </tr>
                          );
                        })}
                        {/* Summary Row */}
                        <tr style={{ background: '#0E3828', color: '#fff', fontWeight: 700 }}>
                          <td colSpan="2" style={{ padding: '6px 8px', textAlign: 'right', border: '1px solid #0E3828' }}>
                            Jumlah Nilai & Rata-rata
                          </td>
                          <td style={{ padding: '6px 8px', textAlign: 'center', border: '1px solid #0E3828' }}>
                            {totalNilai}
                          </td>
                          <td style={{ padding: '6px 8px', textAlign: 'center', border: '1px solid #0E3828' }}>
                            {rataRata}
                          </td>
                        </tr>
                      </tbody>
                    </table>

                    {/* Section B & C: Kehadiran dan Catatan */}
                    <div style={{ display: 'grid', gridTemplateColumns: '180px 1fr', gap: '14px', fontSize: '11px', marginBottom: '16px' }}>
                      <div style={{ border: '1px solid #ccc', borderRadius: '6px', padding: '8px' }}>
                        <div style={{ fontWeight: 800, marginBottom: '4px', color: '#0E3828' }}>B. Ketidakhadiran</div>
                        <div>1. Sakit : {r.kehadiran?.sakit || 0} hari</div>
                        <div>2. Izin : {r.kehadiran?.izin || 0} hari</div>
                        <div>3. Alpa : {r.kehadiran?.alpa || 0} hari</div>
                      </div>

                      <div style={{ border: '1px solid #ccc', borderRadius: '6px', padding: '8px' }}>
                        <div style={{ fontWeight: 800, marginBottom: '4px', color: '#0E3828' }}>C. Catatan Ustadz / Pembimbing</div>
                        <div style={{ fontStyle: 'italic', lineHeight: 1.5 }}>
                          "{r.catatan || 'Santri rajin dan berakhlak mulia.'}"
                        </div>
                      </div>
                    </div>

                    {/* Signatures (3 Pihak) */}
                    <div style={{ textAlign: 'right', fontSize: '11px', marginBottom: '10px' }}>
                      Batam, {new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', textAlign: 'center', fontSize: '11px' }}>
                      <div>
                        <div>Orang Tua / Wali Santri,</div>
                        <div style={{ height: '54px' }}></div>
                        <div style={{ borderBottom: '1px solid #333', margin: '0 16px' }}></div>
                        <div style={{ marginTop: '4px', fontWeight: 700 }}>
                          ( {s.namaWali || '................................'} )
                        </div>
                      </div>

                      <div>
                        <div>Guru Kelas / Ustadz,</div>
                        <div style={{ height: '54px' }}></div>
                        <div style={{ borderBottom: '1px solid #333', margin: '0 16px' }}></div>
                        <div style={{ marginTop: '4px', fontWeight: 700 }}>
                          ( {classPengampu?.nama || 'Ustadz Pengampu'} )
                        </div>
                      </div>

                      <div>
                        <div>Kepala TPQ Al Mardhotillah,</div>
                        <div style={{ height: '54px' }}></div>
                        <div style={{ borderBottom: '1px solid #333', margin: '0 16px' }}></div>
                        <div style={{ marginTop: '4px', fontWeight: 700 }}>
                          ( Ust. Hendra Gunawan )
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
