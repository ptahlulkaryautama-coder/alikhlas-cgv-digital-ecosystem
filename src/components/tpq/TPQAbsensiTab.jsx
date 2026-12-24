import React, { useState, useMemo } from 'react';
import { KELAS_PALETTE } from '../../data/tpqAppStore.js';

const BULAN_NAMES = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

const NAMA_HARI = ['Mg', 'Sn', 'Sl', 'Rb', 'Km', 'Jm', 'Sb'];

export default function TPQAbsensiTab({ store }) {
  const { santri, kelas, absensi, toggleAbsensi, setAbsensiRecord } = store;

  const [selectedKelas, setSelectedKelas] = useState(kelas[0]?.id || 'madinah');
  const [selectedBulan, setSelectedBulan] = useState(9); // 0-indexed: 9 = Oktober
  const [selectedTahun, setSelectedTahun] = useState(2026);

  // Filter santri by class
  const classSantri = useMemo(() => {
    return santri.filter((s) => (selectedKelas ? s.kelas === selectedKelas : true) && s.status === 'aktif');
  }, [santri, selectedKelas]);

  // Compute days in selected month
  const daysInMonth = useMemo(() => {
    const totalDays = new Date(selectedTahun, selectedBulan + 1, 0).getDate();
    const days = [];
    for (let d = 1; d <= totalDays; d++) {
      const dateObj = new Date(selectedTahun, selectedBulan, d);
      const dayOfWeek = dateObj.getDay(); // 0 = Sunday, 1 = Monday, etc.
      // Format YYYY-MM-DD
      const mm = String(selectedBulan + 1).padStart(2, '0');
      const dd = String(d).padStart(2, '0');
      const dateStr = `${selectedTahun}-${mm}-${dd}`;
      days.push({
        dayNumber: d,
        dayName: NAMA_HARI[dayOfWeek],
        isWeekend: dayOfWeek === 0 || dayOfWeek === 5, // Sunday or Friday
        dateStr,
      });
    }
    return days;
  }, [selectedBulan, selectedTahun]);

  // Today's date string
  const todayStr = useMemo(() => {
    const now = new Date();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    return `${now.getFullYear()}-${mm}-${dd}`;
  }, []);

  // Quick mark all present for today
  const handleMarkAllPresentToday = () => {
    classSantri.forEach((s) => {
      setAbsensiRecord(s.id, todayStr, 'H');
    });
  };

  return (
    <div className="tpq-absensi-tab" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* ── Header ── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h2 style={{ fontFamily: 'serif', fontSize: '20px', margin: 0, color: 'var(--tpq-forest)' }}>
            Presensi & Absensi Santri
          </h2>
          <p style={{ margin: '2px 0 0', fontSize: '12px', color: 'var(--tpq-text-3)' }}>
            Matriks absensi harian kelas. Klik sel untuk beralih status (Hadir, Sakit, Izin, Alpa).
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            type="button"
            className="tpq-btn tpq-btn-primary"
            onClick={handleMarkAllPresentToday}
            title="Tandai semua santri hadir untuk tanggal hari ini"
          >
            ✓ Tandai Semua Hadir Hari Ini
          </button>
        </div>
      </div>

      {/* ── Filters Bar ── */}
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

        <span className="tpq-filter-label" style={{ marginLeft: '12px' }}>Bulan:</span>
        <select
          className="tpq-select-input"
          value={selectedBulan}
          onChange={(e) => setSelectedBulan(Number(e.target.value))}
        >
          {BULAN_NAMES.map((name, idx) => (
            <option key={name} value={idx}>
              {name}
            </option>
          ))}
        </select>

        <span className="tpq-filter-label" style={{ marginLeft: '12px' }}>Tahun:</span>
        <select
          className="tpq-select-input"
          value={selectedTahun}
          onChange={(e) => setSelectedTahun(Number(e.target.value))}
        >
          <option value={2026}>2026</option>
          <option value={2025}>2025</option>
        </select>

        {/* Legend */}
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '11px', flexWrap: 'wrap' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ width: '14px', height: '14px', background: '#E8F5EE', color: '#0F6130', borderRadius: '3px', textAlign: 'center', fontWeight: 800, fontSize: '10px' }}>H</span> Hadir
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ width: '14px', height: '14px', background: '#E8EEF8', color: '#1B3A7A', borderRadius: '3px', textAlign: 'center', fontWeight: 800, fontSize: '10px' }}>S</span> Sakit
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ width: '14px', height: '14px', background: '#FDF4E3', color: '#7A4B0A', borderRadius: '3px', textAlign: 'center', fontWeight: 800, fontSize: '10px' }}>I</span> Izin
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ width: '14px', height: '14px', background: '#FDECEA', color: '#9B2113', borderRadius: '3px', textAlign: 'center', fontWeight: 800, fontSize: '10px' }}>A</span> Alpa
          </span>
        </div>
      </div>

      {/* ── Absensi Matrix Table ── */}
      <div className="tpq-table-wrap" style={{ overflowX: 'auto', maxHeight: '680px' }}>
        <table className="tpq-absensi-table">
          <thead>
            <tr>
              <th className="th-sticky-left" style={{ width: '180px' }}>
                Santri ({classSantri.length})
              </th>
              {daysInMonth.map((d) => (
                <th
                  key={d.dateStr}
                  style={{
                    minWidth: '28px',
                    padding: '4px 2px',
                    background: d.dateStr === todayStr ? 'var(--tpq-emerald)' : undefined,
                    opacity: d.isWeekend ? 0.75 : 1,
                  }}
                  title={`${d.dayName}, ${d.dayNumber} ${BULAN_NAMES[selectedBulan]} ${selectedTahun}`}
                >
                  <div style={{ fontSize: '9px', fontWeight: 600 }}>{d.dayName}</div>
                  <div style={{ fontSize: '11px', fontWeight: 800 }}>{d.dayNumber}</div>
                </th>
              ))}
              <th style={{ background: '#092319', minWidth: '32px' }} title="Total Hadir">H</th>
              <th style={{ background: '#092319', minWidth: '32px' }} title="Total Sakit">S</th>
              <th style={{ background: '#092319', minWidth: '32px' }} title="Total Izin">I</th>
              <th style={{ background: '#092319', minWidth: '32px' }} title="Total Alpa">A</th>
              <th style={{ background: '#092319', minWidth: '46px' }} title="Persentase Kehadiran">%</th>
            </tr>
          </thead>
          <tbody>
            {classSantri.length === 0 ? (
              <tr>
                <td
                  colSpan={daysInMonth.length + 6}
                  style={{ textAlign: 'center', padding: '36px', color: 'var(--tpq-text-3)' }}
                >
                  Tidak ada santri aktif di kelas ini.
                </td>
              </tr>
            ) : (
              classSantri.map((s, idx) => {
                const sAbsensi = absensi[s.id] || {};

                // Count stats for this month
                let hCount = 0;
                let sCount = 0;
                let iCount = 0;
                let aCount = 0;

                daysInMonth.forEach((d) => {
                  const val = sAbsensi[d.dateStr];
                  if (val === 'H') hCount++;
                  else if (val === 'S') sCount++;
                  else if (val === 'I') iCount++;
                  else if (val === 'A') aCount++;
                });

                const totalRecorded = hCount + sCount + iCount + aCount;
                const pct = totalRecorded > 0 ? Math.round((hCount / totalRecorded) * 100) : 100;

                return (
                  <tr key={s.id}>
                    <td className="td-sticky-left">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontSize: '11px', color: 'var(--tpq-text-3)', width: '16px' }}>
                          {idx + 1}.
                        </span>
                        <div>
                          <div style={{ fontWeight: 700, fontSize: '12px' }}>{s.nama}</div>
                          <div style={{ fontSize: '10px', color: 'var(--tpq-text-3)' }}>
                            {s.level}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Date cells */}
                    {daysInMonth.map((d) => {
                      const val = sAbsensi[d.dateStr] || '';
                      let cellClass = 'tpq-abs-empty';
                      if (val === 'H') cellClass = 'tpq-abs-H';
                      else if (val === 'S') cellClass = 'tpq-abs-S';
                      else if (val === 'I') cellClass = 'tpq-abs-I';
                      else if (val === 'A') cellClass = 'tpq-abs-A';

                      return (
                        <td
                          key={d.dateStr}
                          className={`tpq-absensi-cell ${cellClass}`}
                          onClick={() => toggleAbsensi(s.id, d.dateStr)}
                          title={`${s.nama} (${d.dayName}, ${d.dayNumber} ${BULAN_NAMES[selectedBulan]}): ${val || 'Kosong'} (Klik toggle)`}
                        >
                          {val || '·'}
                        </td>
                      );
                    })}

                    {/* Summary columns */}
                    <td style={{ textAlign: 'center', fontWeight: 700, color: '#0F6130', background: '#F4FBF7' }}>
                      {hCount}
                    </td>
                    <td style={{ textAlign: 'center', fontWeight: 700, color: '#1B3A7A', background: '#F4F7FB' }}>
                      {sCount}
                    </td>
                    <td style={{ textAlign: 'center', fontWeight: 700, color: '#7A4B0A', background: '#FCF8EE' }}>
                      {iCount}
                    </td>
                    <td style={{ textAlign: 'center', fontWeight: 700, color: '#9B2113', background: '#FDF2F0' }}>
                      {aCount}
                    </td>
                    <td style={{ textAlign: 'center', fontWeight: 800, color: pct >= 80 ? '#0F6130' : '#9B2113', background: 'var(--tpq-bg-hover)' }}>
                      {pct}%
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
