/**
 * Real-world WGS-84 geographic projection & Binh Dinh coastal elevation model.
 * Ensures every 3D map marker aligns accurately with actual geography.
 */
export const MAP_ORIGIN = {
  lat: 13.815,
  lon: 109.165,
};

const KM_PER_DEG_LAT = 110.574;
const KM_PER_DEG_LON = 111.32 * Math.cos((MAP_ORIGIN.lat * Math.PI) / 180);
const SCENE_SCALE = 0.165; // 1 km = 0.165 Three.js world units

/**
 * Convert real GPS coordinates (lat, lon) to 3D scene coordinates [x, z].
 * East is +X, North is -Z.
 */
export function latLonToScene(lat, lon) {
  const dxKm = (lon - MAP_ORIGIN.lon) * KM_PER_DEG_LON;
  const dzKm = -(lat - MAP_ORIGIN.lat) * KM_PER_DEG_LAT;
  return [Number((dxKm * SCENE_SCALE).toFixed(3)), Number((dzKm * SCENE_SCALE).toFixed(3))];
}

/**
 * Convert 3D scene coordinates [x, z] back to approximate GPS coordinates.
 */
export function sceneToLatLon(x, z) {
  const lon = MAP_ORIGIN.lon + x / (SCENE_SCALE * KM_PER_DEG_LON);
  const lat = MAP_ORIGIN.lat - z / (SCENE_SCALE * KM_PER_DEG_LAT);
  return { lat: Number(lat.toFixed(4)), lon: Number(lon.toFixed(4)) };
}

/**
 * Procedural topographic height function modeled on Binh Dinh's actual geography:
 * - Western Truong Son / Tay Son highlands
 * - Central An Nhon & Tuy Phuoc alluvial plains
 * - Thi Nai coastal lagoon indentation
 * - Elongated Phuong Mai Peninsula on the east
 * - Quy Nhon crescent bay & Ghenh Rang headland
 * - Hon Kho & Cu Lao Xanh offshore islands
 */
export function getBinhDinhElevation(x, z) {
  const { lat, lon } = sceneToLatLon(x, z);

  // Mainland coastline longitude curve by latitude (real Quy Nhon - Phu Cat coastline)
  let mainlandCoastLon = 109.218;
  if (lat > 13.88) {
    // North of Thi Nai toward Phu Cat / Cat Tien
    mainlandCoastLon = 109.235 - (lat - 13.88) * 0.12;
  } else if (lat >= 13.77) {
    // Thi Nai lagoon & Quy Nhon harbor basin
    mainlandCoastLon = 109.192 + Math.sin(((lat - 13.77) / 0.11) * Math.PI) * 0.024;
  } else if (lat >= 13.72) {
    // Quy Nhon city crescent & Ghenh Rang headland jutting east
    mainlandCoastLon = 109.222 - Math.abs(lat - 13.745) * 0.35;
  } else {
    // South toward Song Cau
    mainlandCoastLon = 109.205 - (13.72 - lat) * 0.15;
  }

  // Mainland elevation
  let height = -0.35; // Seafloor default
  const distInland = mainlandCoastLon - lon;

  if (distInland > 0) {
    const coastalSlope = Math.min(1, distInland / 0.045);
    const westernHighlands = Math.max(0, 109.04 - lon) * 7.2;
    const mountainRidges =
      Math.sin(lat * 42 + lon * 18) * 0.18 +
      Math.cos(lat * 27 - lon * 24) * 0.14 +
      Math.sin(lon * 55) * 0.08;

    // Banh It hill peak (13.866, 109.130)
    const banhItDist = Math.hypot((lat - 13.866) * 1.1, lon - 109.13);
    const banhItHill = Math.exp(-(banhItDist * banhItDist) / 0.0005) * 0.42;

    // Ghenh Rang / Vung Chua coastal mountain (13.744, 109.208)
    const ghenhRangDist = Math.hypot(lat - 13.744, lon - 109.208);
    const ghenhRangHill = Math.exp(-(ghenhRangDist * ghenhRangDist) / 0.0009) * 0.55;

    // Tay Son highland ridge (around 13.90, 108.90)
    const taySonDist = Math.hypot(lat - 13.9, lon - 108.9);
    const taySonPeak = Math.exp(-(taySonDist * taySonDist) / 0.006) * 0.75;

    height =
      0.08 +
      coastalSlope * 0.25 +
      westernHighlands +
      Math.max(0, mountainRidges) * (0.35 + westernHighlands * 0.8) +
      banhItHill +
      ghenhRangHill +
      taySonPeak;
  }

  // Phuong Mai Peninsula (runs ~13.96N down to 13.78N, lon ~109.245 - 109.295)
  if (lat >= 13.772 && lat <= 13.98) {
    const penCenterLon = 109.262 + (13.9 - lat) * 0.12;
    const penHalfWidth = lat > 13.87 ? 0.036 : 0.025;
    const penDist = Math.abs(lon - penCenterLon) / penHalfWidth;
    if (penDist < 1.15) {
      const ridge = Math.max(0, 1 - penDist * penDist);
      const dunesBoost =
        Math.exp(-Math.pow((lat - 13.848) / 0.032, 2)) * 0.42 +
        Math.sin(lat * 80 + lon * 60) * 0.07;
      const eoGioCliff =
        Math.exp(-Math.pow((lat - 13.885) / 0.022, 2)) * 0.34;
      const penHeight = 0.06 + ridge * (0.36 + dunesBoost + eoGioCliff);
      height = Math.max(height, penHeight);
    }
  }

  // Hon Kho Island (13.7671, 109.2922)
  const honKhoDist = Math.hypot(lat - 13.7671, lon - 109.2922);
  if (honKhoDist < 0.022) {
    const islandH = 0.05 + Math.exp(-(honKhoDist * honKhoDist) / 0.00014) * 0.42;
    height = Math.max(height, islandH);
  }

  // Cu Lao Xanh / Nhon Chau Island (13.6158, 109.3506)
  const cuLaoDist = Math.hypot(lat - 13.6158, lon - 109.3506);
  if (cuLaoDist < 0.032) {
    const islandH = 0.06 + Math.exp(-(cuLaoDist * cuLaoDist) / 0.00028) * 0.54;
    height = Math.max(height, islandH);
  }

  return height;
}
