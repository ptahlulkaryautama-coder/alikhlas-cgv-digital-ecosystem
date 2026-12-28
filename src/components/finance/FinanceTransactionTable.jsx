import React, { useMemo, useState } from 'react';
import AdminIcon from '../dashboard/AdminIcons.jsx';
import { 
  mockTransactionsNovember,
  mockTransactionsOktober,
  mockTransactionsOktoberJPU,
  mockTransactionsOktoberCombined,
  mockTransactionsSeptember, 
  mockTransactionsSeptemberJPU, 
  mockTransactionsSeptemberCombined,
  mockTransactionsAgustus, 
  mockTransactionsJPU, 
  mockTransactionsAgustusCombined, 
  mockTransactionsMei, 
  mockTransactionsJuni, 
  financePeriods 
} from '../../data/dashboardMockData.js';
import '../../styles/financeAdmin.css';

function getPillClass(kategori) {
  const cat = (kategori || '').toLowerCase();
  if (cat.includes('infaq') || cat.includes('donasi') || cat.includes('penerimaan') || cat.includes('pendapatan')) return 'fin-pill-green';
  if (cat.includes('jumat berkah') || cat.includes('santunan') || cat.includes('tanggap')) return 'fin-pill-blue';
  if (cat.includes('operasional') || cat.includes('bisyaroh') || cat.includes('utilitas') || cat.includes('renovasi')) return 'fin-pill-red';
  return 'fin-pill-blue';
}

