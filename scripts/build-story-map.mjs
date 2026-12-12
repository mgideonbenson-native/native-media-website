/**
 * Builds the base map for an African Intelligence: Learn story from Natural Earth (public domain).
 * Usage: node scripts/build-story-map.mjs <folder with ne_50m_admin_0_countries, ne_10m_lakes, ne_10m_rivers_lake_centerlines .geojson> <preset>
 * (Presets with `hires` also need ne_10m_admin_0_countries.geojson in the folder.)
 * Presets are listed below. Projection: 100 map units per degree, origin at the preset's top-left corner (lon0, lat1).
 * Detail is kept near the story's area and simplified further away, so the camera can pull back to Africa and Europe.
 * (The Kagera War story has its own builder, scripts/build-kagera-story-map.mjs, because of the Kagera Salient outline.)
 */
import fs from 'node:fs';
import path from 'node:path';

const PRESETS = {
  majimaji: {
    out: 'src/data/learn/maji-maji-map.json',
    frame: { lon0: 34.0, lon1: 40.6, lat0: -11.9, lat1: -5.0 },
    near: { lon0: 31.5, lon1: 42, lat0: -13.5, lat1: -3.5 },
    continents: ['Africa', 'Europe'],
    extra: ['SAU', 'YEM', 'OMN', 'ARE', 'QAT', 'KWT', 'BHR', 'JOR', 'ISR', 'PSE', 'LBN', 'SYR', 'IRQ', 'IRN', 'TUR', 'CYP'],
    rivers: ['Rufiji', 'Ruvuma', 'Luwegu', 'Great Ruaha', 'Wami', 'Pangani'],
    exclude: ['RUS', 'ISL', 'NOR', 'SWE', 'FIN', 'FRO', 'SJM'],
  },
  arusha: {
    // The Arusha Declaration story: all of Tanzania in detail, Africa for the opening pull-back.
    out: 'src/data/learn/arusha-map.json',
    frame: { lon0: 28.8, lon1: 41.2, lat0: -12.2, lat1: -0.6 },
    near: { lon0: 28, lon1: 42, lat0: -13, lat1: 0.5 },
    continents: ['Africa'],
    extra: [],
    rivers: ['Kagera', 'Rufiji', 'Ruvuma', 'Great Ruaha', 'Pangani'],
    exclude: [],
  },
  union: {
    // The Union story: the Tanganyika coast, Zanzibar (Unguja) and Pemba in fine detail; Africa and Arabia (Oman) for context.
    out: 'src/data/learn/union-map.json',
    frame: { lon0: 28.8, lon1: 41.2, lat0: -12.2, lat1: -0.6 },
    near: { lon0: 28, lon1: 42, lat0: -13, lat1: 0.5 },
    continents: ['Africa'],
    extra: ['SAU', 'YEM', 'OMN', 'ARE', 'QAT', 'KWT', 'BHR', 'JOR', 'ISR', 'PSE', 'IRQ'],
    rivers: ['Rufiji', 'Pangani', 'Ruvuma'],
    exclude: [],
    // Countries drawn from the 1:10m file (ne_10m_admin_0_countries.geojson) so the islands keep their shape up close.
    hires: ['TZA', 'KEN'],
  },
  liberation: {
    // Dar es Salaam, capital of African liberation: Tanzania and southern Africa (Angola to Mozambique, down to the Cape).
    out: 'src/data/learn/liberation-map.json',
    frame: { lon0: 10.0, lon1: 42.0, lat0: -35.5, lat1: 2.0 },
    near: { lon0: 8, lon1: 44, lat0: -36, lat1: 4 },
    continents: ['Africa'],
    extra: ['SAU', 'YEM', 'OMN'],
    rivers: ['Zambezi', 'Limpopo', 'Ruvuma', 'Rufiji', 'Cunene', 'Orange'],
    exclude: [],
    // Coarser detail near (map units): the frame is large.
    tol: [2.2, 16],
  },
  africa: {
    // The story picker on /learn: the whole of Africa (Tanzania's stories are zoomed into on the page).
    out: 'src/data/learn/africa-map.json',
    frame: { lon0: -19.0, lon1: 53.0, lat0: -35.5, lat1: 38.5 },
    near: { lon0: -20, lon1: 54, lat0: -36, lat1: 39 },
    continents: ['Africa'],
    extra: ['YEM', 'OMN', 'SAU', 'ARE', 'QAT', 'KWT', 'BHR', 'JOR', 'ISR', 'PSE', 'LBN', 'SYR', 'IRQ', 'IRN', 'TUR', 'CYP', 'ESP', 'PRT', 'ITA', 'GRC', 'FRA', 'MLT'],
    rivers: ['Nile', 'Congo', 'Niger', 'Zambezi', 'Kagera', 'Rufiji', 'Ruvuma'],
    exclude: [],
    tol: [4.5, 18],
    lakeRank: 3, // only the larger lakes
    prec: 0, // whole map units (about 1 km) are plenty at this scale
  },
  tanzania: {
    // The story picker on /learn: Tanzania and its neighbours only.
    out: 'src/data/learn/tanzania-map.json',
    frame: { lon0: 28.8, lon1: 41.2, lat0: -12.2, lat1: -0.6 },
    near: { lon0: 28, lon1: 42, lat0: -13, lat1: 0.5 },
    continents: [],
    extra: ['TZA', 'KEN', 'UGA', 'RWA', 'BDI', 'COD', 'ZMB', 'MWI', 'MOZ'],
    rivers: ['Kagera', 'Rufiji', 'Ruvuma', 'Great Ruaha'],
    exclude: [],
    clip: true,
  },
};

