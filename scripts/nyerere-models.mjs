/**
 * Builds the 3D models for the Learn story "The Julius Nyerere Hydropower Station" with three.js, and saves each as a .glb file.
 * Run: node scripts/nyerere-models.mjs public/learn/nyerere-dam/models
 *
 * The models are simplified, after the Ministry of Energy's photos of the station (project sheet "JNHPP MW 2115", 2024), and
 * stand where OpenStreetMap puts them (src/data/learn/nyerere-geo.ts). Units are metres; +X is east, −Z is north, +Y is up.
 * Heights are absolute ground or crest heights from the story's elevation grid (public/learn/nyerere-dam/dam.bin) and are
 * multiplied by the story's vertical exaggeration EX, so the models meet the exaggerated terrain. Each model has an anchor
 * (lon, lat); the story places the model's origin on the ground there, with data-scale = 1/320 (the engine's 0.32 km unit).
 *   dam      the concrete wall along the mapped dam line, its downstream face stepped, with a gated spillway over the old river
 *            channel. Origin on the river bed, so the story can raise the wall from the bed (data-rise).
 *   jets     the two jets of water thrown from the spillway into the gorge (same anchor as the dam).
 *   station  three intake towers in the lake, two surge shafts, the power house (on its mapped footprint) and the switchyard
 *            (on the mapped substation). The towers' and shafts' places are read from the photos and are approximate.
 * Crest at about 196 m and full lake at about 180 m are estimates from the elevation data (the ground at the dam's two ends and
 * along the mapped shore), not published figures.
 */
import fs from 'node:fs';
import path from 'node:path';
import * as THREE from 'three';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// GLTFExporter reads its output through FileReader, which Node does not have
globalThis.FileReader = class {
  readAsArrayBuffer(b) { b.arrayBuffer().then((r) => { this.result = r; this.onloadend?.(); this.onload?.({ target: this }); }); }
  readAsDataURL(b) { b.arrayBuffer().then((r) => { this.result = `data:${b.type || 'application/octet-stream'};base64,${Buffer.from(r).toString('base64')}`; this.onloadend?.(); this.onload?.({ target: this }); }); }
};

const out = process.argv[2] || 'public/learn/nyerere-dam/models';
fs.mkdirSync(out, { recursive: true });
const EX = 1.5; // the story's data-exag
const CREST = 196, LAKE = 180;

// the dam's outline and the footprints, from the story's map data (parsed from the TypeScript file)
const geoSrc = fs.readFileSync('src/data/learn/nyerere-geo.ts', 'utf8');
const arr = (name) => JSON.parse(geoSrc.match(new RegExp(`export const ${name}: P\\[\\] = (\\[.*?\\]);`))[1]);
const damOutline = arr('dam'), powerHouse = arr('powerHouse'), substation = arr('substation');

// ground heights (metres) from the close-up elevation grid, sampled like the story engine (bilinear)
const G = { lon0: 37.8, lon1: 37.9, lat0: -7.84, lat1: -7.77, nx: 501, ny: 351 };
const raw = new Uint16Array(fs.readFileSync('public/learn/nyerere-dam/dam.bin').buffer.slice(0));
const ground = (lon, lat) => {
  const fx = ((lon - G.lon0) / (G.lon1 - G.lon0)) * (G.nx - 1), fy = ((G.lat1 - lat) / (G.lat1 - G.lat0)) * (G.ny - 1);
  const x0 = Math.floor(fx), y0 = Math.floor(fy), tx = fx - x0, ty = fy - y0; const v = (x, y) => raw[y * G.nx + x] - 200;
  return v(x0, y0) * (1 - tx) * (1 - ty) + v(x0 + 1, y0) * tx * (1 - ty) + v(x0, y0 + 1) * (1 - tx) * ty + v(x0 + 1, y0 + 1) * tx * ty;
};

