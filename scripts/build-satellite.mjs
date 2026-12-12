/**
 * Cuts a colour image for a 3D Learn story from NASA Blue Marble Next Generation (public domain; credit "NASA Earth Observatory").
 * Source tiles: 21600×21600 JPEGs, 240 px per degree, e.g. world.200408.3x21600x21600.B1.jpg (lon −90..0, lat 90..0)
 * and .C1.jpg (lon 0..90, lat 90..0), from https://assets.science.nasa.gov/content/dam/science/esd/eo/images/bmng/bmng-base/
 * Usage: node scripts/build-satellite.mjs <lon0> <lon1> <lat0> <lat1> <out width px> <out.jpg> <tile folder>
 * Tiles are named <letter><row>.jpg in the folder (A1 = lon −180..−90, B1 = −90..0, C1 = 0..90, D1 = 90..180; row 1 = north, 2 = south).
 * The Mansa Musa story uses: node scripts/build-satellite.mjs -18 41 9 32 4096 public/learn/mansa-musa/region.jpg <tiles>
 */
import path from 'node:path';
import sharp from 'sharp';

const [lon0, lon1, lat0, lat1, W] = process.argv.slice(2, 7).map(Number);
const [out, dir] = process.argv.slice(7, 9);
const PPD = 240, T = 21600;
const parts = [];
for (let c = 0; c < 4; c++) for (let r = 0; r < 2; r++) {
  const tl0 = -180 + c * 90, tl1 = tl0 + 90, ta1 = 90 - r * 90, ta0 = ta1 - 90;
  const a0 = Math.max(lon0, tl0), a1 = Math.min(lon1, tl1), b0 = Math.max(lat0, ta0), b1 = Math.min(lat1, ta1);
  if (a0 >= a1 || b0 >= b1) continue;
  const left = Math.round((a0 - tl0) * PPD), top = Math.round((ta1 - b1) * PPD), width = Math.round((a1 - a0) * PPD), height = Math.round((b1 - b0) * PPD);
  const buf = await sharp(path.join(dir, `${'ABCD'[c]}${r + 1}.jpg`), { limitInputPixels: false }).extract({ left: Math.min(left, T - width), top, width, height }).raw().toBuffer();
  parts.push({ input: buf, raw: { width, height, channels: 3 }, left: Math.round((a0 - lon0) * PPD), top: Math.round((lat1 - b1) * PPD) });
}
const fw = Math.round((lon1 - lon0) * PPD), fh = Math.round((lat1 - lat0) * PPD);
const full = await sharp({ create: { width: fw, height: fh, channels: 3, background: '#000' }, limitInputPixels: false }).composite(parts).raw().toBuffer({ resolveWithObject: true });
const H = Math.round((W * fh) / fw);
const info = await sharp(full.data, { raw: { width: fw, height: fh, channels: full.info.channels }, limitInputPixels: false }).removeAlpha().resize(W, H).modulate({ saturation: 1.08 }).jpeg({ quality: 82, mozjpeg: true }).toFile(out);
console.log(JSON.stringify({ out, width: W, height: H, kb: Math.round(info.size / 1024) }));
