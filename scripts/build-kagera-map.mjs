/**
 * Builds the base map for the Kagera War learning experience from Natural Earth (public domain).
 * Usage: node scripts/build-kagera-map.mjs <folder with ne_50m_admin_0_countries, ne_10m_lakes, ne_10m_rivers_lake_centerlines .geojson> [margin in degrees] [output file]
 * Output: SVG path strings in a 590 × 690 frame. Default output src/data/learn/kagera-map.json (margin 0.6°).
 * The story uses a wider margin so the map fills wide and tall screens: `... 3.2 src/data/learn/kagera-story-map.json`.
 */
import fs from 'node:fs';
import path from 'node:path';

const dir = process.argv[2];
if (!dir) { console.error('Pass the folder that holds the Natural Earth GeoJSON files.'); process.exit(1); }
const read = (f) => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));

const B = { lon0: 29.4, lon1: 35.3, lat0: -3.0, lat1: 3.9 };
const K = 100; const W = Math.round((B.lon1 - B.lon0) * K); const H = Math.round((B.lat1 - B.lat0) * K);
const PAD = Number(process.argv[3] || 0.6); // how far beyond the frame to keep land and water
const OUT = process.argv[4] || 'src/data/learn/kagera-map.json';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const xy = ([lon, lat], clampIt = true) => {
  if (clampIt) { lon = clamp(lon, B.lon0 - PAD, B.lon1 + PAD); lat = clamp(lat, B.lat0 - PAD, B.lat1 + PAD); }
  return [+((lon - B.lon0) * K).toFixed(1), +((B.lat1 - lat) * K).toFixed(1)];
};
const ringPath = (ring, close = true) => {
  const pts = [];
  for (const c of ring) { const p = xy(c); const l = pts[pts.length - 1]; if (!l || Math.abs(l[0] - p[0]) + Math.abs(l[1] - p[1]) > 0.6) pts.push(p); }
  if (pts.length < 2) return '';
  return 'M' + pts.map((p) => p.join(' ')).join('L') + (close ? 'Z' : '');
};
const inBox = (c, m = 1) => c[0] > B.lon0 - m && c[0] < B.lon1 + m && c[1] > B.lat0 - m && c[1] < B.lat1 + m;
const polys = (g) => (g.type === 'Polygon' ? [g.coordinates] : g.coordinates);
const lines = (g) => (g.type === 'LineString' ? [g.coordinates] : g.coordinates);

const countries = read('ne_50m_admin_0_countries.geojson');
const want = { UGA: 'Uganda', TZA: 'Tanzania', KEN: 'Kenya', RWA: 'Rwanda', BDI: 'Burundi', COD: 'Zaire', SDS: 'Sudan', ...(PAD > 1 ? { ETH: 'Ethiopia', CAF: 'Central African Republic', SOM: 'Somalia', ZMB: 'Zambia', MWI: 'Malawi', MOZ: 'Mozambique' } : {}) };
const out = { width: W, height: H, bounds: B, countries: [], lakes: [], rivers: [], salient: '' };
for (const f of countries.features) {
  const id = f.properties.ADM0_A3;
  if (!want[id]) continue;
  const d = polys(f.geometry).filter((p) => p[0].some((c) => inBox(c, PAD + 0.4))).map((p) => ringPath(p[0])).join('');
  out.countries.push({ id, name: want[id], d });
}
const lakes = read('ne_10m_lakes.geojson');
for (const f of lakes.features) {
  if (!polys(f.geometry).some((p) => p[0].some((c) => inBox(c, PAD > 1 ? PAD : 0)))) continue;
  if ((f.properties.scalerank ?? 9) > 7) continue;
  const d = polys(f.geometry).map((p) => ringPath(p[0])).join('');
  out.lakes.push({ name: f.properties.name || '', d });
}
const rivers = read('ne_10m_rivers_lake_centerlines.geojson');
const riverNames = ['Kagera', 'Victoria Nile', 'Albert Nile', 'Semliki'];
let kagera = null;
for (const f of rivers.features) {
  const n = f.properties.name;
  if (!riverNames.includes(n)) continue;
  if (n === 'Kagera') kagera = lines(f.geometry).flat();
  out.rivers.push({ name: n, d: lines(f.geometry).map((l) => ringPath(l.filter((c) => inBox(c, PAD > 1 ? PAD : 0.3)), false)).join('') });
}
// Kagera Salient (approximate): the land between the 1°S border and the Kagera River, east of where the river leaves the border.
const riverPart = kagera.filter((c) => c[0] >= 30.85 && c[0] <= 31.72 && c[1] < -1.0 && c[1] > -1.3);
const border = [[30.85, -1.002], [31.72, -1.002]];
out.salient = ringPath([...border, ...riverPart.slice().reverse()], true);
fs.mkdirSync('src/data/learn', { recursive: true });
fs.writeFileSync(OUT, JSON.stringify(out));
console.log(`Wrote ${OUT} (${W}×${H}, margin ${PAD}°); ${out.countries.length} countries, ${out.lakes.length} lakes, ${out.rivers.length} rivers; ${(fs.statSync(OUT).size / 1024).toFixed(0)} KB`);