// the crest line: the outline runs down one face of the wall and back up the other; take the first face (to its far end)
const far = damOutline.reduce((best, p, i) => (Math.hypot(p[0] - damOutline[0][0], p[1] - damOutline[0][1]) > Math.hypot(damOutline[best][0] - damOutline[0][0], damOutline[best][1] - damOutline[0][1]) ? i : best), 0);
const crest = damOutline.slice(0, far + 1);
// the spillway sits over the old river channel: the lowest ground along the crest
const lowI = crest.reduce((b, p, i) => (ground(p[0], p[1]) < ground(crest[b][0], crest[b][1]) ? i : b), 0);
const ANCHOR = crest[lowI]; // the dam's and the jets' origin, on the river bed
const KX = 111320 * Math.cos((ANCHOR[1] * Math.PI) / 180), KZ = 110570;
const local = (lon, lat, a = ANCHOR) => [(lon - a[0]) * KX, (a[1] - lat) * KZ];
const yAbs = (h, base) => (h - base) * EX; // absolute height (m) → model y, for a model whose origin stands on ground `base`
const POWER = [37.85414, -7.802]; // the power house's mapped centre: the way downstream
console.log('anchor', ANCHOR, 'bed', ground(...ANCHOR).toFixed(0), 'm; spillway at crest point', lowI, 'of', crest.length);

const mat = (name, color, opts = {}) => new THREE.MeshStandardMaterial({ name, color, roughness: 0.8, metalness: 0, flatShading: true, ...opts });
const CONC = mat('concrete', '#d3cdc1'), CONC2 = mat('concrete_dark', '#b2ab9e'), GATE = mat('gates', '#3f7a52', { roughness: 0.5 }),
  STEEL = mat('steel', '#9aa4aa', { roughness: 0.45, metalness: 0.3 }), ROOF = mat('roof', '#5f7f9c', { roughness: 0.6 }),
  WALL = mat('wall', '#e6e1d6'), WATER = mat('jet', '#f3f7fa', { transparent: true, opacity: 0.78, roughness: 0.2 }), DARK = mat('dark', '#3a3d40');

/** Collects geometry per material, then merges it into one mesh per material. */
class Kit {
  constructor() { this.parts = new Map(); }
  add(geo, m) { const g = geo.index ? geo.toNonIndexed() : geo; g.deleteAttribute('uv'); g.deleteAttribute('normal'); if (!this.parts.has(m)) this.parts.set(m, []); this.parts.get(m).push(g); }
  box(w, h, d, x, y, z, m, ry = 0) { const g = new THREE.BoxGeometry(w, h, d); g.rotateY(ry); g.translate(x, y + h / 2, z); this.add(g, m); }
  cyl(r, h, x, y, z, m, seg = 16) { const g = new THREE.CylinderGeometry(r, r, h, seg); g.translate(x, y + h / 2, z); this.add(g, m); }
  group() { const grp = new THREE.Group(); for (const [m, gs] of this.parts) { const g = mergeGeometries(gs); g.computeVertexNormals(); grp.add(new THREE.Mesh(g, m)); } return grp; }
}

/** A wall swept along a path of [x, z] points, from a cross-section given as [across, y] pairs (across > 0 is downstream). */
const sweep = (kit, pts, section, sides, m) => {
  const pos = [];
  const ring = (i) => section.map(([a, y]) => [pts[i][0] + sides[i][0] * a, y, pts[i][1] + sides[i][1] * a]);
  for (let i = 0; i < pts.length - 1; i++) {
    const A = ring(i), B = ring(i + 1);
    for (let k = 0; k < section.length; k++) { const k2 = (k + 1) % section.length; pos.push(...A[k], ...B[k], ...B[k2], ...A[k], ...B[k2], ...A[k2]); }
  }
  // close the two ends
  for (const i of [0, pts.length - 1]) { const R = ring(i); for (let k = 1; k < R.length - 1; k++) pos.push(...R[0], ...R[k], ...R[k + 1]); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); kit.add(g, m);
};

const save = async (name, obj) => {
  const ab = await new GLTFExporter().parseAsync(obj, { binary: true });
  const file = path.join(out, `${name}.glb`); fs.writeFileSync(file, Buffer.from(ab)); console.log('wrote', file, fs.statSync(file).size, 'bytes');
};

