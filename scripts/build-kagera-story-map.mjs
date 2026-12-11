/**
 * Builds the map for the Kagera War story (/learn/kagera-war) from Natural Earth (public domain):
 * all of Africa plus Arabia and the Levant, so the story can pull back to show other countries (Libya, Mozambique, Saudi Arabia).
 * Same projection and frame as scripts/build-kagera-map.mjs (100 units per degree, origin 29.4°E, 3.9°N),
 * full detail around the war zone, simplified further away.
 * Usage: node scripts/build-kagera-story-map.mjs <folder with ne_50m_admin_0_countries, ne_10m_lakes, ne_10m_rivers_lake_centerlines .geojson>
 * Output: src/data/learn/kagera-story-map.json
 */
import fs from 'node:fs';
import path from 'node:path';

const dir = process.argv[2];
if (!dir) { console.error('Pass the folder that holds the Natural Earth GeoJSON files.'); process.exit(1); }
const read = (f) => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
const B = { lon0: 29.4, lon1: 35.3, lat0: -3.0, lat1: 3.9 };
const K = 100; const W = Math.round((B.lon1 - B.lon0) * K); const H = Math.round((B.lat1 - B.lat0) * K);
const NEAR = { lon0: 25, lon1: 40.5, lat0: -8.5, lat1: 8 }; // full detail here
const near = ([lon, lat]) => lon > NEAR.lon0 && lon < NEAR.lon1 && lat > NEAR.lat0 && lat < NEAR.lat1;
const xy = ([lon, lat]) => [+((lon - B.lon0) * K).toFixed(1), +((B.lat1 - lat) * K).toFixed(1)];
const ringPath = (ring, close = true) => {
  const pts = [];
  for (const c of ring) {
    const p = xy(c); const l = pts[pts.length - 1]; const tol = near(c) ? 0.6 : 7;
    if (!l || Math.abs(l[0] - p[0]) + Math.abs(l[1] - p[1]) > tol) pts.push(p);
  }
  if (pts.length < (close ? 3 : 2)) return '';
  return 'M' + pts.map((p) => p.join(' ')).join('L') + (close ? 'Z' : '');
};
const polys = (g) => (g.type === 'Polygon' ? [g.coordinates] : g.coordinates);
const lines = (g) => (g.type === 'LineString' ? [g.coordinates] : g.coordinates);
const MIDEAST = new Set(['SAU', 'YEM', 'OMN', 'ARE', 'QAT', 'KWT', 'BHR', 'JOR', 'ISR', 'PSE', 'LBN', 'SYR', 'IRQ', 'IRN', 'TUR', 'CYP']);
const NAMES = { COD: 'Zaire', SDS: 'Sudan', SDN: 'Sudan' }; // names as in 1978–79

const out = { width: W, height: H, bounds: B, countries: [], lakes: [], rivers: [], salient: '' };
for (const f of read('ne_50m_admin_0_countries.geojson').features) {
  const id = f.properties.ADM0_A3;
  if (f.properties.CONTINENT !== 'Africa' && !MIDEAST.has(id)) continue;
  const d = polys(f.geometry).map((p) => ringPath(p[0])).join('');
  if (d) out.countries.push({ id, name: NAMES[id] || f.properties.NAME, d });
}
for (const f of read('ne_10m_lakes.geojson').features) {
  const ps = polys(f.geometry);
  const isNear = ps.some((p) => p[0].some(near));
  if (!(isNear && (f.properties.scalerank ?? 9) <= 7) && !(f.properties.scalerank === 0 && ps.some((p) => p[0].some(([lon, lat]) => lon > -20 && lon < 55 && lat > -36 && lat < 38)))) continue;
  out.lakes.push({ name: f.properties.name || '', d: ps.map((p) => ringPath(p[0])).join('') });
}
let kagera = null;
for (const f of read('ne_10m_rivers_lake_centerlines.geojson').features) {
  const n = f.properties.name;
  if (!['Kagera', 'Victoria Nile', 'Albert Nile', 'Semliki'].includes(n)) continue;
  if (n === 'Kagera') kagera = lines(f.geometry).flat();
  out.rivers.push({ name: n, d: lines(f.geometry).map((l) => ringPath(l.filter(near), false)).join('') });
}
const riverPart = kagera.filter((c) => c[0] >= 30.85 && c[0] <= 31.72 && c[1] < -1.0 && c[1] > -1.3);
out.salient = ringPath([[30.85, -1.002], [31.72, -1.002], ...riverPart.slice().reverse()]);
const OUT = 'src/data/learn/kagera-story-map.json';
fs.writeFileSync(OUT, JSON.stringify(out));
console.log(`Wrote ${OUT}: ${out.countries.length} countries, ${out.lakes.length} lakes, ${out.rivers.length} rivers; ${(fs.statSync(OUT).size / 1024).toFixed(0)} KB`);
