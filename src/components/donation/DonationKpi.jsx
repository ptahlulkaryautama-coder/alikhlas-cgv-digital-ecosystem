import React from 'react';
import { mockKpi } from '../../data/dashboardMockData.js';
import { ramadhan1448hCampaign } from '../../data/siteContent.js';

export default function DonationKpi() {
  const kpis = [
    { label: 'KAS MASUK NOV 2026', value: `Rp ${mockKpi.kasMasuk.value}`, hint: mockKpi.kasMasuk.hint, icon: '📈' },
    { label: 'SALDO KAS MASJID', value: `Rp ${mockKpi.saldoAkhir.value}`, hint: 'Disahkan per 30 Nov 2026', icon: '🕌' },
    { label: 'SALDO DANA JPU', value: `Rp ${mockKpi.saldoJpu.value}`, hint: 'Posisi per 31 Okt 2026', icon: '🤝' },
    { label: 'TARGET RAMADHAN 1448 H', value: ramadhan1448hCampaign.targetFormatted, hint: `${ramadhan1448hCampaign.pillars.length} program · ${ramadhan1448hCampaign.rabItems.length} pos RAB`, icon: '🎯' },
  ];

  const kasMasjidPct = Math.round((mockKpi.saldoAkhir.raw / mockKpi.totalLikuiditas.raw) * 100);

  return (
    <div>
      <div className="fin-kpi-grid" style={{ marginBottom: '24px' }}>
        {kpis.map((kpi) => (
          <div className="fin-kpi-card" key={kpi.label}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
              <div style={{ minWidth: 0 }}>
                <div className="fin-kpi-label">{kpi.label}</div>
                <div className="fin-kpi-value" style={{ margin: '8px 0 4px 0', fontSize: '22px', fontWeight: 'bold', color: '#0c2b1d' }}>{kpi.value}</div>
                <div className="fin-kpi-hint">{kpi.hint}</div>
              </div>
              <span style={{ fontSize: '22px', opacity: 0.8, flexShrink: 0 }}>{kpi.icon}</span>
            </div>
          </div>
        ))}
      </div>
      
      {/* Total Liquidity Composition Bar */}
      <div className="db-card" style={{ padding: '20px 24px', marginBottom: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', fontSize: '13px', fontWeight: 600, color: '#3a5244', marginBottom: '8px' }}>
          <span>Total Likuiditas DKM (Kas Masjid Nov + JPU per 31 Okt)</span>
          <span style={{ color: '#0c2b1d' }}>Rp {mockKpi.totalLikuiditas.value} ({kasMasjidPct}% Kas Masjid)</span>
        </div>
        <div style={{ height: '12px', background: '#ede9df', borderRadius: '6px', overflow: 'hidden' }}>
          <div style={{ height: '100%', width: `${kasMasjidPct}%`, background: 'linear-gradient(90deg, #0c2b1d, #c9a55a)', borderRadius: 'inherit' }} />
        </div>
      </div>
    </div>
  );
}