// ---------- the dam ----------
{
  const kit = new Kit(); const bed = ground(...ANCHOR);
  const P = crest.map(([lon, lat]) => local(lon, lat));
  // the downstream side of each crest point: the side facing the power house
  const pw = local(...POWER);
  const sides = P.map((p, i) => {
    const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)]; let nx = -(b[1] - a[1]), nz = b[0] - a[0]; const L = Math.hypot(nx, nz) || 1; nx /= L; nz /= L;
    return (pw[0] - p[0]) * nx + (pw[1] - p[1]) * nz > 0 ? [nx, nz] : [-nx, -nz];
  });
  // cross-section: upright upstream face, a 10 m crest, then a stepped downstream face at about 0.8 : 1, down below the bed
  const top = yAbs(CREST, bed), foot = yAbs(bed - 30, bed); const sec = [[-2, foot], [-2, top], [10, top]];
  for (let h = CREST, a = 10; h > bed - 30; h -= 6, a += 4.8) { sec.push([a, yAbs(h - 6, bed)]); sec.push([a + 4.8, yAbs(h - 6, bed)]); }
  sec.push([sec[sec.length - 1][0], foot]);
  sweep(kit, P, sec, sides, CONC);
  // a parapet along the crest, on the lake side
  sweep(kit, P, [[-2, top], [-2, top + 1.6], [-0.8, top + 1.6], [-0.8, top]], sides, CONC2);
  // the spillway: piers and gates over the old channel, a chute down the face and a ski-jump lip that throws the water clear
  const s = P[lowI], sd = sides[lowI]; const along = [-sd[1], sd[0]]; const bays = 7, bayW = 15, pierW = 5; const span = bays * bayW + (bays + 1) * pierW;
  for (let k = 0; k <= bays; k++) {
    const off = -span / 2 + pierW / 2 + k * (bayW + pierW); const x = s[0] + along[0] * off, z = s[1] + along[1] * off;
    const ry = Math.atan2(along[0], along[1]);
    kit.box(pierW, yAbs(CREST + 14, bed) - yAbs(CREST - 30, bed), 26, x + sd[0] * 8, yAbs(CREST - 30, bed), z + sd[1] * 8, CONC2, ry);
    if (k < bays) { const o2 = off + (pierW + bayW) / 2; kit.box(bayW, yAbs(CREST - 2, bed) - yAbs(CREST - 22, bed), 3, s[0] + along[0] * o2 + sd[0] * 2, yAbs(CREST - 22, bed), s[1] + along[1] * o2 + sd[1] * 2, GATE, ry); }
  }
  // the bridge and the gate-hoist gantry over the piers
  { const ry = Math.atan2(along[0], along[1]); kit.box(span + 10, 3, 12, s[0] + sd[0] * 4, yAbs(CREST + 14, bed), s[1] + sd[1] * 4, CONC, ry + Math.PI / 2); kit.box(span, 10, 8, s[0] + sd[0] * 4, yAbs(CREST + 17, bed), s[1] + sd[1] * 4, GATE, ry + Math.PI / 2); }
  // the chute: a smooth slab down the stepped face, ending in the lip
  { const ry = Math.atan2(sd[0], sd[1]); for (let k = 0; k < 10; k++) { const t = k / 10; const h = CREST - 22 - t * (CREST - 22 - (bed + 30)); kit.box(span - 10, 4, 12, s[0] + sd[0] * (14 + t * 90), yAbs(h, bed) - 4, s[1] + sd[1] * (14 + t * 90), CONC2, ry); } }
  await save('dam', kit.group());

  // ---------- the jets (same anchor) ----------
  const jk = new Kit(); const lip = [s[0] + sd[0] * 104, yAbs(bed + 30, bed), s[1] + sd[1] * 104];
  for (const off of [-span * 0.22, span * 0.22]) {
    const pts = []; for (let k = 0; k <= 16; k++) { const t = k / 16; pts.push(new THREE.Vector3(lip[0] + sd[0] * t * 130 + along[0] * off, lip[1] + (yAbs(bed + 30, bed) * 0.5) * Math.sin(t * Math.PI * 0.75) - t * t * yAbs(bed + 30, bed) * 1.1, lip[2] + sd[1] * t * 130 + along[1] * off)); }
    const curve = new THREE.CatmullRomCurve3(pts); const g = new THREE.TubeGeometry(curve, 24, 1, 10, false);
    // widen the jet as it flies (spray)
    const p = g.attributes.position; const c = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) { const u = Math.floor(i / 11) / 24; const at = curve.getPoint(Math.min(1, u)); c.set(p.getX(i), p.getY(i), p.getZ(i)).sub(at).multiplyScalar(8 + u * 26).add(at); p.setXYZ(i, c.x, c.y, c.z); }
    jk.add(g, WATER);
  }
  await save('jets', jk.group());
}

