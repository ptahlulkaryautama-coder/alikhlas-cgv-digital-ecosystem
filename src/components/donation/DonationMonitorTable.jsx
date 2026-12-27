import React from 'react';

const verifiedInflowsNov2026 = [
  { id: 'NOV-26-QR', tanggal: 'Periode 1–4', nama: 'Jamaah (Anonim)', keterangan: 'Infaq via QRIS (Akumulasi 4 Periode)', kategori: 'QRIS', jumlah: 'Rp 298.315' },
  { id: 'NOV-26-J4', tanggal: '27 Nov 2026', nama: 'Jamaah Jumat', keterangan: 'Infaq Jumat Pekan 4', kategori: 'Kotak Infaq', jumlah: 'Rp 1.654.000' },
  { id: 'NOV-26-KU', tanggal: '22 Nov 2026', nama: 'Jamaah Ummahat', keterangan: 'Infaq Kajian Ummahat Sekitaran CGV', kategori: 'Kotak Infaq', jumlah: 'Rp 350.000' },
  { id: 'NOV-26-J3', tanggal: '20 Nov 2026', nama: 'Jamaah Jumat', keterangan: 'Infaq Jumat Pekan 3', kategori: 'Kotak Infaq', jumlah: 'Rp 1.590.000' },
  { id: 'NOV-26-J2', tanggal: '13 Nov 2026', nama: 'Jamaah Jumat', keterangan: 'Infaq Jumat Pekan 2', kategori: 'Kotak Infaq', jumlah: 'Rp 1.511.000' },
  { id: 'NOV-26-J1', tanggal: '06 Nov 2026', nama: 'Jamaah Jumat', keterangan: 'Infaq Jumat Pekan 1', kategori: 'Kotak Infaq', jumlah: 'Rp 1.631.000' },
];

function getBadgeClass(kat) {
  const k = kat.toLowerCase();
  if (k.includes('transfer')) return 'fin-pill-green';
  if (k.includes('qris')) return 'fin-pill-blue';
  return 'fin-pill-yellow';
}

export default function DonationMonitorTable() {
  return (
    <div className="fin-table-container" style={{ marginTop: '24px' }}>
      <div className="fin-table-header-block">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div className="fin-table-title">Monitoring Donasi Masuk (Read-only · Aman &amp; Anonim)</div>
            <div style={{ fontSize: '12px', color: '#6b7f74', marginTop: '4px' }}>Periode November 2026 (Terverifikasi Bendahara). Data pribadi donatur disamarkan demi privasi.</div>
          </div>
          <div className="fin-table-actions">
            <button className="fin-btn fin-btn-primary" disabled aria-disabled="true" title="Fungsi tulis tidak aktif">
              + Tambah Donasi
            </button>
            <button className="fin-btn" disabled aria-disabled="true">
              Export CSV
            </button>
            <button className="fin-btn" disabled aria-disabled="true">
              Sinkronisasi
            </button>
          </div>
        </div>
      </div>

      <div className="fin-table-wrapper">
        <table className="fin-table" aria-label="Tabel monitoring donasi masuk">
          <thead>
            <tr>
              <th>ID DONASI</th>
              <th>TANGGAL</th>
              <th>NAMA DONATUR (ANONIM)</th>
              <th>KETERANGAN</th>
              <th>METODE</th>
              <th className="fin-text-right">JUMLAH</th>
            </tr>
          </thead>
          <tbody>
            {verifiedInflowsNov2026.map((don) => (
              <tr key={don.id}>
                <td style={{ whiteSpace: 'nowrap', fontFamily: 'monospace', fontWeight: 600 }}>{don.id}</td>
                <td style={{ whiteSpace: 'nowrap' }}>{don.tanggal}</td>
                <td style={{ fontWeight: 600, color: '#0c2b1d' }}>{don.nama}</td>
                <td>{don.keterangan}</td>
                <td>
                  <span className={`fin-pill ${getBadgeClass(don.kategori)}`}>
                    {don.kategori}
                  </span>
                </td>
                <td className="fin-text-right" style={{ fontWeight: 600, color: '#0f6130' }}>
                  {don.jumlah}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ background: '#FAFAFA', padding: '16px 24px', borderTop: '1px solid #E5E5E5', fontSize: '12px', color: '#6b7f74', textAlign: 'center', fontWeight: 500 }}>
        Menampilkan {verifiedInflowsNov2026.length} ringkasan penerimaan infaq November 2026 terverifikasi Bendahara
      </div>
    </div>
  );
}
