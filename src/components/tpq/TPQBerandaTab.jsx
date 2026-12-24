import React from 'react';
import { fmtRupiah, KELAS_PALETTE } from '../../data/tpqAppStore.js';

export default function TPQBerandaTab({ store, onNavigateTab }) {
  const { santri, kelas, evaluasi, raport, kas, pengampu, absensi } = store;

  // KPIs
  const totalSantri = santri.length;
  const santriAktif = santri.filter((s) => s.status === 'aktif').length;
  const totalPengampu = pengampu.length;

  // Kas TPQ totals
  const totalMasuk = kas
    .filter((k) => k.tipe === 'masuk')
    .reduce((acc, curr) => acc + (Number(curr.jumlah) || 0), 0);
  const totalKeluar = kas
    .filter((k) => k.tipe === 'keluar')
    .reduce((acc, curr) => acc + (Number(curr.jumlah) || 0), 0);
  const saldoKas = totalMasuk - totalKeluar;

  // Rata-rata nilai raport keseluruhan
  const raportList = Object.values(raport);
  const avgRaport =
    raportList.length > 0
      ? (
          raportList.reduce((acc, r) => acc + (r.rataRata || 0), 0) /
          raportList.length
        ).toFixed(1)
      : '84.5';

  // Tingkat kehadiran TPQ estimasi
  const allAbsensiRecords = Object.values(absensi);
  let totalHadir = 0;
  let totalEntry = 0;
  allAbsensiRecords.forEach((studentDates) => {
    Object.values(studentDates).forEach((status) => {
      totalEntry++;
      if (status === 'H') totalHadir++;
    });
  });
  const pctKehadiran =
    totalEntry > 0 ? Math.round((totalHadir / totalEntry) * 100) : 94;

  // Class distribution
  const classDist = kelas.map((k) => {
    const count = santri.filter((s) => s.kelas === k.id).length;
    return {
      ...k,
      count,
      pct: totalSantri > 0 ? Math.round((count / totalSantri) * 100) : 0,
    };
  });

  // Rating capaian
  const starCounts = {
    star3: santri.filter((s) => s.bintang === 3).length,
    star2: santri.filter((s) => s.bintang === 2).length,
    star1: santri.filter((s) => s.bintang === 1).length,
  };

  return (
    <div className="tpq-beranda-tab" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* ── Bismillah Banner ── */}
      <div className="tpq-bismillah">
        <span>بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</span>
        <span style={{ fontSize: '11px', opacity: 0.85, fontFamily: 'sans-serif' }}>
          · Pusat Kendali & Evaluasi Pembelajaran TPQ Al Mardhotillah
        </span>
      </div>

      {/* ── KPI Grid ── */}
      <div className="tpq-kpi-grid">
        <div className="tpq-kpi-card featured">
          <div className="tpq-kpi-tag">Santri Terdaftar</div>
          <div className="tpq-kpi-num">{santriAktif} <span style={{ fontSize: '14px', fontWeight: 'normal' }}>/ {totalSantri} santri</span></div>
          <div className="tpq-kpi-desc">Status aktif belajar semester ini</div>
        </div>

        <div className="tpq-kpi-card">
          <div className="tpq-kpi-tag" style={{ background: '#E8F5EE', color: '#0F6130' }}>
            Tingkat Kehadiran
          </div>
          <div className="tpq-kpi-num" style={{ color: '#0F6130' }}>
            {pctKehadiran}%
          </div>
          <div className="tpq-kpi-desc">Rata-rata absensi santri bulan ini</div>
        </div>

        <div className="tpq-kpi-card">
          <div className="tpq-kpi-tag" style={{ background: '#E8EEF8', color: '#1B3A7A' }}>
            Rata-rata Raport
          </div>
          <div className="tpq-kpi-num" style={{ color: '#1B3A7A' }}>
            {avgRaport} <span style={{ fontSize: '13px', fontWeight: 'normal' }}>/ 100</span>
          </div>
          <div className="tpq-kpi-desc">14 mata pelajaran standar TPQ</div>
        </div>

        <div className="tpq-kpi-card">
          <div className="tpq-kpi-tag" style={{ background: '#FDF4E3', color: '#7A4B0A' }}>
            Kas Operasional
          </div>
          <div className="tpq-kpi-num" style={{ color: '#7A4B0A', fontSize: '22px' }}>
            {fmtRupiah(saldoKas)}
          </div>
          <div className="tpq-kpi-desc">Saldo kas & infaq pendidikan TPQ</div>
        </div>
      </div>

      {/* ── Middle Grid: Distribusi Kelas & Capaian Bintang ── */}
      <div className="tpq-grid-2">
        {/* Distribusi Santri Per Kelas */}
        <div className="tpq-card">
          <div className="tpq-card-head">
            <div>
              <div className="tpq-card-title">Distribusi Santri Per Kelas</div>
              <div className="tpq-card-sub">Kapasitas dan pembagian kelompok belajar</div>
            </div>
            <button
              className="tpq-btn tpq-btn-sm"
              onClick={() => onNavigateTab('kelas')}
            >
              Kelola Kelas →
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '10px' }}>
            {classDist.map((cls) => {
              const pal = KELAS_PALETTE[cls.id] || { bg: '#E8F5EE', border: '#1A7A50' };
              return (
                <div key={cls.id} style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
                    <span style={{ fontWeight: 600 }}>{cls.nama}</span>
                    <span style={{ color: 'var(--tpq-text-3)', fontWeight: 600 }}>
                      {cls.count} Santri ({cls.pct}%)
                    </span>
                  </div>
                  <div style={{ width: '100%', height: '8px', background: 'var(--tpq-bg-inset)', borderRadius: '99px', overflow: 'hidden' }}>
                    <div
                      style={{
                        width: `${cls.pct}%`,
                        height: '100%',
                        background: pal.border,
                        borderRadius: '99px',
                        transition: 'width 0.5s ease',
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Rating Capaian & Motivasi Santri */}
        <div className="tpq-card">
          <div className="tpq-card-head">
            <div>
              <div className="tpq-card-title">Capaian Prestasi & Motivasi</div>
              <div className="tpq-card-sub">Distribusi bintang perkembangan santri</div>
            </div>
            <button
              className="tpq-btn tpq-btn-sm"
              onClick={() => onNavigateTab('progres')}
            >
              Lihat Progres →
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '8px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 14px',
                background: 'linear-gradient(135deg, #FFF9E6, #FFF4D0)',
                borderRadius: '12px',
                border: '1px solid rgba(201, 165, 90, 0.4)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '20px' }}>⭐⭐⭐</span>
                <div>
                  <div style={{ fontSize: '12.5px', fontWeight: 700, color: '#7A4B0A' }}>
                    Mumtaz (Istimewa)
                  </div>
                  <div style={{ fontSize: '11px', color: '#996315' }}>
                    Tajwid & hafalan melampaui target
                  </div>
                </div>
              </div>
              <div style={{ fontFamily: 'serif', fontSize: '18px', fontWeight: 700, color: '#7A4B0A' }}>
                {starCounts.star3} Santri
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 14px',
                background: '#E8F5EE',
                borderRadius: '12px',
                border: '1px solid rgba(26, 122, 80, 0.2)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '20px' }}>⭐⭐</span>
                <div>
                  <div style={{ fontSize: '12.5px', fontWeight: 700, color: '#0F6130' }}>
                    Jayyid Jiddan (Sangat Baik)
                  </div>
                  <div style={{ fontSize: '11px', color: '#1B7A42' }}>
                    Sesuai target kurikulum berjalan
                  </div>
                </div>
              </div>
              <div style={{ fontFamily: 'serif', fontSize: '18px', fontWeight: 700, color: '#0F6130' }}>
                {starCounts.star2} Santri
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 14px',
                background: '#FDF4E3',
                borderRadius: '12px',
                border: '1px solid rgba(122, 75, 10, 0.15)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '20px' }}>⭐</span>
                <div>
                  <div style={{ fontSize: '12.5px', fontWeight: 700, color: '#7A4B0A' }}>
                    Jayyid (Perlu Penguatan)
                  </div>
                  <div style={{ fontSize: '11px', color: '#8A5814' }}>
                    Perlu bimbingan makharijul huruf
                  </div>
                </div>
              </div>
              <div style={{ fontFamily: 'serif', fontSize: '18px', fontWeight: 700, color: '#7A4B0A' }}>
                {starCounts.star1} Santri
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom Section: Pintasan Cepat Operasional ── */}
      <div className="tpq-card" style={{ background: 'var(--tpq-bg-hover)' }}>
        <div className="tpq-card-head">
          <div>
            <div className="tpq-card-title">Aksi & Alur Kerja Cepat TPQ</div>
            <div className="tpq-card-sub">Navigasi langsung ke modul utama operasional harian</div>
          </div>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '10px',
            marginTop: '8px',
          }}
        >
          <button
            className="tpq-btn"
            style={{ padding: '12px', justifyContent: 'flex-start' }}
            onClick={() => onNavigateTab('absensi')}
          >
            <span style={{ fontSize: '18px' }}>📅</span>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontWeight: 700 }}>Isi Absensi Hari Ini</div>
              <div style={{ fontSize: '10.5px', color: 'var(--tpq-text-3)' }}>1-klik matrix kelas</div>
            </div>
          </button>

          <button
            className="tpq-btn"
            style={{ padding: '12px', justifyContent: 'flex-start' }}
            onClick={() => onNavigateTab('progres')}
          >
            <span style={{ fontSize: '18px' }}>📈</span>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontWeight: 700 }}>Catat Progres Santri</div>
              <div style={{ fontSize: '10.5px', color: 'var(--tpq-text-3)' }}>Iqro & Hafalan</div>
            </div>
          </button>

          <button
            className="tpq-btn"
            style={{ padding: '12px', justifyContent: 'flex-start' }}
            onClick={() => onNavigateTab('raport')}
          >
            <span style={{ fontSize: '18px' }}>📜</span>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontWeight: 700 }}>Raport & Cetak A4</div>
              <div style={{ fontSize: '10.5px', color: 'var(--tpq-text-3)' }}>14 Mapel Lengkap</div>
            </div>
          </button>

          <button
            className="tpq-btn"
            style={{ padding: '12px', justifyContent: 'flex-start' }}
            onClick={() => onNavigateTab('kas')}
          >
            <span style={{ fontSize: '18px' }}>💰</span>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontWeight: 700 }}>Buku Kas & SPP</div>
              <div style={{ fontSize: '10.5px', color: 'var(--tpq-text-3)' }}>Catat Transaksi</div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