// ---------- the station: intakes, surge shafts, power house, switchyard ----------
{
  const kit = new Kit(); const ph = powerHouse.slice(0, 4); const A = [ph.reduce((s, p) => s + p[0], 0) / 4, ph.reduce((s, p) => s + p[1], 0) / 4]; const base = ground(...A);
  const L = (lon, lat) => local(lon, lat, A); const Ka = 111320 * Math.cos((A[1] * Math.PI) / 180);
  // the power house: a long hall on its mapped footprint, with nine bays on the roof (one per turbine)
  const [p0, p1, p2] = ph.map((p) => L(...p)); const len = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]), wid = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]); const ry = -Math.atan2(p1[1] - p0[1], p1[0] - p0[0]);
  const c = [(p0[0] + p2[0]) / 2, (p0[1] + p2[1]) / 2]; const hall = 36 * EX;
  const g = new THREE.BoxGeometry(len, hall, wid); g.rotateY(ry); g.translate(c[0], hall / 2 - 6, c[1]); kit.add(g, WALL);
  for (let k = 0; k < 9; k++) { const t = (k + 0.5) / 9 - 0.5; const r = new THREE.BoxGeometry(len / 9 - 4, 6, wid * 0.9); r.rotateY(ry); r.translate(c[0] + Math.cos(-ry) * t * len, hall - 3, c[1] + Math.sin(-ry) * t * len); kit.add(r, ROOF); }
  // the switchyard: a concrete pad with rows of steel gantries and transformers, on the mapped substation
  const sb = substation.slice(0, 4).map((p) => L(...p)); const sbH = yAbs(ground(...substation[0]), base);
  const sl = Math.hypot(sb[1][0] - sb[0][0], sb[1][1] - sb[0][1]), sw = Math.hypot(sb[2][0] - sb[1][0], sb[2][1] - sb[1][1]); const sry = -Math.atan2(sb[1][1] - sb[0][1], sb[1][0] - sb[0][0]); const sc = [(sb[0][0] + sb[2][0]) / 2, (sb[0][1] + sb[2][1]) / 2];
  const pad = new THREE.BoxGeometry(sl, 2, sw); pad.rotateY(sry); pad.translate(sc[0], sbH, sc[1]); kit.add(pad, CONC2);
  for (let i = 0; i < 10; i++) for (let j = 0; j < 3; j++) {
    const u = (i + 0.5) / 10 - 0.5, v = (j + 0.5) / 3 - 0.5; const x = sc[0] + Math.cos(-sry) * u * sl - Math.sin(-sry) * v * sw, z = sc[1] + Math.sin(-sry) * u * sl + Math.cos(-sry) * v * sw;
    for (const d of [-6, 6]) { const post = new THREE.BoxGeometry(1.2, 22 * EX, 1.2); post.translate(x + Math.sin(-sry) * d, sbH + 11 * EX, z - Math.cos(-sry) * d); kit.add(post, STEEL); }
    const beam = new THREE.BoxGeometry(1, 1, 13); beam.rotateY(sry); beam.translate(x, sbH + 21 * EX, z); kit.add(beam, STEEL);
    if (j === 1 && i % 3 === 0) { const t = new THREE.BoxGeometry(10, 8 * EX, 7); t.rotateY(sry); t.translate(x, sbH + 4 * EX + 1, z); kit.add(t, DARK); }
  }
  // three intake towers standing in the lake by the dam's north end, and two surge shafts on the hill above the power house
  const intake = [37.8474, -7.8008]; const ih = ground(...intake);
  for (let k = 0; k < 3; k++) { const [x, z] = L(intake[0], intake[1] - k * 0.00028); kit.box(22, yAbs(CREST + 12, base) - yAbs(ih - 10, base), 22, x, yAbs(ih - 10, base), z, WALL); kit.box(24, 8, 24, x, yAbs(CREST + 12, base), z, GATE); }
  for (const [lon, lat] of [[37.8513, -7.8016], [37.8519, -7.8013]]) { const h = ground(lon, lat); const [x, z] = L(lon, lat); kit.cyl(18, 34 * EX, x, yAbs(h, base) - 4, z, WALL, 24); kit.cyl(19, 2, x, yAbs(h, base) + 34 * EX - 4, z, CONC2, 24); }
  console.log('station anchor', A.map((v) => v.toFixed(5)), 'ground', base.toFixed(0), 'm; m per deg', Ka.toFixed(0));
  await save('station', kit.group());
}