const [dir, presetName] = process.argv.slice(2);
const C = PRESETS[presetName];
if (!dir || !C) { console.error(`Usage: node scripts/build-story-map.mjs <geojson folder> <${Object.keys(PRESETS).join('|')}>`); process.exit(1); }
const read = (f) => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
const B = C.frame; const K = 100;
const W = Math.round((B.lon1 - B.lon0) * K); const H = Math.round((B.lat1 - B.lat0) * K);
const N = C.near;
const near = ([lon, lat]) => lon > N.lon0 && lon < N.lon1 && lat > N.lat0 && lat < N.lat1;
const P = C.prec ?? 1; // decimals kept in map units
const xy = ([lon, lat]) => [+((lon - B.lon0) * K).toFixed(P), +((B.lat1 - lat) * K).toFixed(P)];
const ringPath = (ring, close = true) => {
  const pts = [];
  for (const c of ring) { const p = xy(c); const l = pts[pts.length - 1]; const tol = near(c) ? (C.tol ? C.tol[0] : 0.6) : (C.tol ? C.tol[1] : 16); if (!l || Math.abs(l[0] - p[0]) + Math.abs(l[1] - p[1]) > tol) pts.push(p); }
  if (pts.length < (close ? 3 : 2)) return '';
  return 'M' + pts.map((p) => p.join(' ')).join('L') + (close ? 'Z' : '');
};
const polys = (g) => (g.type === 'Polygon' ? [g.coordinates] : g.coordinates);
const lines = (g) => (g.type === 'LineString' ? [g.coordinates] : g.coordinates);

const out = { width: W, height: H, bounds: B, countries: [], lakes: [], rivers: [] };
const extra = new Set(C.extra);
const hires = new Set(C.hires || []);
const fine = hires.size ? Object.fromEntries(read('ne_10m_admin_0_countries.geojson').features.filter((f) => hires.has(f.properties.ADM0_A3)).map((f) => [f.properties.ADM0_A3, f])) : {};
for (const f0 of read('ne_50m_admin_0_countries.geojson').features) {
  const id = f0.properties.ADM0_A3; const f = fine[id] || f0;
  if ((!C.continents.includes(f.properties.CONTINENT) && !extra.has(id)) || (C.exclude || []).includes(id)) continue;
  // keep only the parts of a country that sit in or near Africa and Europe (Russia, France and others have far-flung parts)
  const d = polys(f.geometry).filter((p) => p[0].some(([lon, lat]) => lon > -30 && lon < 62 && lat > -40 && lat < 62)).filter((p) => !C.clip || p[0].some(near)).map((p) => ringPath(p[0])).join('');
  if (d) out.countries.push({ id, name: f.properties.NAME, d });
}
for (const f of read('ne_10m_lakes.geojson').features) {
  const ps = polys(f.geometry);
  const isNear = ps.some((p) => p[0].some(near));
  const big = !C.clip && f.properties.scalerank === 0 && ps.some((p) => p[0].some(([lon, lat]) => lon > -20 && lon < 55 && lat > -36 && lat < 60));
  if (!(isNear && (f.properties.scalerank ?? 9) <= (C.lakeRank ?? 8)) && !big) continue;
  out.lakes.push({ name: f.properties.name || '', d: ps.map((p) => ringPath(p[0])).join('') });
}
for (const f of read('ne_10m_rivers_lake_centerlines.geojson').features) {
  const n = f.properties.name;
  if (!C.rivers.includes(n)) continue;
  const d = lines(f.geometry).map((l) => ringPath(l.filter(near), false)).join('');
  if (d) out.rivers.push({ name: n, d });
}
fs.writeFileSync(C.out, JSON.stringify(out));
console.log(`Wrote ${C.out} (${W}×${H}): ${out.countries.length} countries, ${out.lakes.length} lakes, ${out.rivers.length} rivers; ${(fs.statSync(C.out).size / 1024).toFixed(0)} KB`);
