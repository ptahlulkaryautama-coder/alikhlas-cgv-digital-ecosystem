/**
 * qibla.js — Exact spherical trigonometry helpers for Qibla direction.
 * All geolocation computations run strictly client-side in the browser.
 */

export const KAABA_COORDS = {
  lat: 21.422487,
  lng: 39.826206,
};

export const QIBLA_PRESETS = [
  {
    id: 'al-ikhlas',
    label: 'Masjid Al Ikhlas CGV',
    area: 'Tembesi, Batam',
    lat: 1.0456,
    lng: 103.9896,
  },
  {
    id: 'batam-centre',
    label: 'Batam Centre',
    area: 'Batam, Kepri',
    lat: 1.1301,
    lng: 104.0529,
  },
  {
    id: 'jakarta',
    label: 'Jakarta Pusat',
    area: 'DKI Jakarta',
    lat: -6.1754,
    lng: 106.8272,
  },
  {
    id: 'singapura',
    label: 'Singapura',
    area: 'Singapore',
    lat: 1.3521,
    lng: 103.8198,
  },
];

const toRad = (deg) => (deg * Math.PI) / 180;
const toDeg = (rad) => (rad * 180) / Math.PI;

/**
 * Returns the clockwise azimuth from true North (0°–360°) toward the Ka'bah.
 */
export function calculateQiblaBearing(lat, lng) {
  const phi1 = toRad(Number(lat));
  const phi2 = toRad(KAABA_COORDS.lat);
  const deltaLambda = toRad(KAABA_COORDS.lng - Number(lng));

  const y = Math.sin(deltaLambda);
  const x = Math.cos(phi1) * Math.tan(phi2) - Math.sin(phi1) * Math.cos(deltaLambda);
  const bearing = toDeg(Math.atan2(y, x));
  return (bearing + 360) % 360;
}

/**
 * Returns great-circle distance from (lat, lng) to the Ka'bah in kilometers.
 */
export function calculateDistanceToKaabaKm(lat, lng) {
  const earthRadiusKm = 6371;
  const phi1 = toRad(Number(lat));
  const phi2 = toRad(KAABA_COORDS.lat);
  const dPhi = toRad(KAABA_COORDS.lat - Number(lat));
  const dLambda = toRad(KAABA_COORDS.lng - Number(lng));

  const a =
    Math.sin(dPhi / 2) ** 2 +
    Math.cos(phi1) * Math.cos(phi2) * Math.sin(dLambda / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return earthRadiusKm * c;
}

/**
 * Shortest signed angular delta in [-180, 180] from fromDeg to toDeg.
 */
export function shortestAngleDelta(fromDeg, toDeg) {
  return ((((Number(toDeg) - Number(fromDeg)) % 360) + 540) % 360) - 180;
}

/**
 * Human-readable Indonesian cardinal direction for a bearing in [0, 360).
 */
export function getCardinalDirectionId(bearing) {
  const norm = ((Number(bearing) % 360) + 360) % 360;
  const dirs = [
    'Utara (N)',
    'Utara–Timur Laut (NNE)',
    'Timur Laut (NE)',
    'Timur–Timur Laut (ENE)',
    'Timur (E)',
    'Timur–Tenggara (ESE)',
    'Tenggara (SE)',
    'Selatan–Tenggara (SSE)',
    'Selatan (S)',
    'Selatan–Barat Daya (SSW)',
    'Barat Daya (SW)',
    'Barat–Barat Daya (WSW)',
    'Barat (W)',
    'Barat–Barat Laut (WNW)',
    'Barat Laut (NW)',
    'Utara–Barat Laut (NNW)',
  ];
  return dirs[Math.round(norm / 22.5) % 16];
}