export default function FinanceTransactionTable({ selectedPeriod = 'november2026', data = null, source = 'fallback' }) {
  const [activeAccount, setActiveAccount] = useState('kas_masjid'); // 'kas_masjid' | 'jpu' | 'all'
  const [directionFilter, setDirectionFilter] = useState('all'); // 'all' | 'income' | 'expense'
  const [searchQuery, setSearchQuery] = useState('');
  const activePeriod = financePeriods[selectedPeriod] || financePeriods.november2026;
  const money = (value) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);
  
  const getOktoberList = () => {
    if (activeAccount === 'jpu') return mockTransactionsOktoberJPU;
    if (activeAccount === 'all') return mockTransactionsOktoberCombined;
    return mockTransactionsOktober;
  };

  const getSeptemberList = () => {
    if (activeAccount === 'jpu') return mockTransactionsSeptemberJPU;
    if (activeAccount === 'all') return mockTransactionsSeptemberCombined;
    return mockTransactionsSeptember;
  };

  const getAgustusList = () => {
    if (activeAccount === 'jpu') return mockTransactionsJPU;
    if (activeAccount === 'all') return mockTransactionsAgustusCombined;
    return mockTransactionsAgustus;
  };

  const isMultiAccountPeriod = selectedPeriod === 'oktober2026' || selectedPeriod === 'september2026' || selectedPeriod === 'agustus2026';

  const list = data 
    ? data.transactions.map((row) => ({ id: row.id, tanggal: row.date, keterangan: row.description, kategori: row.category, masuk: row.direction === 'income' ? money(row.amount) : '-', keluar: row.direction === 'expense' ? money(row.amount) : '-', saldo: money(row.runningBalance) })) 
    : selectedPeriod === 'november2026'
      ? mockTransactionsNovember
      : selectedPeriod === 'oktober2026'
        ? getOktoberList()
        : selectedPeriod === 'september2026'
          ? getSeptemberList()
          : selectedPeriod === 'agustus2026' 
            ? getAgustusList() 
            : selectedPeriod === 'mei2026' 
              ? mockTransactionsMei 
              : mockTransactionsJuni;

  const periodLabel = data?.period || activePeriod.periodRange || activePeriod.label;

  const filteredList = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return list.filter((trx) => {
      if (directionFilter === 'income' && trx.masuk === '-') return false;
      if (directionFilter === 'expense' && trx.keluar === '-') return false;
      if (!q) return true;
      return [trx.keterangan, trx.kategori, trx.tanggal]
        .some((field) => String(field || '').toLowerCase().includes(q));
    });
  }, [list, directionFilter, searchQuery]);

  function scrollToSection(headingId) {
    const heading = document.getElementById(headingId);
    const target = heading?.closest('section') || heading;
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (headingId === 'finance-manual-dkm') {
      const firstInput = target.querySelector('input:not([disabled]), select:not([disabled])');
      if (firstInput) {
        window.setTimeout(() => firstInput.focus({ preventScroll: true }), 350);
      }
    }
  }

  function handlePrintPdf() {
    window.print();
  }

  return (
    <div className="fin-table-container">
      <div className="fin-table-header-block">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div className="fin-table-title">Riwayat Transaksi</div>
            <div style={{ fontSize: '12px', color: '#6b7f74', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <span>Transaksi periode {periodLabel}</span>
              <span style={{ fontSize: '11px', fontWeight: 600, padding: '2px 8px', borderRadius: '12px', background: activePeriod.status === 'Terverifikasi' ? '#E8F5EE' : '#FFF3CD', color: activePeriod.status === 'Terverifikasi' ? '#0F6130' : '#856404', border: activePeriod.status === 'Terverifikasi' ? '1px solid rgba(15,97,48,.2)' : '1px solid #FFEEBA' }}>
                {source === 'supabase' ? 'Data Uji Supabase' : activePeriod.status === 'Terverifikasi' ? 'Terverifikasi DKM' : 'Dalam Peninjauan'}
              </span>
            </div>
          </div>
          <div className="fin-table-actions">
            <button type="button" className="fin-btn fin-btn-primary" onClick={() => scrollToSection('finance-manual-dkm')}>
              <AdminIcon name="plus" size={14} /> Tambah transaksi
            </button>
            <button type="button" className="fin-btn" onClick={() => scrollToSection('finance-import-dkm')}>
              <AdminIcon name="excel" size={14} /> Import Excel
            </button>
            <button type="button" className="fin-btn" onClick={handlePrintPdf}>
              <AdminIcon name="printer" size={14} /> Cetak / PDF
            </button>
          </div>
        </div>

        <div className="fin-table-filterbar">
          <div className="fin-filter-pills" role="group" aria-label="Filter jenis transaksi">
            {[
              { id: 'all', label: `Semua (${list.length})` },
              { id: 'income', label: 'Kas Masuk' },
              { id: 'expense', label: 'Kas Keluar' },
            ].map((pill) => (
              <button
                key={pill.id}
                type="button"
                className={`fin-filter-pill${directionFilter === pill.id ? ` is-active is-${pill.id}` : ''}`}
                onClick={() => setDirectionFilter(pill.id)}
              >
                {pill.label}
              </button>
            ))}
          </div>
          <label className="fin-search-wrap">
            <AdminIcon name="search" size={14} className="fin-search-icon" />
            <input
              type="search"
              className="fin-search-input"
              placeholder="Cari keterangan atau kategori..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Cari transaksi kas"
            />
          </label>
        </div>

        {isMultiAccountPeriod && !data && (
          <div style={{ display: 'flex', gap: '8px', marginTop: '14px', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => setActiveAccount('kas_masjid')}
              className={`fin-btn ${activeAccount === 'kas_masjid' ? 'fin-btn-primary' : ''}`}
              style={{ fontSize: '12px', padding: '6px 14px' }}
            >
              <AdminIcon name="building" size={13} /> Kas Masjid ({selectedPeriod === 'oktober2026' ? mockTransactionsOktober.length : selectedPeriod === 'september2026' ? mockTransactionsSeptember.length : mockTransactionsAgustus.length} Baris)
            </button>
            <button
              type="button"
              onClick={() => setActiveAccount('jpu')}
              className={`fin-btn ${activeAccount === 'jpu' ? 'fin-btn-primary' : ''}`}
              style={{ fontSize: '12px', padding: '6px 14px' }}
            >
              <AdminIcon name="heartHand" size={13} /> Jumat Peduli Umat / JPU ({selectedPeriod === 'oktober2026' ? mockTransactionsOktoberJPU.length : selectedPeriod === 'september2026' ? mockTransactionsSeptemberJPU.length : mockTransactionsJPU.length} Baris)
            </button>
            <button
              type="button"
              onClick={() => setActiveAccount('all')}
              className={`fin-btn ${activeAccount === 'all' ? 'fin-btn-primary' : ''}`}
              style={{ fontSize: '12px', padding: '6px 14px' }}
            >
              Semua Akun ({selectedPeriod === 'oktober2026' ? mockTransactionsOktoberCombined.length : selectedPeriod === 'september2026' ? mockTransactionsSeptemberCombined.length : mockTransactionsAgustusCombined.length} Baris)
            </button>
          </div>
        )}
      </div>

      <div className="fin-table-wrapper">
        <table className="fin-table" aria-label="Tabel detail transaksi kas">
          <thead>
            <tr>
              <th>TANGGAL</th>
              {isMultiAccountPeriod && activeAccount === 'all' && <th>AKUN</th>}
              <th>KETERANGAN</th>
              <th>KATEGORI</th>
              <th className="fin-text-right">KAS MASUK</th>
              <th className="fin-text-right">KAS KELUAR</th>
              <th className="fin-text-right">SALDO</th>
            </tr>
          </thead>
          <tbody>
            {filteredList.length === 0 ? (
              <tr>
                <td colSpan={isMultiAccountPeriod && activeAccount === 'all' ? 7 : 6} style={{ textAlign: 'center', padding: '32px 24px', color: '#6b7f74' }}>
                  Tidak ada transaksi yang cocok dengan filter pencarian.
                </td>
              </tr>
            ) : filteredList.map((trx) => (
              <tr key={trx.id}>
                <td style={{ whiteSpace: 'nowrap' }}>{trx.tanggal}</td>
                {isMultiAccountPeriod && activeAccount === 'all' && (
                  <td>
                    <span style={{ fontSize: '11px', fontWeight: 600, padding: '2px 6px', borderRadius: '4px', background: trx.account === 'jpu' ? '#E0F2FE' : '#E8F5EE', color: trx.account === 'jpu' ? '#0369a1' : '#0F6130' }}>
                      {trx.accountLabel}
                    </span>
                  </td>
                )}
                <td style={{ fontWeight: 500, color: '#0c1810' }}>{trx.keterangan}</td>
                <td>
                  <span className={`fin-pill ${getPillClass(trx.kategori)}`}>
                    {trx.kategori}
                  </span>
                </td>
                <td className="fin-text-right" style={{ color: trx.masuk !== '-' ? '#0f6130' : '#7f8c8d', fontWeight: trx.masuk !== '-' ? 600 : 400, whiteSpace: 'nowrap' }}>
                  {trx.masuk !== '-' ? `+${trx.masuk}` : '—'}
                </td>
                <td className="fin-text-right" style={{ color: trx.keluar !== '-' ? '#9b2113' : '#7f8c8d', fontWeight: trx.keluar !== '-' ? 500 : 400, whiteSpace: 'nowrap' }}>
                  {trx.keluar !== '-' ? `-${trx.keluar}` : '—'}
                </td>
                <td className="fin-text-right" style={{ fontWeight: 600, color: '#0c1810', whiteSpace: 'nowrap' }}>
                  {trx.saldo}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ background: '#FAFAFA', padding: '16px 24px', borderTop: '1px solid #E5E5E5', fontSize: '12px', color: '#6b7f74', textAlign: 'center', fontWeight: 500 }}>
        {activePeriod.jpu && activeAccount === 'jpu' ? (
          <span>{filteredList.length} dari {list.length} transaksi ditampilkan · Masuk JPU: {activePeriod.jpu.kasMasuk} | Keluar JPU: {activePeriod.jpu.kasKeluar} | Saldo JPU: {activePeriod.jpu.saldoAkhir}</span>
        ) : activePeriod.combined && activeAccount === 'all' ? (
          <span>{filteredList.length} dari {list.length} transaksi ditampilkan · Total Kas Masjid: {activePeriod.saldoAkhir} | Total JPU: {activePeriod.jpu?.saldoAkhir} | Total Likuiditas: {activePeriod.combined.totalSaldoAkhir}</span>
        ) : (
          <span>{filteredList.length} dari {list.length} transaksi ditampilkan · Masuk: {activePeriod.kasMasuk} | Keluar: {activePeriod.kasKeluar} | Saldo: {activePeriod.saldoAkhir}</span>
        )}
      </div>
    </div>
  );
}

