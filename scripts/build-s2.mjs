/**
 * Cuts a close-up colour image for a 3D Learn story from Sentinel-2 cloudless 2016 by EOX (s2maps.eu), licensed CC BY 4.0.
 * Credit: "Sentinel-2 cloudless – https://s2maps.eu by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2016)".
 * The 2016 layer is used because later years are licensed for non-commercial use only. Sentinel-2 pixels are 10 m.
 * Usage: node scripts/build-s2.mjs <lon0> <lon1> <lat0> <lat1> <zoom> <out width px> <out.jpg> <tile cache folder>
 * Output is in plain longitude/latitude (equirectangular), like the terrain grids, so it drapes straight onto them.
 * The Great Zimbabwe story uses: node scripts/build-s2.mjs 30.905 30.965 -20.295 -20.245 15 1600 public/learn/great-zimbabwe/site.jpg <cache>
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const [lon0, lon1, lat0, lat1, z, W] = process.argv.slice(2, 8).map(Number);
const [out, cache] = process.argv.slice(8, 10);
if (!out || !cache) { console.error('Usage: node scripts/build-s2.mjs <lon0> <lon1> <lat0> <lat1> <zoom> <width> <out.jpg> <cache>'); process.exit(1); }
fs.mkdirSync(cache, { recursive: true });
const n = 2 ** z;
const tx = (lon) => ((lon + 180) / 360) * n;
const ty = (lat) => { const r = (lat * Math.PI) / 180; return ((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * n; };
const tiles = new Map();
const tile = async (x, y) => {
  const k = `${x}_${y}`;
  if (!tiles.has(k)) {
    const f = path.join(cache, `s2_${z}_${k}.jpg`);
    if (!fs.existsSync(f)) {
      const res = await fetch(`https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/GoogleMapsCompatible/${z}/${y}/${x}.jpg`);
      if (!res.ok) throw new Error(`tile ${z}/${y}/${x}: HTTP ${res.status}`);
      fs.writeFileSync(f, Buffer.from(await res.arrayBuffer()));
    }
    const { data } = await sharp(f).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    tiles.set(k, data);
  }
  return tiles.get(k);
};
const H = Math.round((W * (lat1 - lat0)) / ((lon1 - lon0) * Math.cos((((lat0 + lat1) / 2) * Math.PI) / 180)));
const img = Buffer.alloc(W * H * 3);
for (let j = 0; j < H; j++) {
  const lat = lat1 - ((j + 0.5) / H) * (lat1 - lat0); const fy = ty(lat) * 256;
  for (let i = 0; i < W; i++) {
    const lon = lon0 + ((i + 0.5) / W) * (lon1 - lon0); const fx = tx(lon) * 256;
    const x = Math.floor(fx / 256), y = Math.floor(fy / 256); const d = await tile(x, y);
    const px = Math.min(255, Math.floor(fx - x * 256)), py = Math.min(255, Math.floor(fy - y * 256)); const s = (py * 256 + px) * 3, o = (j * W + i) * 3;
    img[o] = d[s]; img[o + 1] = d[s + 1]; img[o + 2] = d[s + 2];
  }
}
const info = await sharp(img, { raw: { width: W, height: H, channels: 3 } }).modulate({ saturation: 1.05 }).jpeg({ quality: 82, mozjpeg: true }).toFile(out);
console.log(JSON.stringify({ out, width: W, height: H, kb: Math.round(info.size / 1024) }));
