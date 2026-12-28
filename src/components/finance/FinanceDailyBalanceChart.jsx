import React, { useState } from 'react';
import AdminIcon from '../dashboard/AdminIcons.jsx';
import '../../styles/financeAdmin.css';

function buildSmoothCurvePath(pts, baselineY = 240, ceilingY = 24) {
  if (!pts.length) return '';
  if (pts.length === 1) return `M ${pts[0].x} ${pts[0].y}`;
  const clampY = (y) => Math.max(ceilingY, Math.min(baselineY, y));
  const n = pts.length;
  const slopes = [];
  for (let i = 0; i < n - 1; i += 1) {
    const dx = pts[i + 1].x - pts[i].x || 1;
    slopes.push((pts[i + 1].y - pts[i].y) / dx);
  }
  const tangents = [slopes[0]];
  for (let i = 1; i < n - 1; i += 1) {
    if (slopes[i - 1] * slopes[i] <= 0) {
      tangents.push(0);
    } else {
      tangents.push((slopes[i - 1] + slopes[i]) / 2);
    }
  }
  tangents.push(slopes[n - 2]);

  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < n - 1; i += 1) {
    const p0 = pts[i];
    const p1 = pts[i + 1];
    const dx = p1.x - p0.x;
    const cp1x = p0.x + dx / 3;
    const cp1y = clampY(p0.y + (tangents[i] * dx) / 3);
    const cp2x = p1.x - dx / 3;
    const cp2y = clampY(p1.y - (tangents[i + 1] * dx) / 3);
    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p1.x} ${p1.y}`;
  }
  return d;
}

export default function FinanceDailyBalanceChart({ selectedPeriod = 'november2026', data = null }) {
  const [scaleMode, setScaleMode] = useState('dual'); // 'dual' | 'absolute'
  const [showKasMasjid, setShowKasMasjid] = useState(true);
  const [showJpu, setShowJpu] = useState(true);
  const [hoveredIdx, setHoveredIdx] = useState(null);

  // Line 1: Kas Operasional Masjid (November 2026 - 1 Bulan Penuh)
  // Scale: 0 -> 25jt maps to y: 240 -> 35
  const pointsNovember = [
    { label: '01 Nov', x: 60,  y: 124.0, value: 'Rp 14.145.545' },
    { label: '06 Nov', x: 175, y: 114.0, value: 'Rp 15.371.545' },
    { label: '13 Nov', x: 325, y: 101.4, value: 'Rp 16.903.545' },
    { label: '18 Nov', x: 440, y: 128.3, value: 'Rp 13.620.230' },
    { label: '22 Nov', x: 540, y: 118.4, value: 'Rp 14.835.230' },
    { label: '28 Nov', x: 655, y: 106.7, value: 'Rp 16.261.860' },
    { label: '29 Nov', x: 705, y: 154.2, value: 'Rp 10.461.860' },
    { label: '30 Nov', x: 740, y: 162.8, value: 'Rp 9.409.860' },
  ];

  // Line 1: Kas Operasional Masjid (Oktober 2026 - 1 Bulan Penuh)
  const rawKasOktober = [
    { label: '01 Okt', x: 60, yDual: 184.9, yAbs: 118.2, value: 'Rp 14.850.208' },
    { label: '02 Okt', x: 105, yDual: 176.6, yAbs: 114.0, value: 'Rp 15.372.208' },
    { label: '04 Okt', x: 150, yDual: 169.5, yAbs: 110.3, value: 'Rp 15.822.208' },
    { label: '07 Okt', x: 220, yDual: 152.1, yAbs: 101.2, value: 'Rp 16.922.208' },
    { label: '09 Okt', x: 265, yDual: 125.3, yAbs: 87.4, value: 'Rp 18.612.208' },
    { label: '11 Okt', x: 310, yDual: 136.9, yAbs: 93.3, value: 'Rp 17.882.208' },
    { label: '12 Okt', x: 335, yDual: 147.9, yAbs: 99.1, value: 'Rp 17.182.208' },
    { label: '16 Okt', x: 425, yDual: 128.5, yAbs: 89.0, value: 'Rp 18.409.708' },
    { label: '21 Okt', x: 535, yDual: 167.7, yAbs: 109.3, value: 'Rp 15.934.345' },
    { label: '23 Okt', x: 580, yDual: 146.1, yAbs: 98.1, value: 'Rp 17.299.345' },
    { label: '30 Okt', x: 715, yDual: 87.5, yAbs: 67.8, value: 'Rp 20.997.545' },
    { label: '31 Okt', x: 740, yDual: 196.0, yAbs: 124.0, value: 'Rp 14.145.545' }
  ];

  // Line 2: Dana Sosial - Jumat Peduli Umat (JPU Oktober 2026)
  const rawJpuOktober = [
    { label: '01 Okt', x: 60, yDual: 119.2, yAbs: 203.1, value: 'Rp 4.500.000' },
    { label: '02 Okt', x: 105, yDual: 123.9, yAbs: 204.3, value: 'Rp 4.350.000' },
    { label: '09 Okt', x: 265, yDual: 87.5, yAbs: 194.9, value: 'Rp 5.500.000' },
    { label: '13 Okt', x: 355, yDual: 106.6, yAbs: 199.8, value: 'Rp 4.900.000' },
    { label: '16 Okt', x: 425, yDual: 108.1, yAbs: 200.2, value: 'Rp 4.850.000' },
    { label: '23 Okt', x: 580, yDual: 100.3, yAbs: 198.2, value: 'Rp 5.100.000' },
    { label: '25 Okt', x: 625, yDual: 116.1, yAbs: 202.3, value: 'Rp 4.600.000' },
    { label: '30 Okt', x: 740, yDual: 101.8, yAbs: 198.6, value: 'Rp 5.050.000' }
  ];

  // Line 1: Kas Operasional Masjid (September 2026 - 1 Bulan Penuh)
  // Dual axis: 12M -> 24M (y: 230 -> 40)
  // Absolute axis: 0 -> 25M (y: 240 -> 35)
  const rawKasSeptember = [
    { label: '01 Sep', x: 60, yDual: 161.7, yAbs: 106.2, value: 'Rp 16.313.667' },
    { label: '04 Sep', x: 130, yDual: 136.8, yAbs: 93.3, value: 'Rp 17.887.667' },
    { label: '07 Sep', x: 200, yDual: 149.9, yAbs: 100.1, value: 'Rp 17.061.167' },
    { label: '10 Sep', x: 270, yDual: 118.2, yAbs: 83.7, value: 'Rp 19.061.167' },
    { label: '11 Sep', x: 295, yDual: 98.2, yAbs: 73.4, value: 'Rp 20.321.208' },
    { label: '15 Sep', x: 390, yDual: 108.1, yAbs: 78.4, value: 'Rp 19.701.208' },
    { label: '18 Sep', x: 460, yDual: 85.4, yAbs: 66.7, value: 'Rp 21.131.208' },
    { label: '19 Sep', x: 485, yDual: 170.5, yAbs: 110.8, value: 'Rp 15.757.208' },
    { label: '22 Sep', x: 555, yDual: 141.9, yAbs: 95.9, value: 'Rp 17.567.208' },
    { label: '25 Sep', x: 625, yDual: 124.3, yAbs: 86.9, value: 'Rp 18.675.208' },
    { label: '27 Sep', x: 670, yDual: 131.6, yAbs: 90.6, value: 'Rp 18.215.208' },
    { label: '30 Sep', x: 740, yDual: 184.9, yAbs: 118.2, value: 'Rp 14.850.208' }
  ];

  // Line 2: Dana Sosial - Jumat Peduli Umat (JPU September 2026)
  // Dual axis: 1M -> 7M (y: 230 -> 40)
  // Absolute axis: 0 -> 25M (y: 240 -> 35)
  const rawJpuSeptember = [
    { label: '01 Sep', x: 60, yDual: 112.8, yAbs: 201.5, value: 'Rp 4.700.000' },
    { label: '04 Sep', x: 130, yDual: 81.2, yAbs: 193.3, value: 'Rp 5.700.000' },
    { label: '07 Sep', x: 200, yDual: 160.3, yAbs: 213.8, value: 'Rp 3.200.000' },
    { label: '11 Sep', x: 295, yDual: 161.9, yAbs: 214.2, value: 'Rp 3.150.000' },
    { label: '18 Sep', x: 460, yDual: 158.8, yAbs: 213.3, value: 'Rp 3.250.000' },
    { label: '24 Sep', x: 600, yDual: 111.2, yAbs: 201.0, value: 'Rp 4.750.000' },
    { label: '25 Sep', x: 625, yDual: 119.2, yAbs: 203.1, value: 'Rp 4.500.000' },
    { label: '30 Sep', x: 740, yDual: 119.2, yAbs: 203.1, value: 'Rp 4.500.000' }
  ];

  // Line 1: Kas Operasional Masjid (Agustus 2026 - 1 Bulan Penuh)
  const rawKasAgustus = [
    { label: '01 Ags', x: 60, yDual: 146.7, yAbs: 89.2, value: 'Rp 18.386.130' },
    { label: '07 Ags', x: 196, yDual: 121.2, yAbs: 78.2, value: 'Rp 19.726.130' },
    { label: '14 Ags', x: 355, yDual: 93.7, yAbs: 66.4, value: 'Rp 21.176.130' },
    { label: '20 Ags', x: 491, yDual: 133.3, yAbs: 83.4, value: 'Rp 19.091.667' },
    { label: '21 Ags', x: 513, yDual: 110.2, yAbs: 73.5, value: 'Rp 20.303.667' },
    { label: '27 Ags', x: 649, yDual: 103.4, yAbs: 70.5, value: 'Rp 20.665.667' },
    { label: '28 Ags', x: 672, yDual: 70.0, yAbs: 56.1, value: 'Rp 22.423.667' },
    { label: '30 Ags', x: 717, yDual: 83.3, yAbs: 61.9, value: 'Rp 21.723.667' },
    { label: '31 Ags', x: 740, yDual: 186.1, yAbs: 106.2, value: 'Rp 16.313.667' }
  ];

  // Line 2: Dana Sosial - Jumat Peduli Umat (JPU)
  const rawJpuAgustus = [
    { label: '01 Ags', x: 60, yDual: 205.8, yAbs: 226.1, value: 'Rp 1.700.000' },
    { label: '07 Ags', x: 196, yDual: 212.7, yAbs: 227.7, value: 'Rp 1.500.000' },
    { label: '15 Ags', x: 377, yDual: 200.6, yAbs: 224.8, value: 'Rp 1.850.000' },
    { label: '20 Ags', x: 491, yDual: 102.2, yAbs: 201.5, value: 'Rp 4.700.000' },
    { label: '21 Ags', x: 513, yDual: 117.7, yAbs: 205.1, value: 'Rp 4.250.000' },
    { label: '27 Ags', x: 649, yDual: 83.2, yAbs: 196.9, value: 'Rp 5.250.000' },
    { label: '28 Ags', x: 672, yDual: 91.8, yAbs: 199.0, value: 'Rp 5.000.000' },
    { label: '30 Ags', x: 717, yDual: 102.2, yAbs: 201.5, value: 'Rp 4.700.000' },
    { label: '31 Ags', x: 740, yDual: 102.2, yAbs: 201.5, value: 'Rp 4.700.000' }
  ];

  const isOktober = selectedPeriod === 'oktober2026' && !data;
  const isSeptember = selectedPeriod === 'september2026' && !data;
  const isAgustus = selectedPeriod === 'agustus2026' && !data;
  const isMultiAccount = isOktober || isSeptember || isAgustus;

  const rawKas = isOktober ? rawKasOktober : isSeptember ? rawKasSeptember : rawKasAgustus;
  const rawJpu = isOktober ? rawJpuOktober : isSeptember ? rawJpuSeptember : rawJpuAgustus;

  const pointsKas = rawKas.map(p => ({ ...p, y: scaleMode === 'dual' ? p.yDual : p.yAbs }));
  const pointsJpu = rawJpu.map(p => ({ ...p, y: scaleMode === 'dual' ? p.yDual : p.yAbs }));

  const pointsMei = [
    { label: '1 Mei', x: 50, y: 150.5, value: 'Rp 4.882.104' },
    { label: '1 Mei', x: 90, y: 240, value: 'Rp 0' },
    { label: '5 Mei', x: 170, y: 220, value: 'Rp 1.094.708' },
    { label: '10 Mei', x: 290, y: 201.7, value: 'Rp 2.095.708' },
    { label: '15 Mei', x: 410, y: 172.2, value: 'Rp 3.700.708' },
    { label: '21 Mei', x: 530, y: 164.1, value: 'Rp 4.150.708' },
    { label: '26 Mei', x: 650, y: 124.7, value: 'Rp 6.288.708' },
    { label: '27 Mei', x: 750, y: 35.4, value: 'Rp 11.162.708' }
  ];

  const pointsJuni = [
    { label: '1 Jun', x: 50, y: 150.5, value: 'Rp 4.882.104' },
    { label: '1 Jun', x: 90, y: 240, value: 'Rp 0' },
    { label: '5 Jun', x: 170, y: 220, value: 'Rp 1.094.708' },
    { label: '10 Jun', x: 290, y: 201.7, value: 'Rp 2.095.708' },
    { label: '15 Jun', x: 410, y: 172.2, value: 'Rp 3.700.708' },
    { label: '21 Jun', x: 530, y: 164.1, value: 'Rp 4.150.708' },
    { label: '26 Jun', x: 650, y: 124.7, value: 'Rp 6.288.708' },
    { label: '27 Jun', x: 750, y: 140.4, value: 'Rp 5.200.000' }
  ];

  const sourceBalances = data?.dailyBalances?.length ? data.dailyBalances : null;
  const maxBalance = sourceBalances ? Math.max(...sourceBalances.map((item) => item.balance), 1) : 1;
  const dataPoints = sourceBalances?.map((item, index) => ({
    label: new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short' }).format(new Date(`${item.date}T00:00:00`)),
    x: sourceBalances.length === 1 ? 400 : 50 + (700 * index / (sourceBalances.length - 1)),
    y: 240 - (200 * item.balance / maxBalance),
    value: new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(item.balance),
  }));

  const points = dataPoints || (isMultiAccount ? pointsKas : selectedPeriod === 'november2026' ? pointsNovember : selectedPeriod === 'mei2026' ? pointsMei : pointsJuni);

  const pathDKas = buildSmoothCurvePath(pointsKas, 240);
  const fillDKas = `${pathDKas} L ${pointsKas[pointsKas.length - 1].x} 240 L ${pointsKas[0].x} 240 Z`;

  const pathDJpu = buildSmoothCurvePath(pointsJpu, 240);
  const fillDJpu = `${pathDJpu} L ${pointsJpu[pointsJpu.length - 1].x} 240 L ${pointsJpu[0].x} 240 Z`;

  // Fallback single smooth curve path
  const pathD = buildSmoothCurvePath(points, 240);
  const fillD = `${pathD} L ${points[points.length - 1].x} 240 L ${points[0].x} 240 Z`;

  const activeSeries = isMultiAccount ? pointsKas : points;
  const activePoint = hoveredIdx !== null ? activeSeries[hoveredIdx] : null;
  const activeJpuPoint = hoveredIdx !== null && isMultiAccount
    ? pointsJpu.find((p) => p.label === activePoint?.label) ?? pointsJpu[Math.min(hoveredIdx, pointsJpu.length - 1)]
    : null;
  const tooltipLeftPct = activePoint ? Math.min(82, Math.max(18, (activePoint.x / 800) * 100)) : 50;

  const periodLabel = data?.period || (selectedPeriod === 'november2026' ? 'November 2026 (Kas Masjid · 1 Bulan Penuh)' : selectedPeriod === 'oktober2026' ? 'Oktober 2026 (1 Bulan Penuh)' : selectedPeriod === 'september2026' ? 'September 2026 (1 Bulan Penuh)' : selectedPeriod === 'agustus2026' ? 'Agustus 2026 (1 Bulan Penuh)' : selectedPeriod === 'mei2026' ? 'Mei 2026' : 'Juni 2026');

  return (
    <div className="fin-chart-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <div className="fin-chart-title">Saldo Harian ({periodLabel})</div>
          <div className="fin-chart-subtitle">
            {isMultiAccount ? (scaleMode === 'dual' ? 'Skala Ganda (Seimbang): Kiri Kas Masjid, Kanan Dana JPU' : 'Skala Absolut (0 – 25 Juta)') : 'Perkembangan saldo akumulatif'}
          </div>
        </div>

        {isMultiAccount && (
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
            <div style={{ display: 'flex', background: '#F1F5F9', borderRadius: '14px', padding: '2px', border: '1px solid #E2E8F0' }}>
              <button
                type="button"
                onClick={() => setScaleMode('dual')}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  fontSize: '11px',
                  fontWeight: 600,
                  padding: '4px 10px',
                  borderRadius: '12px',
                  border: 'none',
                  background: scaleMode === 'dual' ? '#0c2b1d' : 'transparent',
                  color: scaleMode === 'dual' ? '#fff' : '#64748B',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
              >
                <AdminIcon name="scale" size={13} /> Seimbang
              </button>
              <button
                type="button"
                onClick={() => setScaleMode('absolute')}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  fontSize: '11px',
                  fontWeight: 600,
                  padding: '4px 10px',
                  borderRadius: '12px',
                  border: 'none',
                  background: scaleMode === 'absolute' ? '#0c2b1d' : 'transparent',
                  color: scaleMode === 'absolute' ? '#fff' : '#64748B',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
              >
                <AdminIcon name="chart" size={13} /> Absolut
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowKasMasjid(!showKasMasjid)}
              style={{
                fontSize: '11px',
                fontWeight: 600,
                padding: '4px 10px',
                borderRadius: '16px',
                border: showKasMasjid ? '1px solid #0c2b1d' : '1px solid #ddd',
                background: showKasMasjid ? '#E8F5EE' : '#fff',
                color: showKasMasjid ? '#0c2b1d' : '#888',
                cursor: 'pointer',
              }}
            >
              ● Kas Masjid ({isOktober ? 'Rp 14,15 jt' : isSeptember ? 'Rp 14,85 jt' : 'Rp 16,31 jt'}) {showKasMasjid ? '✓' : ''}
            </button>
            <button
              type="button"
              onClick={() => setShowJpu(!showJpu)}
              style={{
                fontSize: '11px',
                fontWeight: 600,
                padding: '4px 10px',
                borderRadius: '16px',
                border: showJpu ? '1px solid #0284c7' : '1px solid #ddd',
                background: showJpu ? '#E0F2FE' : '#fff',
                color: showJpu ? '#0369a1' : '#888',
                cursor: 'pointer',
              }}
            >
              ● JPU ({isOktober ? 'Rp 5,05 jt' : isSeptember ? 'Rp 4,50 jt' : 'Rp 4,70 jt'}) {showJpu ? '✓' : ''}
            </button>
          </div>
        )}
      </div>
      
      <div className="fin-chart-svg-wrapper" style={{ position: 'relative' }}>
        {activePoint && (
          <div
            className="fin-chart-tooltip"
            style={{ left: `${tooltipLeftPct}%` }}
            role="status"
          >
            <div className="fin-chart-tooltip-date">{activePoint.label}</div>
            {(!isMultiAccount || showKasMasjid) && (
              <div className="fin-chart-tooltip-row">
                <span className="fin-chart-tooltip-dot" style={{ background: '#e7c87e' }} />
                <span>Kas Masjid:</span>
                <strong>{activePoint.value}</strong>
              </div>
            )}
            {isMultiAccount && showJpu && activeJpuPoint && (
              <div className="fin-chart-tooltip-row">
                <span className="fin-chart-tooltip-dot" style={{ background: '#38bdf8' }} />
                <span>JPU:</span>
                <strong>{activeJpuPoint.value}</strong>
              </div>
            )}
          </div>
        )}
        <svg
          viewBox="0 0 800 280"
          className="fin-chart-svg"
          width="100%"
          height="auto"
          aria-label="Grafik Saldo Harian"
          onMouseLeave={() => setHoveredIdx(null)}
        >
          <defs>
            <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0c2b1d" stopOpacity="0.22" />
              <stop offset="70%" stopColor="#0c2b1d" stopOpacity="0.04" />
              <stop offset="100%" stopColor="#0c2b1d" stopOpacity="0.0" />
            </linearGradient>
            <linearGradient id="jpuGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0284c7" stopOpacity="0.2" />
              <stop offset="70%" stopColor="#0284c7" stopOpacity="0.03" />
              <stop offset="100%" stopColor="#0284c7" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Grid lines (horizontal) */}
          {[230, 182.5, 135, 87.5, 40].map((y, idx) => (
            <line
              key={idx}
              x1="50"
              y1={y}
              x2="750"
              y2={y}
              stroke="#E5E5E5"
              strokeDasharray="4,4"
              strokeWidth="0.8"
            />
          ))}

          {/* Grid labels (left Y-axis) */}
          {isMultiAccount && scaleMode === 'dual' ? (
            <>
              {[
                { label: isSeptember ? '12jt' : '14jt', y: 230 },
                { label: isSeptember ? '15jt' : '16.5jt', y: 182.5 },
                { label: isSeptember ? '18jt' : '19jt', y: 135 },
                { label: isSeptember ? '21jt' : '21.5jt', y: 87.5 },
                { label: isSeptember ? '24jt' : '24jt', y: 40 },
              ].map((item, idx) => (
                <text
                  key={`left-${idx}`}
                  x="15"
                  y={item.y + 4}
                  fontSize="10"
                  fill="#0c2b1d"
                  fontWeight="600"
                  textAnchor="start"
                  fontFamily="sans-serif"
                >
                  {item.label}
                </text>
              ))}

              {/* Right Y-axis for JPU */}
              {[
                { label: '1.0jt', y: 230 },
                { label: isSeptember ? '2.5jt' : '2.4jt', y: 182.5 },
                { label: isSeptember ? '4.0jt' : '3.8jt', y: 135 },
                { label: isSeptember ? '5.5jt' : '5.1jt', y: 87.5 },
                { label: isSeptember ? '7.0jt' : '6.5jt', y: 40 },
              ].map((item, idx) => (
                <text
                  key={`right-${idx}`}
                  x="785"
                  y={item.y + 4}
                  fontSize="10"
                  fill="#0284c7"
                  fontWeight="600"
                  textAnchor="end"
                  fontFamily="sans-serif"
                >
                  {item.label}
                </text>
              ))}
            </>
          ) : (
            [
              { label: '0', y: 240 },
              { label: '5.0jt', y: 199 },
              { label: '10.0jt', y: 158 },
              { label: '15.0jt', y: 117 },
              { label: '20.0jt', y: 76 },
              { label: '25.0jt', y: 35 },
            ].map((item, idx) => (
              <text
                key={idx}
                x="15"
                y={item.y + 4}
                fontSize="10"
                fill="#9aada4"
                textAnchor="start"
                fontFamily="sans-serif"
              >
                {item.label}
              </text>
            ))
          )}

          {isMultiAccount ? (
            <>
              {/* Line 1: Kas Masjid */}
              {showKasMasjid && (
                <>
                  <path d={fillDKas} fill="url(#chartGradient)" />
                  <path
                    d={pathDKas}
                    fill="none"
                    stroke="#0c2b1d"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {pointsKas.map((p, idx) => (
                    <g key={`kas-${idx}`}>
                      <circle
                        cx={p.x}
                        cy={p.y}
                        r="4.5"
                        fill="#c9a55a"
                        stroke="#0c2b1d"
                        strokeWidth="2"
                      />
                      {idx === pointsKas.length - 1 && (
                        <text
                          x={p.x - 20}
                          y={p.y - 12}
                          fontSize="11"
                          fontWeight="bold"
                          fill="#0c2b1d"
                          fontFamily="sans-serif"
                        >
                          Kas: {p.value}
                        </text>
                      )}
                    </g>
                  ))}
                </>
              )}

              {/* Line 2: JPU */}
              {showJpu && (
                <>
                  <path d={fillDJpu} fill="url(#jpuGradient)" />
                  <path
                    d={pathDJpu}
                    fill="none"
                    stroke="#0284c7"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {pointsJpu.map((p, idx) => (
                    <g key={`jpu-${idx}`}>
                      <circle
                        cx={p.x}
                        cy={p.y}
                        r="4"
                        fill="#38bdf8"
                        stroke="#0284c7"
                        strokeWidth="2"
                      />
                      {idx === pointsJpu.length - 1 && (
                        <text
                          x={p.x - 20}
                          y={p.y + 16}
                          fontSize="11"
                          fontWeight="bold"
                          fill="#0284c7"
                          fontFamily="sans-serif"
                        >
                          JPU: {p.value}
                        </text>
                      )}
                    </g>
                  ))}
                </>
              )}

              {/* X Axis labels */}
              {(isOktober ? [
                { label: '01 Okt', x: 60 },
                { label: '07 Okt', x: 220 },
                { label: '12 Okt', x: 335 },
                { label: '21 Okt', x: 535 },
                { label: '30 Okt', x: 715 },
                { label: '31 Okt', x: 740 },
              ] : isSeptember ? [
                { label: '01 Sep', x: 60 },
                { label: '07 Sep', x: 200 },
                { label: '15 Sep', x: 390 },
                { label: '22 Sep', x: 555 },
                { label: '25 Sep', x: 625 },
                { label: '30 Sep', x: 740 },
              ] : [
                { label: '01 Ags', x: 60 },
                { label: '07 Ags', x: 196 },
                { label: '14 Ags', x: 355 },
                { label: '21 Ags', x: 513 },
                { label: '28 Ags', x: 672 },
                { label: '31 Ags', x: 740 },
              ]).map((item, idx) => (
                <text
                  key={idx}
                  x={item.x}
                  y="265"
                  fontSize="11"
                  fill="#9aada4"
                  textAnchor="middle"
                  fontFamily="sans-serif"
                >
                  {item.label}
                </text>
              ))}
            </>
          ) : (
            <>
              {/* Gradient area under line */}
              <path d={fillD} fill="url(#chartGradient)" />

              {/* Main line */}
              <path
                d={pathD}
                fill="none"
                stroke="#0c2b1d"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Dots and tooltips */}
              {points.map((p, idx) => (
                <g key={idx}>
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r="5"
                    fill="#c9a55a"
                    stroke="#0c2b1d"
                    strokeWidth="2.5"
                  />
                  {idx === points.length - 1 && (
                    <text
                      x={p.x - 20}
                      y={p.y - 12}
                      fontSize="11"
                      fontWeight="bold"
                      fill="#0c2b1d"
                      fontFamily="sans-serif"
                    >
                      {p.value}
                    </text>
                  )}
                </g>
              ))}

              {/* X axis labels (bottom) */}
              {points.map((item, idx) => (
                <text
                  key={idx}
                  x={item.x}
                  y="265"
                  fontSize="11"
                  fill={hoveredIdx === idx ? '#0c2b1d' : '#9aada4'}
                  fontWeight={hoveredIdx === idx ? '700' : '400'}
                  textAnchor="middle"
                  fontFamily="sans-serif"
                >
                  {item.label}
                </text>
              ))}
            </>
          )}

          {/* Crosshair guide line */}
          {activePoint && (
            <line
              x1={activePoint.x}
              y1="30"
              x2={activePoint.x}
              y2="242"
              stroke="#c9a55a"
              strokeWidth="1.4"
              strokeDasharray="4,4"
              pointerEvents="none"
            />
          )}

          {/* Active halo dot */}
          {activePoint && (!isMultiAccount || showKasMasjid) && (
            <g pointerEvents="none">
              <circle cx={activePoint.x} cy={activePoint.y} r="10" fill="rgba(201,165,90,0.22)" />
              <circle cx={activePoint.x} cy={activePoint.y} r="5.5" fill="#e7c87e" stroke="#0c2b1d" strokeWidth="2.2" />
            </g>
          )}
          {activeJpuPoint && isMultiAccount && showJpu && (
            <g pointerEvents="none">
              <circle cx={activeJpuPoint.x} cy={activeJpuPoint.y} r="9" fill="rgba(56,189,248,0.22)" />
              <circle cx={activeJpuPoint.x} cy={activeJpuPoint.y} r="5" fill="#38bdf8" stroke="#0284c7" strokeWidth="2" />
            </g>
          )}

          {/* Invisible hit columns for smooth hover/tap */}
          {activeSeries.map((pt, idx) => {
            const prevX = idx === 0 ? 40 : (activeSeries[idx - 1].x + pt.x) / 2;
            const nextX = idx === activeSeries.length - 1 ? 760 : (pt.x + activeSeries[idx + 1].x) / 2;
            return (
              <rect
                key={`hit-${idx}`}
                x={prevX}
                y="24"
                width={Math.max(12, nextX - prevX)}
                height="226"
                fill="transparent"
                style={{ cursor: 'pointer' }}
                onMouseEnter={() => setHoveredIdx(idx)}
                onClick={() => setHoveredIdx(hoveredIdx === idx ? null : idx)}
              />
            );
          })}
        </svg>
      </div>
    </div>
  );
}

