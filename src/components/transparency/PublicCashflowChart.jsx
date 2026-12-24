import React, { useState } from 'react';
import Container from '../common/Container.jsx';

export default function PublicCashflowChart() {
  const hasJpuData = false;
  const [scaleMode, setScaleMode] = useState('dual'); // 'dual' (zoomed 8-18jt) | 'absolute' (0-25jt)
  const [showKasMasjid, setShowKasMasjid] = useState(true);
  const [showJpu, setShowJpu] = useState(hasJpuData);
  const [hoveredPoint, setHoveredPoint] = useState(null);

  // Line 1: Kas Operasional Masjid (Per 30 November 2026)
  // Zoomed axis (dual): 8M -> 18M (y: 230 -> 40)
  // Absolute axis: 0 -> 25M (y: 240 -> 35)
  const rawKasMasjid = [
    { label: '01 Nov (Awal)', date: '01 Nov', fund: 'Kas Masjid', valueNum: 14145545, valueStr: 'Rp 14.145.545', x: 60, yDual: 113.2, yAbs: 124.0 },
    { label: '01 Nov (Kajian & Dhuha)', date: '01 Nov', fund: 'Kas Masjid', valueNum: 13695545, valueStr: 'Rp 13.695.545', x: 90, yDual: 121.8, yAbs: 127.7 },
    { label: '06 Nov (Infaq Jumat & QRIS)', date: '06 Nov', fund: 'Kas Masjid', valueNum: 15371545, valueStr: 'Rp 15.371.545', x: 195, yDual: 89.9, yAbs: 114.0 },
    { label: '13 Nov (Infaq Jumat & Kencleng)', date: '13 Nov', fund: 'Kas Masjid', valueNum: 16903545, valueStr: 'Rp 16.903.545', x: 355, yDual: 60.8, yAbs: 101.4 },
    { label: '15 Nov (Goro & Tahsin)', date: '15 Nov', fund: 'Kas Masjid', valueNum: 15799230, valueStr: 'Rp 15.799.230', x: 405, yDual: 81.8, yAbs: 110.4 },
    { label: '18 Nov (Listrik & Wifi)', date: '18 Nov', fund: 'Kas Masjid', valueNum: 13620230, valueStr: 'Rp 13.620.230', x: 470, yDual: 123.2, yAbs: 128.3 },
    { label: '20 Nov (Infaq Jumat & QRIS)', date: '20 Nov', fund: 'Kas Masjid', valueNum: 14985230, valueStr: 'Rp 14.985.230', x: 515, yDual: 97.3, yAbs: 117.1 },
    { label: '22 Nov (Kajian Ummahat)', date: '22 Nov', fund: 'Kas Masjid', valueNum: 14835230, valueStr: 'Rp 14.835.230', x: 560, yDual: 100.1, yAbs: 118.4 },
    { label: '28 Nov (Infaq & Tahsin)', date: '28 Nov', fund: 'Kas Masjid', valueNum: 16261860, valueStr: 'Rp 16.261.860', x: 685, yDual: 73.0, yAbs: 106.7 },
    { label: '29 Nov (Bisyaroh Imam Utama)', date: '29 Nov', fund: 'Kas Masjid', valueNum: 10461860, valueStr: 'Rp 10.461.860', x: 715, yDual: 183.2, yAbs: 154.2 },
    { label: '30 Nov (Saldo Akhir Kas)', date: '30 Nov', fund: 'Kas Masjid', valueNum: 9409860, valueStr: 'Rp 9.409.860', x: 740, yDual: 203.2, yAbs: 162.8, featured: true },
  ];

  // Line 2: Dana Sosial - Jumat Peduli Umat (JPU November 2026 belum dirilis)
  const rawJpu = [];

  const pointsKasMasjid = rawKasMasjid.map(p => ({ ...p, y: scaleMode === 'dual' ? p.yDual : p.yAbs }));
  const pointsJpu = rawJpu.map(p => ({ ...p, y: scaleMode === 'dual' ? p.yDual : p.yAbs }));

  const pathDKas = `M ${pointsKasMasjid[0].x} ${pointsKasMasjid[0].y} ` + pointsKasMasjid.slice(1).map(p => `L ${p.x} ${p.y}`).join(' ');
  const fillDKas = `${pathDKas} L ${pointsKasMasjid[pointsKasMasjid.length - 1].x} 240 L ${pointsKasMasjid[0].x} 240 Z`;

  const pathDJpu = pointsJpu.length > 0 ? `M ${pointsJpu[0].x} ${pointsJpu[0].y} ` + pointsJpu.slice(1).map(p => `L ${p.x} ${p.y}`).join(' ') : '';
  const fillDJpu = pointsJpu.length > 0 ? `${pathDJpu} L ${pointsJpu[pointsJpu.length - 1].x} 240 L ${pointsJpu[0].x} 240 Z` : '';

  const xDateLabels = [
    { label: '01 Nov', x: 60 },
    { label: '06 Nov', x: 195 },
    { label: '13 Nov', x: 355 },
    { label: '18 Nov', x: 470 },
    { label: '22 Nov', x: 560 },
    { label: '30 Nov', x: 740 },
  ];

  return (
    <section className="public-chart-section" aria-labelledby="chart-heading">
      <Container>
        <div className="public-chart-container">
          <div className="public-chart-top">
            <div>
              <div className="transparency-hero-label" style={{ color: '#c9a55a', marginBottom: '6px' }}>
                <span className="fin-line" style={{ background: '#c9a55a' }}></span> PERJALANAN ARUS KAS MASJID
              </div>
              <h3 id="chart-heading" className="public-chart-title">
                Grafik Saldo Harian: Kas Masjid (November 2026)
              </h3>
              <p className="public-chart-desc">
                {scaleMode === 'dual'
                  ? 'Mode Skala Fokus (Rp 8 – 18 Juta): Pergerakan saldo Kas Masjid selama November 2026 ditampilkan lebih detail.'
                  : 'Mode Skala Absolut: Ditampilkan dalam sumbu perbandingan nominal mutlak (Rp 0 – 25 Juta).'}
              </p>
            </div>

            {/* Total Balance Badges */}
            <div className="public-chart-badges-container">
              <div className="public-chart-stat-badge" style={{ borderLeft: '3px solid #c9a55a' }}>
                <span className="badge-kicker">KAS MASJID (30 NOV)</span>
                <strong className="badge-val" style={{ color: '#c9a55a' }}>Rp 9.409.860</strong>
                <span className="badge-growth">Operasional &amp; Bisyaroh</span>
              </div>
              <div className="public-chart-stat-badge" style={{ borderLeft: '3px solid #06b6d4' }}>
                <span className="badge-kicker">DANA JPU (PER 31 OKT)</span>
                <strong className="badge-val" style={{ color: '#38bdf8' }}>Rp 5.050.000</strong>
                <span className="badge-growth">Menunggu rilis JPU Nov</span>
              </div>
            </div>
          </div>

          {/* Interactive Legend, Filter & Scale Mode Controls */}
          <div className="public-chart-controls-bar" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', padding: '12px 18px', background: 'rgba(255,255,255,0.04)', borderRadius: '10px', marginBottom: '16px', border: '1px solid rgba(255,255,255,0.08)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              {/* Scale mode toggle button */}
              <div style={{ display: 'flex', background: 'rgba(0,0,0,0.25)', borderRadius: '20px', padding: '2px', border: '1px solid rgba(255,255,255,0.1)' }}>
                <button
                  type="button"
                  onClick={() => setScaleMode('dual')}
                  style={{
                    padding: '5px 12px',
                    borderRadius: '16px',
                    border: 'none',
                    background: scaleMode === 'dual' ? 'rgba(201, 165, 90, 0.3)' : 'transparent',
                    color: scaleMode === 'dual' ? '#F3E3B6' : 'rgba(255,255,255,0.5)',
                    fontSize: '11.5px',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                  title="Tampilkan fluktuasi saldo Kas Masjid secara lebih detail (8–18 jt)"
                >
                  ⚖️ Skala Fokus (8–18 jt)
                </button>
                <button
                  type="button"
                  onClick={() => setScaleMode('absolute')}
                  style={{
                    padding: '5px 12px',
                    borderRadius: '16px',
                    border: 'none',
                    background: scaleMode === 'absolute' ? 'rgba(201, 165, 90, 0.3)' : 'transparent',
                    color: scaleMode === 'absolute' ? '#F3E3B6' : 'rgba(255,255,255,0.5)',
                    fontSize: '11.5px',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                  title="Tampilkan perbandingan nominal rupiah langsung (0 - 25 jt)"
                >
                  📊 Skala Absolut (0–25 jt)
                </button>
              </div>

              <span style={{ color: 'rgba(255,255,255,0.2)' }}>|</span>

              <button
                type="button"
                onClick={() => setShowKasMasjid(!showKasMasjid)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: showKasMasjid ? 'rgba(201, 165, 90, 0.15)' : 'rgba(255,255,255,0.05)',
                  border: showKasMasjid ? '1px solid #c9a55a' : '1px solid rgba(255,255,255,0.15)',
                  color: showKasMasjid ? '#F3E3B6' : 'rgba(255,255,255,0.4)',
                  padding: '5px 12px',
                  borderRadius: '16px',
                  cursor: 'pointer',
                  fontSize: '12px',
                  fontWeight: 600,
                }}
              >
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#c9a55a' }}></span>
                Kas Masjid {showKasMasjid ? '✓' : '—'}
              </button>
              <span
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px dashed rgba(6, 182, 212, 0.35)',
                  color: 'rgba(103, 232, 249, 0.7)',
                  padding: '5px 12px',
                  borderRadius: '16px',
                  fontSize: '12px',
                  fontWeight: 600,
                }}
                title="Laporan Dana Sosial JPU November 2026 belum dirilis oleh Bendahara"
              >
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#06b6d4', opacity: 0.6 }}></span>
                Dana JPU (Nov: Menunggu Rilis)
              </span>
            </div>

            {hoveredPoint ? (
              <div style={{ fontSize: '12px', color: '#FFFFFF', background: 'rgba(0,0,0,0.45)', padding: '4px 12px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.2)' }}>
                <strong>{hoveredPoint.fund}</strong> ({hoveredPoint.date}): <span style={{ color: hoveredPoint.fund === 'Kas Masjid' ? '#c9a55a' : '#38bdf8', fontWeight: 700 }}>{hoveredPoint.valueStr}</span>
              </div>
            ) : (
              <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.45)' }}>
                {scaleMode === 'dual' ? '💡 Sumbu kiri (Emas): Kas Masjid (Rp 8 – 18 Jt)' : '💡 Sumbu kiri: Skala nominal 0 - 25 Jt'}
              </div>
            )}
          </div>

          <div className="public-svg-chart-wrapper">
            <svg viewBox="0 0 800 270" className="public-svg-chart" width="100%" height="auto" aria-label="Grafik pergerakan saldo kas harian">
              <defs>
                <linearGradient id="kasChartGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#c9a55a" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#c9a55a" stopOpacity="0.0" />
                </linearGradient>
                <linearGradient id="jpuChartGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.20" />
                  <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.0" />
                </linearGradient>
                <filter id="glowGold" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="2.5" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
                <filter id="glowCyan" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="2.5" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Horizontal Grid lines */}
              {[230, 182.5, 135, 87.5, 40].map((y, idx) => (
                <line
                  key={idx}
                  x1="55"
                  y1={y}
                  x2="745"
                  y2={y}
                  stroke="rgba(255, 255, 255, 0.08)"
                  strokeDasharray="4,4"
                  strokeWidth="1"
                />
              ))}

              {/* Y-Axis Value Labels (Left = Kas Masjid in Gold) */}
              {scaleMode === 'dual' ? (
                <>
                  {[
                    { label: 'Rp 8 jt', y: 230 },
                    { label: 'Rp 10,5 jt', y: 182.5 },
                    { label: 'Rp 13 jt', y: 135 },
                    { label: 'Rp 15,5 jt', y: 87.5 },
                    { label: 'Rp 18 jt', y: 40 },
                  ].map((item, idx) => (
                    <text
                      key={`left-${idx}`}
                      x="10"
                      y={item.y + 4}
                      fontSize="9.5"
                      fill="#F3E3B6"
                      fontFamily="sans-serif"
                    >
                      {item.label}
                    </text>
                  ))}

                  {/* Y-Axis Value Labels (Right = JPU in Cyan when JPU data is available) */}
                  {hasJpuData && [
                    { label: 'Rp 1,0 jt', y: 230 },
                    { label: 'Rp 2,4 jt', y: 182.5 },
                    { label: 'Rp 3,8 jt', y: 135 },
                    { label: 'Rp 5,1 jt', y: 87.5 },
                    { label: 'Rp 6,5 jt', y: 40 },
                  ].map((item, idx) => (
                    <text
                      key={`right-${idx}`}
                      x="795"
                      y={item.y + 4}
                      fontSize="9.5"
                      fill="#67e8f9"
                      textAnchor="end"
                      fontFamily="sans-serif"
                    >
                      {item.label}
                    </text>
                  ))}
                </>
              ) : (
                [
                  { label: 'Rp 0', y: 240 },
                  { label: 'Rp 5 jt', y: 199 },
                  { label: 'Rp 10 jt', y: 158 },
                  { label: 'Rp 15 jt', y: 117 },
                  { label: 'Rp 20 jt', y: 76 },
                  { label: 'Rp 25 jt', y: 35 },
                ].map((item, idx) => (
                  <text
                    key={`abs-${idx}`}
                    x="10"
                    y={item.y + 4}
                    fontSize="9.5"
                    fill="rgba(255, 255, 255, 0.45)"
                    fontFamily="sans-serif"
                  >
                    {item.label}
                  </text>
                ))
              )}

              {/* ── LINE 1: KAS OPERASIONAL MASJID ── */}
              {showKasMasjid && (
                <>
                  <path d={fillDKas} fill="url(#kasChartGradient)" />
                  <path
                    d={pathDKas}
                    fill="none"
                    stroke="#c9a55a"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    filter="url(#glowGold)"
                  />
                  {pointsKasMasjid.map((p, idx) => (
                    <g
                      key={`kas-${idx}`}
                      className="chart-node-group"
                      onMouseEnter={() => setHoveredPoint(p)}
                      onMouseLeave={() => setHoveredPoint(null)}
                      style={{ cursor: 'pointer' }}
                    >
                      <circle
                        cx={p.x}
                        cy={p.y}
                        r={p.featured ? "6" : "4"}
                        fill={p.featured ? "#c9a55a" : "#0c2b1d"}
                        stroke={p.featured ? "#FFFFFF" : "#c9a55a"}
                        strokeWidth="2.2"
                      />
                      {p.featured && (
                        <>
                          <circle
                            cx={p.x}
                            cy={p.y}
                            r="11"
                            fill="none"
                            stroke="#c9a55a"
                            strokeWidth="1.2"
                            opacity="0.6"
                          />
                          <text
                            x={p.x - 10}
                            y={p.y - 12}
                            fontSize="11.5"
                            fontWeight="800"
                            fill="#F3E3B6"
                            fontFamily="sans-serif"
                            textAnchor="end"
                          >
                            Kas: {p.valueStr}
                          </text>
                        </>
                      )}
                    </g>
                  ))}
                </>
              )}

              {/* ── LINE 2: DANA SOSIAL JPU ── */}
              {hasJpuData && showJpu && pointsJpu.length > 0 && (
                <>
                  <path d={fillDJpu} fill="url(#jpuChartGradient)" />
                  <path
                    d={pathDJpu}
                    fill="none"
                    stroke="#06b6d4"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    filter="url(#glowCyan)"
                  />
                  {pointsJpu.map((p, idx) => (
                    <g
                      key={`jpu-${idx}`}
                      className="chart-node-group"
                      onMouseEnter={() => setHoveredPoint(p)}
                      onMouseLeave={() => setHoveredPoint(null)}
                      style={{ cursor: 'pointer' }}
                    >
                      <circle
                        cx={p.x}
                        cy={p.y}
                        r={p.featured ? "5.5" : "3.8"}
                        fill={p.featured ? "#06b6d4" : "#083344"}
                        stroke={p.featured ? "#FFFFFF" : "#38bdf8"}
                        strokeWidth="2"
                      />
                      {p.featured && (
                        <>
                          <circle
                            cx={p.x}
                            cy={p.y}
                            r="10"
                            fill="none"
                            stroke="#06b6d4"
                            strokeWidth="1.2"
                            opacity="0.6"
                          />
                          <text
                            x={p.x - 10}
                            y={scaleMode === 'dual' ? p.y - 12 : p.y + 18}
                            fontSize="11"
                            fontWeight="800"
                            fill="#67e8f9"
                            fontFamily="sans-serif"
                            textAnchor="end"
                          >
                            JPU: {p.valueStr}
                          </text>
                        </>
                      )}
                    </g>
                  ))}
                </>
              )}

              {/* X axis labels */}
              {xDateLabels.map((item, idx) => (
                <text
                  key={idx}
                  x={item.x}
                  y="260"
                  fontSize="10"
                  fill="rgba(255, 255, 255, 0.6)"
                  textAnchor="middle"
                  fontFamily="sans-serif"
                  fontWeight="600"
                >
                  {item.label}
                </text>
              ))}
            </svg>
          </div>
        </div>
      </Container>
    </section>
  );
}


