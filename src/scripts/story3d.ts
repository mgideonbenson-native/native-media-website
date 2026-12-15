/**
 * 3D view for an African Intelligence: Learn story (used by the Battle of Adwa story).
 * The story player (story.ts) still runs the captions, sound, language, layers and hands-on moments. This module draws
 * real terrain (elevation grids made by scripts/build-terrain.mjs) with three.js and follows the story:
 *  - on each `story:step` event it flies the camera to the beat's `cam` shot (or the scene's);
 *  - HTML labels `.l3[data-geo="lon lat [heightKm]"]` are pinned to the ground; story.ts shows them by layer (class `on`);
 *  - routes `[data-route][data-pts="lon lat,lon lat,…"]` become lines draped over the terrain, drawn in when shown;
 *  - labels with `data-from3="lon lat"` travel to their home position when they appear;
 *  - labels with `data-ga3="<moment>" data-a="lon lat" data-b="lon lat" data-t` follow that moment's slider
 *    (or `data-path="lon lat,lon lat,…"` to follow a route; `data-span` = share of the slider the move takes, default 0.35).
 *  - labels with `data-model="<name>"` also stand a formation of 3D models (made in Blender by scripts/adwa-models.py) on
 *    the ground: `data-n` copies, `data-side` (et | it) colours the "team" material, `data-face="lon lat"` sets the facing,
 *    `data-off="<layer>"` hides it while that layer is shown, `data-smoke` adds gun smoke;
 *  - a scene's `sky` (day | dawn | night) changes the light; shadows follow the camera.
 *  - `data-water` on the host draws a lake inside a mapped shoreline that fills to a level set per beat or by a slider, and a
 *    model label with `data-rise` grows upwards from its origin (per beat `rise`, or the slider named by `data-rise-ga`).
 *  - a terrain entry may set its own vertical exaggeration `ex` (e.g. 1 for a close-up of one site, inside a ×6 region):
 *    its heights are measured from the grid's mean height, blend into the coarser terrain at the grid's edges, and the
 *    coarser terrain is cut away underneath it while it is shown.
 *  - a terrain entry with `style: "drawn"` is painted from its elevation data instead of (or, towards its edges, over) its
 *    photo or plain colour: soft height tints between `e0` and `e1` metres, paler rock on steep ground, and contour lines
 *    every `ci` metres (default 5; stronger every 5 × `ci`). Unless it sits inside another drawn grid, it fades back to the
 *    photo or plain colour over its outer quarter, so it meets the coarser terrain without a seam; like an `ex` grid, the
 *    coarser terrain is cut away beneath it. The shader draws the lines at screen resolution, so close-ups stay sharp at any distance.
 *  - grids after the first show only while the camera is closer than `data-detail-dist` (km), or the grid's own `near`; a grid's
 *    `far` hides it while the camera is closer than that (for a coarse base grid that a finer one replaces up close).
 * Mouse users can drag to turn the view and scroll to zoom. If WebGL is not available, `[data-noweb]` is shown instead.
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

type Cam = { at: [number, number]; dist: number; az: number; tilt: number };
type Grid = { src: string; lon0: number; lon1: number; lat0: number; lat1: number; nx: number; ny: number; data?: Uint16Array; h?: Float32Array; tex?: string; tlon0?: number; tlon1?: number; tlat0?: number; tlat1?: number; ex?: number; base?: number; style?: 'drawn'; e0?: number; e1?: number; ci?: number; near?: number; far?: number };

const root = document.querySelector<HTMLElement>('[data-story]');
const host = root?.querySelector<HTMLElement>('[data-three]');

if (root && host) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const grids = JSON.parse(host.dataset.terrain || '[]') as Grid[];
  const EX = Number(host.dataset.exag || 2); // vertical exaggeration
  const lonC = Number(host.dataset.lonc), latC = Number(host.dataset.latc);
  const KX = 111.32 * Math.cos((latC * Math.PI) / 180), KZ = 110.57; // km per degree
  const X = (lon: number) => (lon - lonC) * KX;
  const Z = (lat: number) => (latC - lat) * KZ;

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  } catch {
    root.querySelector<HTMLElement>('[data-noweb]')?.removeAttribute('hidden');
    throw new Error('WebGL unavailable');
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  // sky: a vertical gradient from dark above to a dusty haze at the horizon (repainted for day, dawn and night)
  const skyCanvas = document.createElement('canvas'); skyCanvas.width = 4; skyCanvas.height = 256;
  const skyTex = new THREE.CanvasTexture(skyCanvas); skyTex.colorSpace = THREE.SRGBColorSpace; scene.background = skyTex;
  const fogColor = new THREE.Color('#3b3428');
  scene.fog = new THREE.Fog(fogColor, 260, 1400);
  const camera = new THREE.PerspectiveCamera(38, 1, 0.5, 4000);
  const hemi = new THREE.HemisphereLight('#d9d4c4', '#1a1712', 1.15); scene.add(hemi);
  const sun = new THREE.DirectionalLight('#fff1d6', 2.2);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.02;
  scene.add(sun); scene.add(sun.target);
  type Sky = { top: string; horizon: string; hemiSky: string; hemiGround: string; hemiI: number; sun: string; sunI: number; elev: number; az: number };
  const SKIES: Record<string, Sky> = {
    day: { top: '#07090a', horizon: '#4a4234', hemiSky: '#d9d4c4', hemiGround: '#1a1712', hemiI: 1.05, sun: '#fff1d6', sunI: 2.4, elev: 48, az: 235 },
    dawn: { top: '#0a0c12', horizon: '#5e4a3a', hemiSky: '#cdb9a2', hemiGround: '#1a1612', hemiI: 0.9, sun: '#ffd0a6', sunI: 2.4, elev: 16, az: 95 },
    night: { top: '#05070d', horizon: '#26324a', hemiSky: '#9aaccc', hemiGround: '#141824', hemiI: 0.85, sun: '#c3d3f0', sunI: 1.5, elev: 40, az: 300 },
  };
  const skyNow = { ...SKIES.day }; let skyFrom = { ...SKIES.day }, skyTo = { ...SKIES.day }, skyT0 = 0;
  const mix = (a: string, b: string, t: number) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), t).getHexString();
  const paintSky = () => {
    const g = skyCanvas.getContext('2d')!; const gr = g.createLinearGradient(0, 0, 0, 256);
    gr.addColorStop(0, skyNow.top); gr.addColorStop(0.55, skyNow.top); gr.addColorStop(1, skyNow.horizon);
    g.fillStyle = gr; g.fillRect(0, 0, 4, 256); skyTex.needsUpdate = true;
    fogColor.set(skyNow.horizon); hemi.color.set(skyNow.hemiSky); hemi.groundColor.set(skyNow.hemiGround); hemi.intensity = skyNow.hemiI;
    sun.color.set(skyNow.sun); sun.intensity = skyNow.sunI;
  };
  const setSky = (name?: string) => { const to2 = SKIES[name || 'day'] || SKIES.day; if (to2 === skyTo) return; skyFrom = { ...skyNow }; skyTo = to2; skyT0 = performance.now(); };
  paintSky();

  // ---------- terrain ----------
  // grid values: 0 = sea; otherwise land at (value − 200) metres (see scripts/build-terrain.mjs)
  const dec = (v: number) => (v ? (v - 200) / 1000 : 0);
  // heights in km, already exaggerated, sampled from the finest grid (below index `below`) that covers the point
  const elevAt = (lon: number, lat: number, below = grids.length): number => {
    for (let g = below - 1; g >= 0; g--) {
      const G = grids[g]; if (!G.h || lon < G.lon0 || lon > G.lon1 || lat < G.lat0 || lat > G.lat1) continue;
      const fx = ((lon - G.lon0) / (G.lon1 - G.lon0)) * (G.nx - 1), fy = ((G.lat1 - lat) / (G.lat1 - G.lat0)) * (G.ny - 1);
      const x0 = Math.min(G.nx - 2, Math.floor(fx)), y0 = Math.min(G.ny - 2, Math.floor(fy)); const tx = fx - x0, ty = fy - y0;
      const d = G.h; const i = y0 * G.nx + x0;
      return d[i] * (1 - tx) * (1 - ty) + d[i + 1] * tx * (1 - ty) + d[i + G.nx] * (1 - tx) * ty + d[i + G.nx + 1] * tx * ty;
    }
    return 0;
  };
  // the vertical exaggeration where a point is (for small lifts above the ground)
  const exAt = (lon: number, lat: number) => { for (let g = grids.length - 1; g >= 0; g--) { const G = grids[g]; if (G.h && lon >= G.lon0 && lon <= G.lon1 && lat >= G.lat0 && lat <= G.lat1) return G.ex ?? EX; } return EX; };
  const heights = (G: Grid, gi: number) => {
    const { nx, ny } = G; const d = G.data!; const h = new Float32Array(nx * ny);
    if (G.ex === undefined && G.style !== 'drawn') { for (let k = 0; k < d.length; k++) h[k] = dec(d[k]) * EX; G.h = h; return; }
    // own exaggeration (or a drawn grid, whose coarser terrain is cut away beneath it): measured from the grid's mean height, blended into the coarser terrain over the outer 15%
    let sum = 0, n = 0; for (let k = 0; k < d.length; k++) if (d[k]) { sum += dec(d[k]); n++; }
    // the blend runs inside the coarser grid's cells that lie wholly within this grid (the hole cut in the coarser mesh);
    // outside that hole this grid follows the coarser terrain exactly, so the two meshes never part
    const cx = (G.lon0 + G.lon1) / 2, cy = (G.lat0 + G.lat1) / 2;
    const P = grids.slice(0, gi).reverse().find((F) => cx >= F.lon0 && cx <= F.lon1 && cy >= F.lat0 && cy <= F.lat1);
    let h0 = G.lon0, h1 = G.lon1, v0 = G.lat0, v1 = G.lat1;
    if (P) {
      const dx = (P.lon1 - P.lon0) / (P.nx - 1), dy = (P.lat1 - P.lat0) / (P.ny - 1);
      h0 = P.lon0 + Math.ceil((G.lon0 - P.lon0) / dx - 1e-6) * dx; h1 = P.lon0 + Math.floor((G.lon1 - P.lon0) / dx + 1e-6) * dx;
      v1 = P.lat1 - Math.ceil((P.lat1 - G.lat1) / dy - 1e-6) * dy; v0 = P.lat1 - Math.floor((P.lat1 - G.lat0) / dy + 1e-6) * dy;
    }
    // inside a coarser grid with the same kind of exaggeration, share its base height so the two surfaces agree
    const base = P?.ex !== undefined && P.base !== undefined ? P.base : n ? sum / n : 0; G.base = base;
    const rampW = Math.min(G.lon1 - G.lon0, G.lat1 - G.lat0) * 0.15;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const k = j * nx + i; const lon = G.lon0 + (i / (nx - 1)) * (G.lon1 - G.lon0), lat = G.lat1 - (j / (ny - 1)) * (G.lat1 - G.lat0);
      const own = base * EX + (dec(d[k]) - base) * (G.ex ?? EX); const edge = Math.min(lon - h0, h1 - lon, lat - v0, v1 - lat) / rampW;
      const w = Math.max(0, Math.min(1, edge)); const s2 = w * w * (3 - 2 * w); const under = elevAt(lon, lat, gi);
      h[k] = gi > 0 ? under + (own - under) * s2 : own;
    }
    G.h = h;
  };
  const Y = (lon: number, lat: number) => elevAt(lon, lat);
  // dry-season colours: salt flats and desert low down, tan and olive highlands, grey rock and pale summits
  const SEA = new THREE.Color('#1b3446');
  const ramp: [number, THREE.Color][] = [
    [-200, new THREE.Color('#b9ad92')], [0, new THREE.Color('#a08a5c')], [700, new THREE.Color('#8d7447')], [1500, new THREE.Color('#7f7146')],
    [2100, new THREE.Color('#6f6a42')], [2700, new THREE.Color('#77705a')], [3400, new THREE.Color('#948d80')], [4300, new THREE.Color('#d8d5cd')],
  ];
  const colourFor = (v: number, out: THREE.Color) => {
    if (!v) return out.copy(SEA);
    const m = v - 200; if (m <= ramp[0][0]) return out.copy(ramp[0][1]);
    for (let i = 1; i < ramp.length; i++) if (m <= ramp[i][0]) { const [a, ca] = ramp[i - 1], [b, cb] = ramp[i]; return out.copy(ca).lerp(cb, (m - a) / (b - a)); }
    return out.copy(ramp[ramp.length - 1][1]);
  };
  const buildMesh = (G: Grid, order: number) => {
    const { nx, ny, data } = G; const d = data!;
    const pos = new Float32Array(nx * ny * 3); const col = new Float32Array(nx * ny * 3); const c = new THREE.Color();
    // optional satellite image (e.g. NASA Blue Marble) draped over the grid; its bounds default to the grid's
    const uv = G.tex ? new Float32Array(nx * ny * 2) : null; const tl0 = G.tlon0 ?? G.lon0, tl1 = G.tlon1 ?? G.lon1, ta0 = G.tlat0 ?? G.lat0, ta1 = G.tlat1 ?? G.lat1;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const k = j * nx + i; const lon = G.lon0 + (i / (nx - 1)) * (G.lon1 - G.lon0); const lat = G.lat1 - (j / (ny - 1)) * (G.lat1 - G.lat0);
      pos[k * 3] = X(lon); pos[k * 3 + 1] = G.h![k]; pos[k * 3 + 2] = Z(lat);
      if (uv) { uv[k * 2] = (lon - tl0) / (tl1 - tl0); uv[k * 2 + 1] = (lat - ta0) / (ta1 - ta0); c.setRGB(1, 1, 1); } else colourFor(d[k], c);
      col[k * 3] = c.r; col[k * 3 + 1] = c.g; col[k * 3 + 2] = c.b;
    }
    const idx = new Uint32Array((nx - 1) * (ny - 1) * 6); let p = 0;
    // finer grids with their own exaggeration: the cells fully under them are left out of a second index, used while they show
    const over = grids.slice(order + 1).filter((F) => F.ex !== undefined || F.style === 'drawn'); const holed: number[] = [];
    const e = 1e-7; const inside = (lon: number, lat: number) => over.some((F) => lon >= F.lon0 - e && lon <= F.lon1 + e && lat >= F.lat0 - e && lat <= F.lat1 + e);
    const la = (u: number) => G.lon0 + (u / (nx - 1)) * (G.lon1 - G.lon0), lt = (u: number) => G.lat1 - (u / (ny - 1)) * (G.lat1 - G.lat0);
    for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
      const a = j * nx + i, b = a + 1, cc = a + nx, dd = cc + 1; idx.set([a, cc, b, b, cc, dd], p); p += 6;
      if (over.length && !(inside(la(i), lt(j)) && inside(la(i + 1), lt(j)) && inside(la(i), lt(j + 1)) && inside(la(i + 1), lt(j + 1)))) holed.push(a, cc, b, b, cc, dd);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.setIndex(new THREE.BufferAttribute(idx, 1));
    if (uv) geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    if (G.style === 'drawn') {
      // real height in metres, and how much of the drawn style to show (fading to the photo over the outer 25% of the grid)
      const el = new Float32Array(nx * ny), dw = new Float32Array(nx * ny);
      const cx = (G.lon0 + G.lon1) / 2, cy = (G.lat0 + G.lat1) / 2;
      const inDrawn = grids.slice(0, order).some((P) => P.style === 'drawn' && cx > P.lon0 && cx < P.lon1 && cy > P.lat0 && cy < P.lat1);
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
        const k = j * nx + i; el[k] = d[k] ? d[k] - 200 : 0;
        const e = Math.min(i / (nx - 1), 1 - i / (nx - 1), j / (ny - 1), 1 - j / (ny - 1)) / 0.25; const w = Math.max(0, Math.min(1, e));
        // the sea (0 in the data) keeps the photo
        dw[k] = !d[k] ? 0 : inDrawn ? 1 : w * w * (3 - 2 * w);
      }
      // smooth the heights used for drawing (the data are whole metres, which would make flat ground speckle with contours)
      const tmp = new Float32Array(nx * ny); const passes = Math.max(2, Math.round(30 / ((G.lon1 - G.lon0) / (nx - 1) * 111000)) + 1);
      for (let p2 = 0; p2 < passes; p2++) for (const dir of [1, nx]) {
        tmp.set(el); for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const k = j * nx + i; el[k] = (tmp[k - dir] + tmp[k] + tmp[k + dir]) / 3; }
      }
      geo.setAttribute('elev', new THREE.BufferAttribute(el, 1)); geo.setAttribute('drawn', new THREE.BufferAttribute(dw, 1));
    }
    geo.computeVertexNormals();
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, metalness: 0, polygonOffset: order === 0 || over.length > 0, polygonOffsetFactor: 2, polygonOffsetUnits: 2 });
    if (G.style === 'drawn') {
      const e0 = G.e0 ?? 0, e1 = G.e1 ?? 3000;
      const u = { uLo: { value: new THREE.Color('#7d8456') }, uMid: { value: new THREE.Color('#a99f72') }, uHi: { value: new THREE.Color('#cdbf98') }, uRock: { value: new THREE.Color('#c4bcac') }, uLine: { value: new THREE.Color('#4a3a26') }, uE: { value: new THREE.Vector2(e0, e1) }, uCi: { value: G.ci ?? 5 } };
      mat.onBeforeCompile = (sh) => {
        Object.assign(sh.uniforms, u);
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float elev; attribute float drawn; varying float vElev; varying float vDrawn; varying float vUp;')
          .replace('#include <begin_vertex>', '#include <begin_vertex>\nvElev = elev; vDrawn = drawn; vUp = normalize(normal).y;');
        sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uLo, uMid, uHi, uRock, uLine; uniform vec2 uE; uniform float uCi; varying float vElev; varying float vDrawn; varying float vUp;')
          .replace('#include <color_fragment>', `#include <color_fragment>
          {
            float t = clamp((vElev - uE.x) / (uE.y - uE.x), 0.0, 1.0);
            vec3 c = mix(mix(uLo, uMid, smoothstep(0.0, 0.55, t)), uHi, smoothstep(0.45, 1.0, t));
            c = mix(c, uRock, 0.7 * smoothstep(0.97, 0.5, vUp));
            // the data are whole metres, so flat ground often sits exactly on a round height: offset the lines by half a metre
            float f = (vElev + 0.5) / uCi, fw = fwidth(f); float l = 1.0 - smoothstep(0.0, fw * 1.2, abs(fract(f - 0.5) - 0.5));
            float g = (vElev + 0.5) / (uCi * 5.0), gw = fwidth(g); float l2 = 1.0 - smoothstep(0.0, gw * 2.0, abs(fract(g - 0.5) - 0.5));
            // lines fade out as they crowd together (fw = line spacing in screen pixels, inverted), so steep ground never turns into a dark wash
            float a = max(l * 0.28 * (1.0 - smoothstep(0.05, 0.16, fw)), l2 * 0.5 * (1.0 - smoothstep(0.07, 0.22, gw)));
            c = mix(c, uLine, a);
            diffuseColor.rgb = mix(diffuseColor.rgb, c, vDrawn);
          }`);
      };
    }
    if (G.tex) {
      mat.color.set('#000'); // dark until the image arrives, so the plain ramp never flashes
      new THREE.TextureLoader().load(G.tex, (t) => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = renderer.capabilities.getMaxAnisotropy(); mat.map = t; mat.color.set('#fff'); mat.needsUpdate = true; });
    }
    const mesh = new THREE.Mesh(geo, mat); mesh.renderOrder = order; mesh.receiveShadow = true; mesh.castShadow = !over.length; scene.add(mesh); meshes.push(mesh); // a coarse, more exaggerated mesh would shade the finer one
    if (over.length) indexes.set(mesh, [geo.index!, new THREE.BufferAttribute(new Uint32Array(holed), 1)]);
    overOf.set(mesh, over.map((F) => grids.indexOf(F)));
  };
  const meshes: THREE.Mesh[] = [];
  const indexes = new Map<THREE.Mesh, [THREE.BufferAttribute, THREE.BufferAttribute]>(); // full and holed index of a coarse mesh
  const overOf = new Map<THREE.Mesh, number[]>(); // which finer grids cut a hole in a mesh

  // ---------- labels, routes, movers ----------
  type L = { el: HTMLElement; lon: number; lat: number; h: number; from?: [number, number]; home: [number, number]; t0: number; was: boolean };
  const pair = (s: string) => s.trim().split(/\s+/).map(Number) as [number, number];
  const labels: L[] = [...root.querySelectorAll<HTMLElement>('.l3[data-geo]')].map((el) => {
    const [lon, lat, h] = el.dataset.geo!.trim().split(/\s+/).map(Number);
    return { el, lon, lat, h: h || 0, from: el.dataset.from3 ? pair(el.dataset.from3) : undefined, home: [lon, lat], t0: 0, was: false };
  });
  type R = { el: HTMLElement; line: THREE.Line; n: number; t0: number; was: boolean };
  const routes: R[] = [];
  /** Points along a lon/lat path, about every 0.4 km, lying just above the terrain. */
  const drape = (pts: [number, number][]) => {
    const v: THREE.Vector3[] = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const [a, b] = [pts[i], pts[i + 1]]; const km = Math.hypot((b[0] - a[0]) * KX, (b[1] - a[1]) * KZ); const n = Math.max(2, Math.ceil(km / 0.4));
      for (let k = 0; k < n; k++) { const lon = a[0] + ((b[0] - a[0]) * k) / n, lat = a[1] + ((b[1] - a[1]) * k) / n; v.push(new THREE.Vector3(X(lon), Y(lon, lat) + 0.12 * exAt(lon, lat), Z(lat))); }
    }
    const last = pts[pts.length - 1]; v.push(new THREE.Vector3(X(last[0]), Y(last[0], last[1]) + 0.12 * exAt(last[0], last[1]), Z(last[1])));
    return v;
  };
  const buildRoutes = () => {
    root.querySelectorAll<HTMLElement>('[data-route]').forEach((el) => {
      const v = drape(el.dataset.pts!.split(',').map(pair));
      const geo = new THREE.BufferGeometry().setFromPoints(v);
      // data-dash="<km>" draws a dashed line (for sections that are being built or only planned)
      const dash = Number(el.dataset.dash || 0);
      const mat = dash ? new THREE.LineDashedMaterial({ color: el.dataset.color || '#ed7d3e', transparent: true, opacity: 0.95, depthTest: false, dashSize: dash, gapSize: dash * Number(el.dataset.gap || 0.8) })
        : new THREE.LineBasicMaterial({ color: el.dataset.color || '#ed7d3e', transparent: true, opacity: 0.95, depthTest: false });
      const line = new THREE.Line(geo, mat); if (dash) line.computeLineDistances(); line.renderOrder = 5; line.visible = false; geo.setDrawRange(0, 0); scene.add(line);
      routes.push({ el, line, n: v.length, t0: 0, was: false });
    });
    // hands-on moves (a slider walks a label along a path) leave a trail behind them, so you can see where each one has been
    labels.filter((l) => l.el.dataset.ga3).forEach((l) => {
      const pts = l.el.dataset.path ? l.el.dataset.path.split(',').map(pair) : [pair(l.el.dataset.a!), pair(l.el.dataset.b!)];
      const v = drape(pts); const geo = new THREE.BufferGeometry().setFromPoints(v); geo.setDrawRange(0, 0);
      const mat = new THREE.LineBasicMaterial({ color: TEAM[l.el.dataset.side || ''] ?? '#f5f5f0', transparent: true, opacity: 0.85, depthTest: false });
      const line = new THREE.Line(geo, mat); line.renderOrder = 5; scene.add(line); trails.set(l.el, { line, n: v.length });
    });
  };
  const trails = new Map<HTMLElement, { line: THREE.Line; n: number }>();

  // ---------- a lake that fills ----------
  // data-water='{"rings":[[[lon,lat],…]],"lo":78,"hi":180,"ga":"fill"}' on the host: a flat water surface inside the rings
  // (a mapped shoreline), at a level from lo to hi metres. The ground hides it wherever the land is higher, so as the level
  // rises the water spreads up the valley. Each beat may set `water` (0 = lo … 1 = hi, default 1); during the beat whose
  // interact is `ga`, that moment's slider sets it. All terrain grids must use the same exaggeration for the level to match.
  const WATER = JSON.parse(host.dataset.water || 'null') as { rings: [number, number][][]; lo: number; hi: number; ga?: string; color?: string } | null;
  let water: THREE.Mesh | null = null; let waterNow = 1, waterTo = 1;
  const buildWater = () => {
    if (!WATER) return;
    const shapes = WATER.rings.map((r) => new THREE.Shape(r.map(([lon, lat]) => new THREE.Vector2(X(lon), -Z(lat)))));
    const geo = new THREE.ShapeGeometry(shapes); geo.rotateX(-Math.PI / 2);
    water = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: WATER.color || '#2e5f77', roughness: 0.6, metalness: 0 }));
    water.receiveShadow = true; scene.add(water);
  };
  // a model that rises: data-rise on a model label scales it upwards from its origin; each beat may set `rise` (0…1, default 1),
  // and during the beat whose interact is the host's data-rise-ga, that moment's slider sets it (e.g. a dam wall going up)
  const RISE_GA = host.dataset.riseGa; let riseNow = 1, riseTo = 1;
  let curIa = '';

  // ---------- 3D models: formations of soldiers, guns, tents and buildings ----------
  const TEAM: Record<string, string> = { et: '#ed7d3e', it: '#5e9fd0', neutral: '#d8c9a3' };
  type F = { lab: L; parts: THREE.InstancedMesh[]; n: number; offs: [number, number][]; face?: [number, number]; off?: string; scale: number; lastLon: number; lastLat: number; moving: number; smoke: boolean; head?: [number, number] };
  const formations: F[] = [];
  const models: Record<string, THREE.Object3D> = {};
  const UNIT = Number(host.dataset.modelScale || 0.32); // km per model unit (a person is about 1.8 units)
  const GROW_MAX = Number(host.dataset.growMax || 5); // how much models may grow as the camera pulls back
  const MODEL_DIST = Number(host.dataset.modelDist || 220); // beyond this camera distance (km) models are hidden
  const loadModels = async () => {
    const names = [...new Set(labels.map((l) => l.el.dataset.model).filter(Boolean))] as string[];
    const loader = new GLTFLoader(); const base = host.dataset.models || '';
    await Promise.all(names.map(async (n) => { try { models[n] = (await loader.loadAsync(`${base}${n}.glb`)).scene; } catch { /* the label still shows */ } }));
    for (const lab of labels) {
      const name = lab.el.dataset.model; if (!name || !models[name]) continue;
      const n = Number(lab.el.dataset.n || 1); const side = lab.el.dataset.side || 'neutral'; const spread = Number(lab.el.dataset.spread || 0.55);
      // a loose block of rows facing forward, with a little jitter so it does not look like a parade
      const cols = Math.ceil(Math.sqrt(n * 1.6)); const offs: [number, number][] = [];
      for (let i = 0; i < n; i++) { const c = i % cols, r = Math.floor(i / cols); const j = Math.sin(i * 12.9898) * 43758.5453; const jr = j - Math.floor(j); offs.push([(c - (cols - 1) / 2) * spread + (jr - 0.5) * spread * 0.5, r * spread * 1.1 + (jr - 0.5) * spread * 0.4]); }
      const parts: THREE.InstancedMesh[] = [];
      models[name].traverse((o) => {
        const m = o as THREE.Mesh; if (!m.isMesh) return;
        let material = m.material as THREE.MeshStandardMaterial;
        if (material.name === 'team') { material = material.clone(); material.color.set(TEAM[side] || TEAM.neutral); }
        material.flatShading = true;
        // bake the part's own position, turn and size into its shape (Blender exports often carry an offset on the node)
        m.updateWorldMatrix(true, false); const geom = m.geometry.clone(); geom.applyMatrix4(m.matrixWorld);
        const im = new THREE.InstancedMesh(geom, material, n); im.castShadow = true; im.receiveShadow = true; im.frustumCulled = false; im.visible = false;
        scene.add(im); parts.push(im);
      });
      formations.push({ lab, parts, n, offs, face: lab.el.dataset.face ? pair(lab.el.dataset.face) : undefined, off: lab.el.dataset.off, scale: Number(lab.el.dataset.scale || 1), lastLon: lab.lon, lastLat: lab.lat, moving: 0, smoke: 'smoke' in lab.el.dataset });
    }
  };
  // gun smoke: soft grey puffs that rise and fade near fighting formations
  const puffTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d')!; const gr = g.createRadialGradient(32, 32, 2, 32, 32, 30); gr.addColorStop(0, 'rgba(235,230,220,0.9)'); gr.addColorStop(1, 'rgba(235,230,220,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
  const puffs: { s: THREE.Sprite; t0: number; life: number; vy: number }[] = [];
  const puffMat = new THREE.SpriteMaterial({ map: puffTex, transparent: true, depthWrite: false, opacity: 0.7 });
  const addPuff = (x: number, y: number, z: number, size: number, now: number) => {
    const s = new THREE.Sprite(puffMat.clone()); s.position.set(x, y, z); s.scale.setScalar(size); scene.add(s);
    puffs.push({ s, t0: now, life: 2500 + Math.random() * 1500, vy: size * 0.25 });
  };
  let onSet = new Set<string>();
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), pv = new THREE.Vector3(), sv = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  const updateFormations = (now: number, posOf: (l: L) => [number, number]) => {
    const dist = viewDist(); const grow = Math.min(GROW_MAX, Math.max(1, dist / 35)); // stay readable as the camera pulls back
    for (const f of formations) {
      const vis = f.lab.el.classList.contains('on') && !(f.off && onSet.has(f.off)) && dist < MODEL_DIST;
      for (const p of f.parts) p.visible = vis;
      if (!vis) continue;
      const [lon, lat] = posOf(f.lab);
      if (Math.abs(lon - f.lastLon) + Math.abs(lat - f.lastLat) > 1e-6) {
        f.moving = now;
        // data-heading="travel": a train or caravan turns to face the way it is going
        if (f.lab.el.dataset.heading === 'travel') f.head = [X(lon) - X(f.lastLon), Z(lat) - Z(f.lastLat)];
      }
      f.lastLon = lon; f.lastLat = lat;
      const marching = !reduce && now - f.moving < 250 && f.lab.el.dataset.heading !== 'travel';
      const face = f.face ? [X(f.face[0]) - X(lon), Z(f.face[1]) - Z(lat)] : f.head ?? [0, -1];
      const yaw = Math.atan2(-face[0], -face[1]); q.setFromAxisAngle(up, yaw);
      const cs = Math.cos(yaw), sn = Math.sin(yaw); const sc = UNIT * f.scale * grow; sv.setScalar(sc); if (f.lab.el.dataset.rise !== undefined) sv.y = sc * Math.max(0.02, riseNow);
      for (let i = 0; i < f.n; i++) {
        const [ox, oz] = f.offs[i]; const gx = (ox * cs + oz * sn) * grow, gz = (-ox * sn + oz * cs) * grow;
        const wx = X(lon) + gx, wz = Z(lat) + gz; const plon = lon + gx / KX, plat = lat - gz / KZ;
        const bob = marching ? Math.abs(Math.sin(now / 140 + i * 1.7)) * 0.06 * grow : 0;
        pv.set(wx, Y(plon, plat) + bob, wz); m4.compose(pv, q, sv);
        for (const p of f.parts) p.setMatrixAt(i, m4);
      }
      for (const p of f.parts) p.instanceMatrix.needsUpdate = true;
      if (f.smoke && !reduce && Math.random() < 0.18) { const i = Math.floor(Math.random() * f.n); const [ox, oz] = f.offs[i]; const wx = X(lon) + ox * grow, wz = Z(lat) + oz * grow; addPuff(wx, Y(lon, lat) + 0.6 * grow, wz, 0.9 * grow, now); }
    }
    for (let i = puffs.length - 1; i >= 0; i--) {
      const p = puffs[i]; const a = (now - p.t0) / p.life;
      if (a >= 1) { scene.remove(p.s); (p.s.material as THREE.SpriteMaterial).dispose(); puffs.splice(i, 1); continue; }
      p.s.position.y += p.vy * 0.016; p.s.scale.multiplyScalar(1.004); (p.s.material as THREE.SpriteMaterial).opacity = 0.65 * (1 - a);
    }
  };

  // ---------- camera ----------
  const cur = { tx: 0, ty: 0, tz: 0, dist: 900, az: 0, tilt: 60 };
  let from = { ...cur }, to = { ...cur }, tStart = 0, tDur = 0;
  let userAz = 0, userTilt = 0, userZoom = 1;
  const shot = (c: Cam) => ({ tx: X(c.at[0]), ty: Y(c.at[0], c.at[1]), tz: Z(c.at[1]), dist: c.dist, az: c.az, tilt: c.tilt });
  const flyTo = (c: Cam, dur = 2400) => {
    from = { ...cur }; to = shot(c); userAz = 0; userTilt = 0; userZoom = 1;
    // turn the short way round
    let d = to.az - from.az; while (d > 180) d -= 360; while (d < -180) d += 360; to.az = from.az + d;
    tStart = performance.now(); tDur = reduce ? 0 : dur;
  };
  const ease = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
  /** The free part of the screen, beside or above the caption, in screen pixels. */
  const freeArea = () => {
    const W = host.clientWidth, H = host.clientHeight; const cap = root.querySelector<HTMLElement>('[data-cap]');
    if (!cap || cap.hidden) return { x: 0, y: 0, w: W, h: H };
    const r = cap.getBoundingClientRect(); const when = root.querySelector<HTMLElement>('[data-hud]:not([hidden]) .hud__when')?.getBoundingClientRect();
    const top = Math.max(90, when ? when.bottom + 12 : 0); // below the date header, which runs to three lines on a phone
    const right = { x: r.right + 16, w: W - r.right - 32, y: top, h: H - top - 24 }; const above = { x: 16, w: W - 32, y: top, h: r.top - top - 12 };
    return right.w * right.h > above.w * above.h && right.w > 260 ? right : above;
  };
  const safeCentre = () => { const a = freeArea(); return [a.x + a.w / 2, a.y + Math.max(a.h, 80) / 2]; };
  // The shots are framed for a wide screen with the caption at the side, where aspect × (free width / width) is about 1.
  // Narrower free areas (tablets, phones) see less from side to side, so the camera stands back to match.
  let backOff = 1;
  const measureBackOff = () => { const a = freeArea(); const W = host.clientWidth || 1; backOff = Math.min(2.6, Math.max(1, 1.0 / (camera.aspect * (a.w / W)))); };
  const viewDist = () => cur.dist * userZoom * backOff;
  const placeCamera = () => {
    const az = ((cur.az + userAz) * Math.PI) / 180; const tilt = (Math.max(12, Math.min(85, cur.tilt + userTilt)) * Math.PI) / 180; const dist = viewDist();
    camera.position.set(cur.tx + Math.sin(az) * Math.cos(tilt) * dist, cur.ty + Math.sin(tilt) * dist, cur.tz + Math.cos(az) * Math.cos(tilt) * dist);
    camera.lookAt(cur.tx, cur.ty, cur.tz);
    const W = host.clientWidth, H = host.clientHeight; const [cx, cy] = safeCentre();
    camera.setViewOffset(W, H, W / 2 - cx, H / 2 - cy, W, H);
  };
  const resize = () => { const W = host.clientWidth, H = host.clientHeight; renderer.setSize(W, H, false); camera.aspect = W / H; camera.updateProjectionMatrix(); measureBackOff(); };
  window.addEventListener('resize', resize);
  { const capEl = root.querySelector<HTMLElement>('[data-cap]'); if (capEl) new ResizeObserver(() => measureBackOff()).observe(capEl); }

  // ---------- following the story ----------
  const camOf = (d: { scene: { cam?: Cam }; beat: { cam?: Cam } }) => d.beat.cam ?? d.scene.cam;
  const intro = JSON.parse(host.dataset.intro || 'null') as Cam | null;
  root.addEventListener('story:step', (e) => {
    const d = (e as CustomEvent).detail; const c = camOf(d); if (c && d.moveCamera) flyTo(c); onSet = new Set(d.on); setSky(d.beat.sky ?? d.scene.sky);
    curIa = d.beat.interact || ''; waterTo = d.beat.water ?? d.scene.water ?? 1; riseTo = d.beat.rise ?? d.scene.rise ?? 1; syncGather();
  });
  root.addEventListener('story:end', () => { if (intro) flyTo(intro, 3000); setSky('day'); });

  // the hands-on sliders that move 3D labels
  const syncGather = () => {
    root.querySelectorAll<HTMLElement>('[data-ia]').forEach((box) => {
      const range = box.querySelector<HTMLInputElement>('[data-gather-range]'); if (!range) return;
      const name = box.dataset.ia!; const t = Number(range.value) / 100;
      if (name === curIa && WATER?.ga === name) waterTo = t;
      if (name === curIa && RISE_GA === name) riseTo = t;
      labels.filter((l) => l.el.dataset.ga3 === name).forEach((l) => {
        const span = Number(l.el.dataset.span || 0.35); const k = Math.min(1, Math.max(0, (t - Number(l.el.dataset.t || 0)) / span));
        const pts = l.el.dataset.path ? l.el.dataset.path.split(',').map(pair) : [pair(l.el.dataset.a!), pair(l.el.dataset.b!)];
        // walk along the path by length, so the label moves at an even pace
        const segs = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])); const total = segs.reduce((x, y) => x + y, 0) || 1;
        let d = k * total, i = 0; while (i < segs.length - 1 && d > segs[i]) { d -= segs[i]; i++; }
        const f = segs[i] ? Math.min(1, d / segs[i]) : 1; const p0 = pts[i], p1 = pts[i + 1] ?? pts[i];
        l.lon = p0[0] + (p1[0] - p0[0]) * f; l.lat = p0[1] + (p1[1] - p0[1]) * f; l.el.classList.toggle('moved', k >= 1);
        const tr = trails.get(l.el); if (tr) { tr.line.visible = l.el.classList.contains('on'); tr.line.geometry.setDrawRange(0, k > 0 ? Math.max(2, Math.floor(tr.n * k)) : 0); }
      });
    });
  };
  root.querySelectorAll<HTMLInputElement>('[data-gather-range]').forEach((r) => r.addEventListener('input', syncGather));

  // mouse: drag to turn, wheel to zoom
  let drag: { x: number; y: number; az: number; tilt: number; moved: boolean } | null = null;
  host.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; drag = { x: e.clientX, y: e.clientY, az: userAz, tilt: userTilt, moved: false }; });
  window.addEventListener('pointermove', (e) => {
    if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (Math.abs(dx) + Math.abs(dy) > 6) drag.moved = true;
    userAz = drag.az - dx * 0.25; userTilt = Math.max(-40, Math.min(30, drag.tilt + dy * 0.15));
  });
  window.addEventListener('pointerup', () => { if (drag?.moved) root.dataset.dragged = '1'; drag = null; });
  host.addEventListener('wheel', (e) => { e.preventDefault(); userZoom = Math.max(0.35, Math.min(2.2, userZoom * (e.deltaY > 0 ? 1.08 : 0.93))); }, { passive: false });

  // ---------- frame loop ----------
  const v = new THREE.Vector3();
  let last = performance.now();
  const frame = (now: number) => {
    const dt = Math.min(0.1, (now - last) / 1000); last = now;
    if (tDur > 0 && now - tStart < tDur) {
      const e = ease((now - tStart) / tDur);
      (Object.keys(cur) as (keyof typeof cur)[]).forEach((k) => { cur[k] = from[k] + (to[k] - from[k]) * e; });
      // rise up in the middle of long flights, like a bird's-eye hop
      const span = Math.hypot(to.tx - from.tx, to.tz - from.tz); cur.dist += Math.sin(e * Math.PI) * Math.min(span * 0.6, 500);
    } else { Object.assign(cur, to); if (!reduce && !drag) cur.az += dt * 0.5; to.az = cur.az; }
    placeCamera();
    // light: ease towards the scene's sky, and keep the sun's shadow box around what the camera is looking at
    if (skyT0) { const t = reduce ? 1 : Math.min(1, (now - skyT0) / 1800); (['top', 'horizon', 'hemiSky', 'hemiGround', 'sun'] as const).forEach((k) => { skyNow[k] = mix(skyFrom[k], skyTo[k], t); }); (['hemiI', 'sunI', 'elev', 'az'] as const).forEach((k) => { skyNow[k] = skyFrom[k] + (skyTo[k] - skyFrom[k]) * t; }); paintSky(); if (t >= 1) skyT0 = 0; }
    { const dist = viewDist(); const el = (skyNow.elev * Math.PI) / 180, az = (skyNow.az * Math.PI) / 180; const r = Math.max(60, dist * 2);
      sun.target.position.set(cur.tx, cur.ty, cur.tz); sun.position.set(cur.tx + Math.sin(az) * Math.cos(el) * r, cur.ty + Math.sin(el) * r, cur.tz + Math.cos(az) * Math.cos(el) * r);
      const half = Math.min(700, dist * 1.3); const sc = sun.shadow.camera; sc.left = -half; sc.right = half; sc.top = half; sc.bottom = -half; sc.near = 1; sc.far = r * 2.5; sc.updateProjectionMatrix(); }
    // haze and drawing distance follow the camera, so very wide maps stay clear
    { const d = viewDist(); const fog = scene.fog as THREE.Fog; fog.near = Math.max(260, d * 0.9); fog.far = Math.max(1400, d * 3.2); const nearP = Math.min(0.5, Math.max(0.004, d * 0.02)); if (camera.far < d * 5 || Math.abs(camera.near - nearP) > nearP * 0.2) { camera.far = Math.max(camera.far, d * 5); camera.near = nearP; camera.updateProjectionMatrix(); } }
    // the detailed battlefield model only up close (from far away it would show as a patch)
    // a grid may set its own `near` (show only closer than this, km) and `far` (hide closer than this: a coarse grid that would poke through)
    { const vd = viewDist(); const detail = Number(host.dataset.detailDist || 260);
      meshes.forEach((m, i) => { const G = grids[i]; m.visible = (i === 0 || vd < (G.near ?? detail)) && !(G.far !== undefined && vd < G.far); });
      indexes.forEach(([full, holed], m) => { const want = (overOf.get(m) ?? []).some((j) => meshes[j]?.visible) ? holed : full; if (m.geometry.index !== want) m.geometry.setIndex(want); }); }
    // the lake's level and a rising model ease towards their targets
    { const k = reduce ? 1 : Math.min(1, dt * 2.5); waterNow += (waterTo - waterNow) * k; riseNow += (riseTo - riseNow) * k;
      if (water && WATER) { water.visible = waterNow > 0.003; water.position.y = ((WATER.lo + (WATER.hi - WATER.lo) * waterNow) / 1000) * EX; } }
    const W = host.clientWidth, H = host.clientHeight;
    for (const l of labels) {
      const on = l.el.classList.contains('on');
      if (on && !l.was && l.from) l.t0 = now + Number(l.el.dataset.delay || 0);
      l.was = on; if (!on) { l.el.style.visibility = 'hidden'; continue; }
      let lon = l.lon, lat = l.lat;
      if (l.from && !l.el.dataset.ga3) { const dur = Number(l.el.dataset.dur || 2200); const p = reduce ? 1 : Math.max(0, Math.min(1, (now - l.t0) / dur)); const e = ease(p); lon = l.from[0] + (l.home[0] - l.from[0]) * e; lat = l.from[1] + (l.home[1] - l.from[1]) * e; }
      (l as L & { cur?: [number, number] }).cur = [lon, lat];
      v.set(X(lon), Y(lon, lat) + l.h * exAt(lon, lat), Z(lat)).project(camera);
      if (v.z > 1 || v.x < -1.3 || v.x > 1.3 || v.y < -1.3 || v.y > 1.3) { l.el.style.visibility = 'hidden'; continue; }
      l.el.style.visibility = ''; l.el.style.transform = `translate(${((v.x + 1) / 2) * W}px, ${((1 - v.y) / 2) * H}px)`;
    }
    updateFormations(now, (l) => (l.from && !l.el.dataset.ga3 && l.el.classList.contains('on') ? (l as L & { cur?: [number, number] }).cur ?? [l.lon, l.lat] : [l.lon, l.lat]));
    for (const r of routes) {
      const on = r.el.classList.contains('on');
      if (on && !r.was) r.t0 = now + Number(r.el.dataset.delay || 0);
      r.was = on; r.line.visible = on;
      if (on) { const p = reduce ? 1 : Math.max(0, Math.min(1, (now - r.t0) / Number(r.el.dataset.dur || 2600))); r.line.geometry.setDrawRange(0, Math.max(2, Math.floor(r.n * p))); }
    }
    renderer.render(scene, camera);
  };

  // ---------- load ----------
  Promise.all(grids.map(async (G) => { const res = await fetch(G.src); G.data = new Uint16Array(await res.arrayBuffer()); })).then(() => {
    grids.forEach((G, i) => heights(G, i));
    grids.forEach((G, i) => buildMesh(G, i));
    buildRoutes();
    buildWater();
    resize();
    loadModels();
    if (intro) { Object.assign(cur, shot(intro)); to = { ...cur }; }
    root.classList.add('is-3d-ready');
    renderer.setAnimationLoop(frame);
  }).catch(() => { root.querySelector<HTMLElement>('[data-noweb]')?.removeAttribute('hidden'); });
}
