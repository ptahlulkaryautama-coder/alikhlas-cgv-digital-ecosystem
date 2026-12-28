import { mockKpi } from '../../data/dashboardMockData.js';
import AdminIcon from '../dashboard/AdminIcons.jsx';
import '../../styles/financeAdmin.css';

export default function FinanceKpiSummary({ data, isLoading = false }) {
  const display = (value) => typeof value === 'number' ? new Intl.NumberFormat('id-ID').format(value) : strip(value);
  const strip = (s) => String(s ?? '').replace(/^Rp\s*/i, '').trim() || '—';

  return (
    <div className="fin-kpi-grid" aria-label="Ringkasan keuangan periode terpilih">
        <div className="fin-kpi-card">
          <div className="fin-kpi-top">
            <div className="fin-kpi-label">KAS MASUK</div>
            <span className="fin-kpi-icon is-in"><AdminIcon name="income" size={16} /></span>
          </div>
          <div className="fin-kpi-value">Rp {isLoading ? '...' : display(data?.totalIn ?? mockKpi.kasMasuk.value)}</div>
          <div className="fin-kpi-hint">{isLoading ? 'Memuat…' : (data?.transactionCount ? `${data.transactionCount} transaksi` : mockKpi.kasMasuk.hint)}</div>
        </div>
        
        <div className="fin-kpi-card">
          <div className="fin-kpi-top">
            <div className="fin-kpi-label">KAS KELUAR</div>
            <span className="fin-kpi-icon is-out"><AdminIcon name="expense" size={16} /></span>
          </div>
          <div className="fin-kpi-value">Rp {isLoading ? '...' : display(data?.totalOut ?? mockKpi.kasKeluar.value)}</div>
          <div className="fin-kpi-hint">{isLoading ? 'Memuat…' : mockKpi.kasKeluar.hint}</div>
        </div>

        <div className="fin-kpi-card fin-kpi-highlight">
          <div className="fin-kpi-top">
            <div className="fin-kpi-label">SALDO AKHIR</div>
            <span className="fin-kpi-icon is-gold"><AdminIcon name="wallet" size={16} /></span>
          </div>
          <div className="fin-kpi-value">Rp {isLoading ? '...' : display(data?.endingBalance ?? mockKpi.saldoAkhir.value)}</div>
          <div className="fin-kpi-hint">{isLoading ? 'Memuat…' : 'Surplus bulan ini'}</div>
        </div>
        <div className="fin-kpi-card">
          <div className="fin-kpi-top">
            <div className="fin-kpi-label">TRANSAKSI</div>
            <span className="fin-kpi-icon is-neutral"><AdminIcon name="receipt" size={16} /></span>
          </div>
          <div className="fin-kpi-value">{isLoading ? '...' : (data?.transactionCount ?? '44')}</div>
          <div className="fin-kpi-hint">{isLoading ? 'Memuat…' : (data?.updatedAt ? `Terakhir ${data.updatedAt}` : 'Terakhir 27 Mei')}</div>
      </div>
    </div>
  );
}
