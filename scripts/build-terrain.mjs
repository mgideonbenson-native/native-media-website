/**
 * Builds an elevation grid for a 3D Learn story from AWS Terrain Tiles (Terrarium PNG format, from Mapzen).
 * Data sources behind the tiles include SRTM (NASA, public domain); credit: "Terrain Tiles: Mapzen / AWS Open Data".
 * Usage: node scripts/build-terrain.mjs <lon0> <lon1> <lat0> <lat1> <zoom> <step°> <out.bin> <tile cache folder>
 * Optional 9th argument: a Natural Earth countries GeoJSON. Cells outside every country are marked as sea.
 * Output: little-endian uint16, rows from north (lat1) to south, columns from west (lon0) to east. 0 = sea; any other value is
 * land at (value − 200) metres, so land below sea level (the Danakil Depression) stays land. A JSON summary is printed.
 * The Battle of Adwa story uses:
 *   node scripts/build-terrain.mjs 36.0 42.5 8.5 16.2 8 0.02 public/learn/adwa/region.bin <cache> <ne_10m_admin_0_countries.geojson>
 *   node scripts/build-terrain.mjs 38.66 39.14 13.94 14.42 12 0.0016 public/learn/adwa/battle.bin <cache> <ne_10m_admin_0_countries.geojson>
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const [lon0, lon1, lat0, lat1, z, step] = process.argv.slice(2, 8).map(Number);
const [out, cacheDir, landFile] = process.argv.slice(8, 11);
if (!out || !cacheDir) { console.error('Usage: node scripts/build-terrain.mjs <lon0> <lon1> <lat0> <lat1> <zoom> <step> <out.bin> <cache>'); process.exit(1); }
fs.mkdirSync(cacheDir, { recursive: true });
fs.mkdirSync(path.dirname(out), { recursive: true });

const n = 2 ** z;
const tx = (lon) => ((lon + 180) / 360) * n;
const ty = (lat) => { const r = (lat * Math.PI) / 180; return ((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * n; };
const tiles = new Map();
const getTile = async (x, y) => {
  const k = `${x}_${y}`;
  if (!tiles.has(k)) {
    const f = path.join(cacheDir, `${z}_${k}.png`);
    if (!fs.existsSync(f)) {
      const res = await fetch(`https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${z}/${x}/${y}.png`);
      if (!res.ok) throw new Error(`tile ${z}/${x}/${y}: HTTP ${res.status}`);
      fs.writeFileSync(f, Buffer.from(await res.arrayBuffer()));
    }
    const { data, info } = await sharp(f).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    tiles.set(k, { data, w: info.width });
  }
  return tiles.get(k);
};
const elev = async (lon, lat) => {
  const fx = tx(lon), fy = ty(lat); const x = Math.floor(fx), y = Math.floor(fy);
  const t = await getTile(x, y); const px = Math.min(255, Math.floor((fx - x) * 256)), py = Math.min(255, Math.floor((fy - y) * 256));
  const i = (py * t.w + px) * 3; return t.data[i] * 256 + t.data[i + 1] + t.data[i + 2] / 256 - 32768;
};

// land mask from country outlines (optional)
const polys = [];
if (landFile) {
  for (const f of JSON.parse(fs.readFileSync(landFile, 'utf8')).features) {
    const g = f.geometry; const list = g.type === 'Polygon' ? [g.coordinates] : g.coordinates;
    for (const p of list) { const r = p[0]; let a = 180, b = -180, c = 90, d = -90; for (const [x, y] of r) { a = Math.min(a, x); b = Math.max(b, x); c = Math.min(c, y); d = Math.max(d, y); } if (b >= lon0 - 1 && a <= lon1 + 1 && d >= lat0 - 1 && c <= lat1 + 1) polys.push({ r, a, b, c, d }); }
  }
}
const onLand = (x, y) => {
  if (!landFile) return true;
  for (const p of polys) { if (x < p.a || x > p.b || y < p.c || y > p.d) continue; let inside = false; const r = p.r; for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const [xi, yi] = r[i], [xj, yj] = r[j]; if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside; } if (inside) return true; }
  return false;
};
const nx = Math.round((lon1 - lon0) / step) + 1; const ny = Math.round((lat1 - lat0) / step) + 1;
const vals = new Uint16Array(nx * ny);
for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
  const lon = lon0 + i * step, lat = lat1 - j * step;
  vals[j * nx + i] = onLand(lon, lat) ? Math.max(1, Math.min(65535, Math.round(await elev(lon, lat)) + 200)) : 0;
}
fs.writeFileSync(out, Buffer.from(vals.buffer));
let mn = Infinity, mx = -Infinity, sea = 0; for (const v of vals) { if (!v) { sea++; continue; } if (v - 200 < mn) mn = v - 200; if (v - 200 > mx) mx = v - 200; }
console.log(JSON.stringify({ lon0, lon1, lat0, lat1, nx, ny, step, landMin: mn, landMax: mx, seaCells: sea, kb: Math.round(fs.statSync(out).size / 1024) }));
